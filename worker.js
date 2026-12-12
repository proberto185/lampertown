// Lampertown.com: serves the static site from ./site.
// This script does four jobs:
//  1. /api/notes: teachers' presenter notes, saved to their Lampertown account (Cloudflare D1 database "lampertown").
//     Every request must carry the teacher's Clerk sign-in token; we check it against Clerk's public keys,
//     so nobody can read or change anyone else's notes.
//  2. /api/billing/* and /api/stripe/webhook: the Teacher Portal subscription (Stripe Checkout with Managed Payments,
//     so Stripe is the seller of record and handles sales tax). Subscriptions are kept in the D1 table "subs".
//  3. The paywall: presenter pages and the Lesson Builder are only served to teachers with an active subscription.
//     After /api/billing/status confirms one, the browser gets a signed "lt_teach" cookie that opens those pages.
//  4. Videos: answer "Range" requests, which Safari and iPhones need before they will play a video.
//  5. /api/suggest and /api/plans: the Lesson Builder's AI step (Teacher Portal members). The teacher's notes go to
//     Claude only when they press "Suggest with AI"; Claude may only choose from catalog.json, and anything else is
//     dropped. Each teacher gets AI_MONTHLY analyses a month; asking again about the same notes is free (saved answer).
//     Kept suggestions are saved as lesson plans ("plans" table) and play in presenter mode (site/lesson-plan.js).
//  6. /api/hit: page-view counting from site/hit.js (no cookies); /api/idea: a copy of each "Share an idea" message.
//  7. /api/admin/*: the admin portal (lampertown.com/admin), for administrators only (see ADMIN_EMAILS below).
//
// Secrets (Cloudflare > Workers & Pages > lampertown-site > Settings > Variables and Secrets):
//   CLERK_SECRET_KEY       sk_live_... (Clerk > Configure > API keys): lets the admin portal list accounts
//   ADMIN_EMAILS           who may open the admin portal: comma-separated, each a verified primary email of a Lampertown account
//   STRIPE_SECRET_KEY      sk_test_... while testing, sk_live_... for real payments
//   STRIPE_WEBHOOK_SECRET  whsec_... from the Stripe webhook pointing at https://lampertown.com/api/stripe/webhook
//   CLERK_WEBHOOK_SECRET   whsec_... from the Clerk webhook (event user.deleted) pointing at https://lampertown.com/api/clerk/webhook
//   ANTHROPIC_API_KEY      sk-ant-... from platform.claude.com (keep a monthly spending limit set there)
// The paywall switches on by itself with a live key (or the variable PAYWALL=on). With a test key, the public site
// stays open and only browsers that visited /teach?paywall-test=on see the paywall.

const CLERK_ISSUER = 'https://clerk.lampertown.com';
const ORIGINS = ['https://lampertown.com', 'https://www.lampertown.com'];
const SITE = 'https://lampertown.com';
const MAX_NOTES = 1_500_000; // bytes of notes per story
const PLANS = {monthly: 'teacher_monthly', yearly: 'teacher_yearly'}; // Stripe price lookup keys
const TRIAL_DAYS = 7;          // free trial, yearly plan only
const PASS_HOURS = 12;         // how long the lt_teach cookie lasts before the subscription is checked again
const RECHECK_MS = 3600_000;   // re-read a subscription from Stripe when our copy is older than this
const AI_MODEL = 'claude-sonnet-5-5';
const AI_MONTHLY = 10;         // AI analyses per teacher per calendar month (UTC)
const AI_MAX_TEXT = 40_000;    // characters of notes sent to the AI
const AGES = {pre: 'preschoolers (ages 3–5)', early: 'early elementary children (ages 6–9)', mid: 'children ages 10–13',
  teen: 'teenagers (ages 14–18)', adult: 'adults'};
const GATED = ['/present', '/armor-present', '/life-of-jesus/present', '/library/present-stage', '/tabernacle/present-stage', '/vine/present-stage', '/noahs-ark/present-stage', '/david-goliath/present-stage', '/prophets/present-stage', '/covenants/present-stage', '/feasts/present-stage', '/lesson-builder'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try { return await api(request, env, url); }
      catch (e) { console.error(e); return json({error: 'Something went wrong'}, 500); }
    }
    if (isGated(url.pathname) && await gateOn(request, env)) {
      const uid = await passUser(request, env);
      if (!uid) {
        const next = url.pathname + url.search;
        return Response.redirect(`${url.origin}/teach?need=1&next=${encodeURIComponent(next)}`, 302);
      }
    }
    return serveFile(request, env);
  }
};

const isGated = p => GATED.some(g => p === g || p === g + '.html');
const live = env => (env.STRIPE_SECRET_KEY || '').startsWith('sk_live_');
async function gateOn(request, env) {
  if (live(env) || env.PAYWALL === 'on') return true;
  return /(?:^|;\s*)lt_gate_test=1/.test(request.headers.get('Cookie') || '');
}

// ---------- /api ----------
async function api(request, env, url) {
  const path = url.pathname;
  if (path === '/api/stripe/webhook' && request.method === 'POST') return webhook(request, env);
  if (path === '/api/clerk/webhook' && request.method === 'POST') return clerkWebhook(request, env);
  if (path === '/api/billing/prices') return prices(env);
  if (path === '/api/hit' || path === '/api/hit/end') return hit(request, env, url);
  if (path === '/api/idea') return idea(request, env);
  if (!env.DB) return json({error: 'Storage is not set up'}, 503);
  const user = await signedInUser(request);
  if (!user) return json({error: 'Please sign in'}, 401);
  await setup(env);

  if (path === '/api/hit/who') return hitWho(request, env, user);
  if (path.startsWith('/api/admin/')) return admin(request, env, url, user);
  if (path.startsWith('/api/billing/')) return billing(request, env, url, user);

  if (path === '/api/suggest' || path === '/api/plans' || path === '/api/place') {
    if (await gateOn(request, env) && !isActive(await subOf(env, user))) return json({error: 'Teacher Portal membership needed'}, 402);
    if (path === '/api/place') return place(request, env, user);
    return path === '/api/suggest' ? suggest(request, env, user) : plans(request, env, url, user);
  }

  if (path === '/api/pics') return pics(request, env, url, user);

  const piece = url.searchParams.get('piece');
  if (piece !== null && !/^[a-z0-9-]{1,32}$/.test(piece)) return json({error: 'Unknown story'}, 400);

  if (path === '/api/notes') {
    // saving and reading notes is a Teacher Portal feature; deleting them is always allowed
    if (request.method !== 'DELETE' && await gateOn(request, env) && !isActive(await subOf(env, user)))
      return json({error: 'Teacher Portal membership needed'}, 402);
    if (request.method === 'GET') {
      if (!piece) { // which stories have notes (for the account window)
        const {results} = await env.DB.prepare('SELECT piece, updated FROM notes WHERE user_id = ?').bind(user).all();
        return json({pieces: results});
      }
      const row = await env.DB.prepare('SELECT data, updated FROM notes WHERE user_id = ? AND piece = ?').bind(user, piece).first();
      return json(row ? {data: JSON.parse(row.data), updated: row.updated} : {data: null, updated: 0});
    }
    if (request.method === 'PUT' && piece) {
      const body = await request.text();
      if (body.length > MAX_NOTES) return json({error: 'These notes are too large to save'}, 413);
      let o; try { o = JSON.parse(body); } catch (e) { return json({error: 'Bad notes'}, 400); }
      // pics: {"lessonId/stepId": [{id, name}]}; the pictures themselves are in the pics table (/api/pics)
      // vids: {"lessonId/stepId": [{id, src: 'yt'|'vimeo', vid, hash, start, title, thumb}]} (links only, nothing uploaded)
      const data = {lessons: o.lessons || {}, steps: o.steps || {}, pics: o.pics || {}, vids: o.vids || {}}, updated = Number(o.updated) || Date.now();
      await env.DB.prepare('INSERT INTO notes (user_id, piece, data, updated) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, piece) DO UPDATE SET data = excluded.data, updated = excluded.updated')
        .bind(user, piece, JSON.stringify(data), updated).run();
      return json({ok: true, updated});
    }
    if (request.method === 'DELETE') { // one story's notes, or every note this teacher has saved
      if (piece) await env.DB.prepare('DELETE FROM notes WHERE user_id = ? AND piece = ?').bind(user, piece).run();
      else await eraseTeaching(env, user);
      return json({ok: true});
    }
  }
  return json({error: 'Not found'}, 404);
}

let tablesReady = false;
async function setup(env) {
  if (tablesReady) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS notes (user_id TEXT NOT NULL, piece TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY (user_id, piece))').run();
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS subs (user_id TEXT PRIMARY KEY, customer TEXT, sub TEXT, status TEXT, plan TEXT, period_end INTEGER, trial_end INTEGER, cancel_at_end INTEGER, had_trial INTEGER DEFAULT 0, livemode INTEGER, checked INTEGER)').run();
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS plans (user_id TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY (user_id, id))').run();
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS ai_cache (user_id TEXT NOT NULL, key TEXT NOT NULL, data TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (user_id, key))').run();
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS pics (user_id TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (user_id, id))').run();
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS ai_use (user_id TEXT NOT NULL, month TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (user_id, month))').run();
  // visits (site/hit.js): one row per page or view; visitors: one row per browser (a random code kept in that browser)
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS hits (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, day TEXT NOT NULL, vid TEXT NOT NULL, sid TEXT NOT NULL, path TEXT NOT NULL, ref TEXT, country TEXT, region TEXT, device TEXT, dur INTEGER, user_id TEXT)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS hits_ts ON hits(ts)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS hits_vid ON hits(vid)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS hits_user ON hits(user_id)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS visitors (vid TEXT PRIMARY KEY, first INTEGER NOT NULL, last INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 0, user_id TEXT)'),
    // "Share an idea" messages: Web3Forms still emails them; a copy is kept here for the admin portal
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ideas (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, name TEXT, email TEXT, kind TEXT, message TEXT, page TEXT, done INTEGER DEFAULT 0)')
  ]);
  // added Dec 6, 2026 for the admin map: nearest town and its rough position (Cloudflare's guess from the IP address, rounded)
  const cols = (await env.DB.prepare('PRAGMA table_info(hits)').all()).results.map(c => c.name);
  for (const [c, t] of [['city', 'TEXT'], ['lat', 'REAL'], ['lon', 'REAL']]) if (!cols.includes(c)) await env.DB.prepare(`ALTER TABLE hits ADD COLUMN ${c} ${t}`).run();
  tablesReady = true;
}
// "Delete my saved teaching notes": notes, step pictures, lesson plans and saved AI answers
async function eraseTeaching(env, user) {
  for (const t of ['notes', 'plans', 'ai_cache', 'pics']) await env.DB.prepare(`DELETE FROM ${t} WHERE user_id = ?`).bind(user).run();
}

// Pictures a teacher adds to a presenter step (to show on the kids' screen). The browser shrinks each one to TV size
// (JPEG, at most ~1.3 MB as a data: URL) before it gets here. GET/PUT/DELETE ?id=<16–32 hex>.
const MAX_PIC = 1_400_000, MAX_PICS = 400;
async function pics(request, env, url, user) {
  const id = url.searchParams.get('id');
  if (!id || !/^[a-f0-9]{16,32}$/.test(id)) return json({error: 'Unknown picture'}, 400);
  if (request.method === 'DELETE') { await env.DB.prepare('DELETE FROM pics WHERE user_id = ? AND id = ?').bind(user, id).run(); return json({ok: true}); }
  if (await gateOn(request, env) && !isActive(await subOf(env, user))) return json({error: 'Teacher Portal membership needed'}, 402);
  if (request.method === 'GET') {
    const r = await env.DB.prepare('SELECT data FROM pics WHERE user_id = ? AND id = ?').bind(user, id).first();
    return r ? json({data: r.data}) : json({error: 'Not found'}, 404);
  }
  if (request.method === 'PUT') {
    const data = await request.text();
    if (data.length > MAX_PIC) return json({error: 'This picture is too large to save'}, 413);
    if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data)) return json({error: 'Not a picture'}, 400);
    const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM pics WHERE user_id = ?').bind(user).first();
    if (n && n.n >= MAX_PICS) return json({error: 'You have saved the most pictures we can keep. Delete a few you no longer use.'}, 413);
    await env.DB.prepare('INSERT INTO pics (user_id, id, data, created) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, id) DO UPDATE SET data = excluded.data')
      .bind(user, id, data, Date.now()).run();
    return json({ok: true});
  }
  return json({error: 'Not found'}, 404);
}

function json(o, status = 200, headers = {}) {
  return new Response(JSON.stringify(o), {status, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers}});
}

// ---------- the Lesson Builder's AI step ----------
// The browser sends the notes, the age group and, for each paragraph, the catalog entries its own search matched
// (verse and name matches, which include presenter steps). We add a short list of every lesson, map story and life,
// so Claude can also link ideas that have no verse in the notes. Claude answers through a tool with a fixed shape,
// and anything that isn't a catalog entry we offered is thrown away.
const month = () => new Date().toISOString().slice(0, 7);
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
// the same paragraph split the Lesson Builder uses, so paragraph numbers line up
function paragraphs(text) {
  const blocks = text.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
  return blocks.length === 1 && blocks[0].split('\n').length > 3 ? blocks[0].split('\n').map(s => s.trim()).filter(Boolean) : blocks;
}
let CAT = null;
async function catalog(env) {
  if (CAT && Date.now() - CAT.at < 600_000) return CAT;
  const r = await env.ASSETS.fetch(new Request(SITE + '/catalog.json'));
  if (!r.ok) throw new Error('catalog ' + r.status);
  const d = await r.json(), items = d.items || [];
  const line = (n, i) => i.k === 'lesson' ? `${n}|Present: ${i.p} › ${i.t}|${(i.x || '').slice(0, 70)}`
    : i.k === 'step' ? `${n}|Present step: ${i.p} › ${i.s} › ${i.t}`.slice(0, 160)
    : i.k === 'story' ? `${n}|Map: ${i.t}|${(i.x || '').slice(0, 45)}`
    : i.k === 'person' ? `${n}|Life: ${i.t}` : `${n}|Place: ${i.t}`;
  const list = items.map((i, n) => ['lesson', 'story', 'person'].includes(i.k) ? line(n, i) : null).filter(Boolean).join('\n');
  CAT = {at: Date.now(), built: d.built || '', items, list, line};
  return CAT;
}
// Sonnet 5.5 doesn't allow forcing a tool (tool_choice any/tool is a 400), so the tool is "strict" with tool_choice auto,
// and the instructions say to always answer with it. Strict schemas: every property required, no extra properties.
const SUGGEST_TOOL = {
  name: 'lesson_suggestions', strict: true,
  description: 'Return Lampertown links for the teacher’s lesson, plus an opening hook, discussion questions and a memory verse.',
  input_schema: {
    type: 'object', additionalProperties: false,
    properties: {
      paragraphs: {type: 'array', description: 'Links for the paragraphs that have a strong fit. Skip paragraphs with none.', items: {
        type: 'object', additionalProperties: false, properties: {
          p: {type: 'integer', description: 'Paragraph number, as given'},
          links: {type: 'array', description: 'At most 3.', items: {type: 'object', additionalProperties: false, properties: {
            id: {type: 'integer', description: 'Catalog number. Only numbers from the catalog or this paragraph’s matches.'},
            why: {type: 'string', description: 'One short sentence, under 20 words, on how it helps teach this paragraph.'}
          }, required: ['id', 'why']}}
        }, required: ['p', 'links']}},
      hook: {type: 'string', description: 'An opening hook for the lesson, 2–3 sentences, that the teacher can say or do in the first minute.'},
      questions: {type: 'array', items: {type: 'string'}, description: '3 to 5 discussion questions for the age group, from simple recall to personal application.'},
      verse: {type: 'object', additionalProperties: false, properties: {ref: {type: 'string'}, text: {type: 'string', description: 'The verse in the King James Version, exactly.'}}, required: ['ref', 'text']}
    },
    required: ['paragraphs', 'hook', 'questions', 'verse']
  }
};
async function suggest(request, env, user) {
  if (request.method !== 'POST') return json({error: 'Not found'}, 404);
  const used = async () => { const r = await env.DB.prepare('SELECT n FROM ai_use WHERE user_id = ? AND month = ?').bind(user, month()).first(); return r ? r.n : 0; };
  let body = {}; try { body = await request.json(); } catch (e) {}
  if (body.peek) return json({left: Math.max(0, AI_MONTHLY - await used()), limit: AI_MONTHLY, ready: !!env.ANTHROPIC_API_KEY});
  if (!env.ANTHROPIC_API_KEY) return json({error: 'The AI step isn’t switched on yet'}, 503);
  const text = String(body.text || '').replace(/\r\n?/g, '\n').trim();
  const age = AGES[body.age] ? body.age : 'mid';
  if (!text) return json({error: 'Add your notes first'}, 400);
  if (text.length > AI_MAX_TEXT) return json({error: 'These notes are too long for one analysis. Try one lesson at a time.'}, 413);
  const C = await catalog(env), ps = paragraphs(text);
  const key = await sha(`${C.built}|${age}|${text}`);
  const hit = await env.DB.prepare('SELECT data FROM ai_cache WHERE user_id = ? AND key = ?').bind(user, key).first();
  if (hit) return json({...JSON.parse(hit.data), id: key.slice(0, 20), cached: true, left: Math.max(0, AI_MONTHLY - await used()), limit: AI_MONTHLY});
  const n = await used();
  if (n >= AI_MONTHLY) return json({error: `You’ve used all ${AI_MONTHLY} AI analyses for this month. They start again on the 1st. Re-opening notes you’ve already analyzed is still free.`, left: 0, limit: AI_MONTHLY}, 429);

  // this paragraph's own matches from the browser (checked to be real catalog numbers)
  const offered = new Set(C.list.split('\n').map(l => +l.split('|')[0]));
  const cands = Array.isArray(body.cands) ? body.cands : [];
  const para = ps.slice(0, 80).map((t, i) => {
    const ids = (Array.isArray(cands[i]) ? cands[i] : []).map(Number).filter(x => Number.isInteger(x) && x >= 0 && x < C.items.length).slice(0, 12);
    ids.forEach(x => offered.add(x));
    return `<paragraph n="${i}">\n${t.slice(0, 4000)}\n${ids.length ? 'Matches found by verse or name:\n' + ids.map(x => C.line(x, C.items[x])).join('\n') : ''}\n</paragraph>`;
  }).join('\n');

  const system = [
    {type: 'text', text: `You help Sunday school teachers, homeschool parents and youth leaders round out a Bible lesson with Lampertown, a free website that teaches the Bible visually through illustrated stories, a map of Bible lands, a timeline of lives, and step-by-step presenter lessons for a classroom screen.

The teacher gives you their own lesson notes, split into numbered paragraphs. For each paragraph where Lampertown has something that would truly help a class understand or picture it, choose up to 3 entries from the catalog below or from that paragraph's own matches. Prefer "Present" lessons and steps (they run on the classroom screen), then map stories, then lives. Choose for the idea being taught, not just a shared word. Skip a paragraph rather than force a weak link. Use each entry at most once in the whole lesson.

Then write an opening hook, 3 to 5 discussion questions written for the age group given, and one memory verse that fits the heart of the lesson, quoted exactly from the King James Version. Stay faithful to Scripture and to the teacher's own emphasis; don't add doctrine the notes don't teach. Always answer with the lesson_suggestions tool.

Catalog (number|what it is|detail):
${C.list}`, cache_control: {type: 'ephemeral'}}
  ];
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json'},
    body: JSON.stringify({
      model: AI_MODEL, max_tokens: 12000, output_config: {effort: 'low'}, system, tools: [SUGGEST_TOOL], tool_choice: {type: 'auto'},
      messages: [{role: 'user', content: `Age group: ${AGES[age]}\n\nMy lesson notes:\n${para}`}]
    })
  });
  const o = await r.json().catch(() => ({}));
  if (!r.ok) {
    console.error('anthropic', r.status, JSON.stringify(o).slice(0, 400));
    const msg = r.status === 429 || r.status === 529 ? 'The AI is busy right now. Please try again in a minute.'
      : /credit|billing/i.test(JSON.stringify(o)) ? 'The AI step is paused for the moment. Please try again later.' : 'The AI couldn’t answer just now. Please try again.';
    return json({error: `${msg} (code ${r.status}${o.error && o.error.type ? ' ' + o.error.type : ''})`}, 502);
  }
  const out = (o.content || []).find(c => c.type === 'tool_use');
  if (!out) { console.error('no tool_use', o.stop_reason, JSON.stringify(o.content || []).slice(0, 400));
    return json({error: `The AI couldn’t answer just now. Please try again. (code ${o.stop_reason || 'no answer'})`}, 502); }
  const a = out.input || {}, seen = new Set();
  const pub = it => ({k: it.k, t: it.t, u: it.u, p: it.p, s: it.s || ''});
  const result = {
    age,
    paras: (Array.isArray(a.paragraphs) ? a.paragraphs : []).map(g => ({
      i: Number(g.p),
      links: (Array.isArray(g.links) ? g.links : []).filter(l => {
        const id = Number(l.id);
        if (!Number.isInteger(id) || !offered.has(id) || seen.has(id) || !C.items[id]) return false;
        seen.add(id); return true;
      }).slice(0, 3).map(l => ({...pub(C.items[Number(l.id)]), id: Number(l.id), why: String(l.why || '').slice(0, 220)}))
    })).filter(g => Number.isInteger(g.i) && g.i >= 0 && g.i < ps.length && g.links.length),
    hook: String(a.hook || '').slice(0, 800),
    questions: (Array.isArray(a.questions) ? a.questions : []).map(q => String(q).slice(0, 300)).slice(0, 5),
    verse: a.verse && a.verse.ref ? {ref: String(a.verse.ref).slice(0, 60), text: String(a.verse.text || '').slice(0, 600)} : null
  };
  await env.DB.prepare('INSERT INTO ai_use (user_id, month, n) VALUES (?, ?, 1) ON CONFLICT(user_id, month) DO UPDATE SET n = n + 1').bind(user, month()).run();
  await env.DB.prepare('INSERT OR REPLACE INTO ai_cache (user_id, key, data, created) VALUES (?, ?, ?, ?)').bind(user, key, JSON.stringify(result), Date.now()).run();
  const u = o.usage || {};
  console.log('suggest', user, 'in', u.input_tokens, 'cache_w', u.cache_creation_input_tokens, 'cache_r', u.cache_read_input_tokens, 'out', u.output_tokens);
  return json({...result, id: key.slice(0, 20), cached: false, left: Math.max(0, AI_MONTHLY - n - 1), limit: AI_MONTHLY});
}

// ---------- placing a teacher's own notes on a presenter lesson's steps ----------
// The presenter sends the teacher's uploaded notes and the lesson's steps ({id, t}); Claude puts each paragraph on the
// step where the teacher will want it while teaching, or on 'top' (prayer, supplies, background for the whole lesson).
// The browser splits the notes with the same paragraphs() rule, so paragraph numbers line up. Counts as one AI analysis.
const PLACE_TOOL = {
  name: 'place_notes', strict: true,
  description: 'Say which lesson step each paragraph of the teacher’s notes belongs with.',
  input_schema: {
    type: 'object', additionalProperties: false,
    properties: {
      places: {type: 'array', description: 'One entry for every paragraph, in order.', items: {
        type: 'object', additionalProperties: false, properties: {
          p: {type: 'integer', description: 'Paragraph number, as given'},
          step: {type: 'string', description: 'A step id from the list, or "top" for notes about the whole lesson.'}
        }, required: ['p', 'step']}}
    },
    required: ['places']
  }
};
async function place(request, env, user) {
  if (request.method !== 'POST') return json({error: 'Not found'}, 404);
  const used = async () => { const r = await env.DB.prepare('SELECT n FROM ai_use WHERE user_id = ? AND month = ?').bind(user, month()).first(); return r ? r.n : 0; };
  let body = {}; try { body = await request.json(); } catch (e) {}
  if (!env.ANTHROPIC_API_KEY) return json({error: 'The AI step isn’t switched on yet'}, 503);
  const text = String(body.text || '').replace(/\r\n?/g, '\n').trim();
  if (!text) return json({error: 'Add your notes first'}, 400);
  if (text.length > AI_MAX_TEXT) return json({error: 'These notes are too long to place automatically.'}, 413);
  const steps = (Array.isArray(body.steps) ? body.steps : []).slice(0, 120)
    .map(x => ({id: String(x && x.id || ''), t: String(x && x.t || '').replace(/\s+/g, ' ').slice(0, 300)}))
    .filter(x => /^[\w-]{1,48}$/.test(x.id));
  if (!steps.length) return json({error: 'No steps to place notes on'}, 400);
  const ids = new Set(steps.map(x => x.id));
  const ps = paragraphs(text).slice(0, 150);
  const key = await sha(`place|${String(body.piece || '').slice(0, 32)}|${steps.map(x => x.id + ':' + x.t).join('|')}|${text}`);
  const hit = await env.DB.prepare('SELECT data FROM ai_cache WHERE user_id = ? AND key = ?').bind(user, key).first();
  if (hit) return json({...JSON.parse(hit.data), cached: true, left: Math.max(0, AI_MONTHLY - await used()), limit: AI_MONTHLY});
  const n = await used();
  if (n >= AI_MONTHLY) return json({error: `You’ve used all ${AI_MONTHLY} AI analyses for this month.`, left: 0, limit: AI_MONTHLY}, 429);

  const system = `You help a Bible teacher who is about to teach a step-by-step Lampertown lesson on a classroom screen. They have uploaded their own lesson notes. Put each numbered paragraph of their notes with the ONE lesson step where they would want to see it while teaching, so their notes appear beside the right picture.

- Choose by what the paragraph teaches, not by a shared word.
- Notes usually follow the lesson in order, so a paragraph with no clear match normally goes with the same step as the paragraph before it.
- Use "top" for material about the whole lesson rather than one moment: an opening prayer, supplies, announcements, background or objectives at the start, a closing summary that covers everything.
- Give every paragraph exactly one place. Always answer with the place_notes tool.`;
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json'},
    body: JSON.stringify({
      model: AI_MODEL, max_tokens: 6000, output_config: {effort: 'low'}, system, tools: [PLACE_TOOL], tool_choice: {type: 'auto'},
      messages: [{role: 'user', content: `Lesson: ${String(body.title || '').slice(0, 120)}\n\nThe lesson's steps, in teaching order (id | what it is):\n${steps.map(x => `${x.id} | ${x.t}`).join('\n')}\n\nMy notes:\n${ps.map((t, i) => `<paragraph n="${i}">\n${t.slice(0, 3000)}\n</paragraph>`).join('\n')}`}]
    })
  });
  const o = await r.json().catch(() => ({}));
  if (!r.ok) {
    console.error('anthropic place', r.status, JSON.stringify(o).slice(0, 400));
    return json({error: r.status === 429 || r.status === 529 ? 'The AI is busy right now. Please try again in a minute.' : 'The AI couldn’t answer just now.'}, 502);
  }
  const out = (o.content || []).find(c => c.type === 'tool_use');
  if (!out) return json({error: 'The AI couldn’t answer just now.'}, 502);
  const got = new Map();
  for (const g of (out.input && Array.isArray(out.input.places) ? out.input.places : [])) {
    const i = Number(g.p), st = String(g.step || '');
    if (Number.isInteger(i) && i >= 0 && i < ps.length && (st === 'top' || ids.has(st)) && !got.has(i)) got.set(i, st);
  }
  // any paragraph the AI skipped goes with the one before it
  const result = {n: ps.length, places: ps.map((_, i) => got.get(i) || null)};
  for (let i = 0; i < result.places.length; i++) if (!result.places[i]) result.places[i] = i ? result.places[i - 1] : 'top';
  await env.DB.prepare('INSERT INTO ai_use (user_id, month, n) VALUES (?, ?, 1) ON CONFLICT(user_id, month) DO UPDATE SET n = n + 1').bind(user, month()).run();
  await env.DB.prepare('INSERT OR REPLACE INTO ai_cache (user_id, key, data, created) VALUES (?, ?, ?, ?)').bind(user, key, JSON.stringify(result), Date.now()).run();
  const u = o.usage || {};
  console.log('place', user, 'in', u.input_tokens, 'out', u.output_tokens);
  return json({...result, cached: false, left: Math.max(0, AI_MONTHLY - n - 1), limit: AI_MONTHLY});
}

// Lesson plans: the links a teacher kept or added, with the hook, questions and verse. {title, age, items, hook, questions, verse, ai, updated}
// A plan made without the AI step has a 32-character id (from the notes); an AI plan uses the AI answer's 64-character id.
async function plans(request, env, url, user) {
  const id = url.searchParams.get('id');
  if (id !== null && !/^[a-f0-9]{8,64}$/.test(id)) return json({error: 'Unknown plan'}, 400);
  if (request.method === 'GET') {
    if (!id) {
      const {results} = await env.DB.prepare('SELECT id, data, updated FROM plans WHERE user_id = ? ORDER BY updated DESC LIMIT 50').bind(user).all();
      return json({plans: results.map(r => { const d = JSON.parse(r.data); return {id: r.id, title: d.title || 'Lesson plan', n: (d.items || []).length, updated: r.updated}; })});
    }
    const r = await env.DB.prepare('SELECT data, updated FROM plans WHERE user_id = ? AND id = ?').bind(user, id).first();
    return r ? json({plan: JSON.parse(r.data), updated: r.updated}) : json({error: 'Not found'}, 404);
  }
  if (request.method === 'PUT' && id) {
    const raw = await request.text();
    if (raw.length > 200_000) return json({error: 'This plan is too large to save'}, 413);
    let d; try { d = JSON.parse(raw); } catch (e) { return json({error: 'Bad plan'}, 400); }
    const str = (v, n) => String(v == null ? '' : v).slice(0, n);
    const plan = {
      title: str(d.title, 120), age: str(d.age, 10), text: str(d.text, AI_MAX_TEXT),
      // i: the paragraph of the notes it goes with; src: 'ai' (kept AI suggestion) or 'find' (added by the teacher)
      items: (Array.isArray(d.items) ? d.items : []).slice(0, 60).map(i => ({k: str(i.k, 10), t: str(i.t, 200), u: str(i.u, 300), p: str(i.p, 80), s: str(i.s, 120), why: str(i.why, 220),
        i: Number.isInteger(i.i) && i.i >= 0 && i.i < 10000 ? i.i : 9999, src: i.src === 'find' ? 'find' : 'ai'}))
        .filter(i => /^[a-z0-9][\w\-./?=&#%]*$/i.test(i.u) && !/^[a-z]+:/i.test(i.u)),
      hook: str(d.hook, 800), questions: (Array.isArray(d.questions) ? d.questions : []).slice(0, 8).map(q => str(q, 300)),
      verse: d.verse && d.verse.ref ? {ref: str(d.verse.ref, 60), text: str(d.verse.text, 600)} : null,
      ai: d.ai !== false // false: built from Lampertown's own links only, with no AI step
    };
    const updated = Date.now();
    await env.DB.prepare('INSERT INTO plans (user_id, id, data, updated) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, id) DO UPDATE SET data = excluded.data, updated = excluded.updated')
      .bind(user, id, JSON.stringify(plan), updated).run();
    return json({ok: true, updated});
  }
  if (request.method === 'DELETE' && id) {
    await env.DB.prepare('DELETE FROM plans WHERE user_id = ? AND id = ?').bind(user, id).run();
    return json({ok: true});
  }
  return json({error: 'Not found'}, 404);
}

// ---------- Teacher Portal billing ----------
const ACTIVE = ['active', 'trialing', 'past_due'];
const isActive = s => !!(s && ACTIVE.includes(s.status));
// a membership only counts in the mode it was made in (sandbox test memberships are ignored once live keys are in)
const subOf = async (env, user) => {
  const r = await env.DB.prepare('SELECT * FROM subs WHERE user_id = ?').bind(user).first();
  return r && Number(r.livemode || 0) === (live(env) ? 1 : 0) ? r : null;
};

async function billing(request, env, url, user) {
  if (!env.STRIPE_SECRET_KEY) return json({error: 'Payments are not set up yet'}, 503);
  const path = url.pathname, POST = request.method === 'POST';
  let s = await subOf(env, user);

  if (path === '/api/billing/status') {
    const sid = url.searchParams.get('session_id');
    if (sid && /^cs_[A-Za-z0-9_]+$/.test(sid)) { // just back from Checkout: read the session so access starts right away
      const cs = await stripe(env, 'GET', `/v1/checkout/sessions/${sid}`);
      if (cs.client_reference_id === user && cs.subscription) {
        s = await saveSub(env, user, await stripe(env, 'GET', `/v1/subscriptions/${cs.subscription}`), cs.customer);
      }
    } else if (s && s.sub && (Date.now() - (s.checked || 0) > RECHECK_MS || url.searchParams.has('fresh'))) {
      s = await saveSub(env, user, await stripe(env, 'GET', `/v1/subscriptions/${s.sub}`), s.customer);
    }
    const active = isActive(s);
    const headers = {};
    if (active) headers['Set-Cookie'] = await passCookie(env, user, s);
    else headers['Set-Cookie'] = 'lt_teach=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax';
    return json({
      active, status: s ? s.status : null, plan: s ? s.plan : null,
      period_end: s ? s.period_end : null, trial_end: s ? s.trial_end : null, cancel_at_end: !!(s && s.cancel_at_end),
      trial_available: !(s && s.had_trial), test: !live(env)
    }, 200, headers);
  }

  if (path === '/api/billing/checkout' && POST) {
    if (isActive(s)) return json({error: 'You already have the Teacher Portal', active: true}, 409);
    let body = {}; try { body = await request.json(); } catch (e) {}
    const plan = body.plan === 'monthly' ? 'monthly' : 'yearly';
    const price = (await priceList(env))[plan];
    if (!price) return json({error: 'That plan is not available'}, 503);
    const params = {
      mode: 'subscription',
      'line_items[0][price]': price.id, 'line_items[0][quantity]': 1,
      client_reference_id: user,
      'subscription_data[metadata][clerk_user]': user,
      'metadata[clerk_user]': user,
      'managed_payments[enabled]': 'true',
      allow_promotion_codes: 'true',
      success_url: `${SITE}/teach?welcome=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE}/teach?canceled=1`
    };
    if (plan === 'yearly' && !(s && s.had_trial)) params['subscription_data[trial_period_days]'] = TRIAL_DAYS;
    if (s && s.customer) params.customer = s.customer;
    else if (body.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) params.customer_email = body.email;
    const cs = await stripe(env, 'POST', '/v1/checkout/sessions', params);
    return json({url: cs.url});
  }

  if ((path === '/api/billing/cancel' || path === '/api/billing/resume') && POST) {
    if (!s || !s.sub || !isActive(s)) return json({error: 'No active membership'}, 404);
    const sub = await stripe(env, 'POST', `/v1/subscriptions/${s.sub}`, {cancel_at_period_end: path.endsWith('cancel') ? 'true' : 'false'});
    s = await saveSub(env, user, sub, s.customer);
    return json({ok: true, cancel_at_end: !!s.cancel_at_end, period_end: s.period_end, trial_end: s.trial_end});
  }

  if (path === '/api/billing/manage' && POST) { // card, receipts: Stripe's billing page when it is available
    if (!s || !s.customer) return json({error: 'No membership yet'}, 404);
    try {
      const ps = await stripe(env, 'POST', '/v1/billing_portal/sessions', {customer: s.customer, return_url: `${SITE}/teach`});
      return json({url: ps.url});
    } catch (e) {
      return json({url: 'https://link.com', link: true}); // with Managed Payments, Link also manages the subscription
    }
  }
  return json({error: 'Not found'}, 404);
}

async function saveSub(env, user, sub, customer) {
  const item = sub.items && sub.items.data && sub.items.data[0];
  const look = item && item.price && item.price.lookup_key;
  const plan = look === PLANS.monthly ? 'monthly' : look === PLANS.yearly ? 'yearly' : (item && item.price && item.price.recurring && item.price.recurring.interval === 'month' ? 'monthly' : 'yearly');
  const periodEnd = sub.current_period_end || (item && item.current_period_end) || null;
  const row = {
    customer: typeof sub.customer === 'string' ? sub.customer : (customer || null), sub: sub.id, status: sub.status, plan,
    period_end: periodEnd, trial_end: sub.trial_end || null, cancel_at_end: sub.cancel_at_period_end || sub.cancel_at ? 1 : 0,
    had_trial: sub.trial_start || sub.trial_end ? 1 : 0, livemode: sub.livemode ? 1 : 0, checked: Date.now()
  };
  await env.DB.prepare(`INSERT INTO subs (user_id, customer, sub, status, plan, period_end, trial_end, cancel_at_end, had_trial, livemode, checked)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET customer = excluded.customer, sub = excluded.sub, status = excluded.status, plan = excluded.plan,
        period_end = excluded.period_end, trial_end = excluded.trial_end, cancel_at_end = excluded.cancel_at_end,
        had_trial = CASE WHEN subs.livemode = excluded.livemode THEN MAX(subs.had_trial, excluded.had_trial) ELSE excluded.had_trial END, livemode = excluded.livemode, checked = excluded.checked`)
    .bind(user, row.customer, row.sub, row.status, row.plan, row.period_end, row.trial_end, row.cancel_at_end, row.had_trial, row.livemode, row.checked).run();
  return subOf(env, user);
}

// Prices are read from Stripe by lookup key, so a price change in Stripe shows on the site without a code change.
let priceCache = null, priceAt = 0;
async function priceList(env) {
  if (priceCache && Date.now() - priceAt < 300_000) return priceCache;
  const r = await stripe(env, 'GET', `/v1/prices?active=true&lookup_keys[]=${PLANS.monthly}&lookup_keys[]=${PLANS.yearly}`);
  const out = {};
  for (const p of r.data || []) {
    const k = p.lookup_key === PLANS.monthly ? 'monthly' : p.lookup_key === PLANS.yearly ? 'yearly' : null;
    if (k) out[k] = {id: p.id, amount: p.unit_amount, currency: p.currency};
  }
  priceCache = out; priceAt = Date.now();
  return out;
}
async function prices(env) {
  if (!env.STRIPE_SECRET_KEY) return json({ready: false});
  const p = await priceList(env);
  return json({ready: true, monthly: p.monthly ? p.monthly.amount : null, yearly: p.yearly ? p.yearly.amount : null, trial_days: TRIAL_DAYS, test: !live(env)});
}

// Stripe's API takes form-encoded parameters.
async function stripe(env, method, path, params) {
  const init = {method, headers: {Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'Stripe-Version': '2025-03-31.basil'}};
  if (params) {
    init.headers['Content-Type'] = 'application/x-www-form-urlencoded';
    init.body = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)])).toString();
  }
  const r = await fetch('https://api.stripe.com' + path, init);
  const o = await r.json();
  if (!r.ok) { const e = new Error((o.error && o.error.message) || `Stripe ${r.status}`); e.stripe = o.error; throw e; }
  return o;
}

// ---------- Stripe webhook: keeps "subs" up to date (renewals, cancellations, failed payments) ----------
async function webhook(request, env) {
  if (!env.STRIPE_WEBHOOK_SECRET || !env.DB) return json({error: 'Webhook not set up'}, 503);
  const body = await request.text();
  const sig = request.headers.get('Stripe-Signature') || '';
  const parts = Object.fromEntries(sig.split(',').map(kv => { const i = kv.indexOf('='); return [kv.slice(0, i), kv.slice(i + 1)]; }).filter(([k]) => k !== 'v1'));
  const v1s = sig.split(',').filter(kv => kv.startsWith('v1=')).map(kv => kv.slice(3));
  const t = Number(parts.t);
  if (!t || !v1s.length || Math.abs(Date.now() / 1000 - t) > 300) return json({error: 'Bad signature'}, 400);
  const expected = await hmacHex(env.STRIPE_WEBHOOK_SECRET, `${t}.${body}`);
  if (!v1s.some(v => safeEqual(v, expected))) return json({error: 'Bad signature'}, 400);
  await setup(env);
  const ev = JSON.parse(body), o = ev.data && ev.data.object;
  if (ev.type === 'checkout.session.completed' && o.mode === 'subscription' && o.client_reference_id && o.subscription) {
    await saveSub(env, o.client_reference_id, await stripe(env, 'GET', `/v1/subscriptions/${o.subscription}`), o.customer);
  } else if (ev.type && ev.type.startsWith('customer.subscription.') && o && o.id) {
    let user = o.metadata && o.metadata.clerk_user;
    if (!user) { const row = await env.DB.prepare('SELECT user_id FROM subs WHERE sub = ?').bind(o.id).first(); user = row && row.user_id; }
    if (user) await saveSub(env, user, await stripe(env, 'GET', `/v1/subscriptions/${o.id}`), o.customer);
  }
  return json({received: true});
}

// ---------- Clerk webhook: when someone deletes their Lampertown account ----------
// Their membership is canceled right away (so they are never billed again) and their saved notes are erased.
// Clerk signs webhooks with Svix: base64 HMAC-SHA256 of "id.timestamp.body", key = base64 part of CLERK_WEBHOOK_SECRET.
async function clerkWebhook(request, env) {
  if (!env.CLERK_WEBHOOK_SECRET || !env.DB) return json({error: 'Webhook not set up'}, 503);
  const body = await request.text();
  const id = request.headers.get('svix-id'), ts = request.headers.get('svix-timestamp'), sigs = request.headers.get('svix-signature') || '';
  if (!id || !ts || Math.abs(Date.now() / 1000 - Number(ts)) > 300) return json({error: 'Bad signature'}, 400);
  const raw = Uint8Array.from(atob(env.CLERK_WEBHOOK_SECRET.replace(/^whsec_/, '')), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', raw, {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${id}.${ts}.${body}`)));
  const expected = btoa(String.fromCharCode(...mac));
  if (!sigs.split(' ').some(p => p.startsWith('v1,') && safeEqual(p.slice(3), expected))) return json({error: 'Bad signature'}, 400);
  const ev = JSON.parse(body);
  if (ev.type === 'user.deleted' && ev.data && ev.data.id) {
    await setup(env);
    const user = ev.data.id;
    const row = await env.DB.prepare('SELECT * FROM subs WHERE user_id = ?').bind(user).first();
    if (row && row.sub && ACTIVE.includes(row.status) && env.STRIPE_SECRET_KEY && Number(row.livemode || 0) === (live(env) ? 1 : 0)) {
      try { await stripe(env, 'DELETE', `/v1/subscriptions/${row.sub}`); } catch (e) { console.error('cancel on delete', user, e.message); return json({error: 'Could not cancel'}, 500); }
    }
    await env.DB.prepare('DELETE FROM subs WHERE user_id = ?').bind(user).run();
    await eraseTeaching(env, user);
    await env.DB.prepare('DELETE FROM ai_use WHERE user_id = ?').bind(user).run();
    // their visits stay counted, but no longer linked to them
    await env.DB.batch([env.DB.prepare('UPDATE hits SET user_id = NULL WHERE user_id = ?').bind(user), env.DB.prepare('UPDATE visitors SET user_id = NULL WHERE user_id = ?').bind(user)]);
  }
  return json({received: true});
}

// ---------- the signed pass cookie that opens presenter pages ----------
async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
}
async function hmacHex(secret, msg) {
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const passSecret = env => 'lt-pass:' + (env.PASS_SECRET || env.STRIPE_SECRET_KEY || '');
async function passCookie(env, user, s) {
  let exp = Math.floor(Date.now() / 1000) + PASS_HOURS * 3600;
  const end = s && (s.status === 'trialing' ? s.trial_end : s.period_end);
  if (end && s.cancel_at_end) exp = Math.min(exp, end + 3600);
  const val = `${user}.${exp}`;
  const sig = await hmacHex(passSecret(env), val);
  return `lt_teach=${val}.${sig}; Path=/; Max-Age=${Math.max(60, exp - Math.floor(Date.now() / 1000))}; HttpOnly; Secure; SameSite=Lax`;
}
async function passUser(request, env) {
  if (!env.STRIPE_SECRET_KEY) return null;
  const m = /(?:^|;\s*)lt_teach=([^;]+)/.exec(request.headers.get('Cookie') || '');
  if (!m) return null;
  const v = m[1], i = v.lastIndexOf('.');
  if (i < 0) return null;
  const val = v.slice(0, i), sig = v.slice(i + 1), j = val.lastIndexOf('.');
  const user = val.slice(0, j), exp = Number(val.slice(j + 1));
  if (!user || !exp || exp < Date.now() / 1000) return null;
  return safeEqual(sig, await hmacHex(passSecret(env), val)) ? user : null;
}

// ---------- checking the Clerk sign-in token ----------
let jwks = null, jwksAt = 0;
async function keys(refresh) {
  if (!jwks || refresh || Date.now() - jwksAt > 3600_000) {
    const r = await fetch(CLERK_ISSUER + '/.well-known/jwks.json');
    if (!r.ok) throw new Error('Could not load Clerk keys');
    jwks = (await r.json()).keys || []; jwksAt = Date.now();
  }
  return jwks;
}
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function signedInUser(request) {
  const m = /^Bearer (.+)$/.exec(request.headers.get('Authorization') || '');
  if (!m) return null;
  const parts = m[1].split('.');
  if (parts.length !== 3) return null;
  let head, claims;
  try { head = JSON.parse(new TextDecoder().decode(b64u(parts[0]))); claims = JSON.parse(new TextDecoder().decode(b64u(parts[1]))); } catch (e) { return null; }
  if (head.alg !== 'RS256') return null;
  let jwk = (await keys()).find(k => k.kid === head.kid);
  if (!jwk) jwk = (await keys(true)).find(k => k.kid === head.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, {name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256'}, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) return null;
  const now = Math.floor(Date.now() / 1000);
  if (claims.iss !== CLERK_ISSUER) return null;
  if (typeof claims.exp !== 'number' || claims.exp < now - 5) return null;
  if (typeof claims.nbf === 'number' && claims.nbf > now + 5) return null;
  if (claims.azp && !ORIGINS.includes(claims.azp)) return null;
  return typeof claims.sub === 'string' && claims.sub ? claims.sub : null;
}

// ---------- files (with Range support for videos) ----------
async function serveFile(request, env) {
  const res = await env.ASSETS.fetch(request);
  const range = request.headers.get('Range');
  if (res.status !== 200) return res;
  const headers = new Headers(res.headers);
  headers.set('Accept-Ranges', 'bytes');
  if (!range) return new Response(res.body, { status: 200, headers });
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  if (!m || (m[1] === '' && m[2] === '')) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  let start, end;
  if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  headers.delete('ETag');
  return new Response(buf.slice(start, end + 1), { status: 206, headers });
}

// ---------- visits: site/hit.js counts page views for the admin portal ----------
// No cookies. hit.js keeps a random visitor code in the browser (localStorage) and a visit code for the tab
// (sessionStorage). We keep the page, the time spent on it, the site that sent the visitor (host only), the country
// and state/region from Cloudflare, and phone/tablet/computer. If the visitor is signed in, hit.js links the browser
// to their account (/api/hit/who), so the admin portal can show an account's visits.
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|monitor|curl|wget|python|node-fetch/i;
const ID_RE = /^[a-z0-9]{8,32}$/;
const KEEP_DAYS = 400;
const rnd = v => { const n = Number(v); return v == null || v === '' || !isFinite(n) ? null : Math.round(n * 10) / 10; }; // ~10 km
const etDay = ts => new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date(ts));
async function hit(request, env, url) {
  const none = () => new Response(null, {status: 204, headers: {'cache-control': 'no-store'}});
  if (request.method !== 'POST' || !env.DB) return none();
  const origin = request.headers.get('Origin');
  if (origin && !ORIGINS.includes(origin)) return none();
  if (BOT.test(request.headers.get('User-Agent') || '')) return none();
  const raw = await request.text();
  if (raw.length > 2000) return none();
  let b; try { b = JSON.parse(raw); } catch (e) { return none(); }
  const vid = String(b.v || ''), sid = String(b.s || '');
  if (!ID_RE.test(vid)) return none();
  await setup(env);
  if (url.pathname === '/api/hit/end') { // time on the page, in seconds (visible time only), sent when the visitor leaves it
    const id = Number(b.id), dur = Math.round(Number(b.d));
    if (Number.isInteger(id) && dur >= 0) await env.DB.prepare('UPDATE hits SET dur = ? WHERE id = ? AND vid = ?').bind(Math.min(dur, 3 * 3600), id, vid).run();
    return none();
  }
  if (!ID_RE.test(sid)) return none();
  const path = String(b.p || '').slice(0, 160);
  if (!path.startsWith('/')) return none();
  let ref = '';
  try { const h = new URL(String(b.r || '')).hostname.replace(/^www\./, ''); if (h && !/(^|\.)lampertown\.com$/.test(h)) ref = h.slice(0, 80); } catch (e) {}
  const ua = request.headers.get('User-Agent') || '';
  const device = /iPad|Tablet/i.test(ua) || (/Macintosh/.test(ua) && b.t) ? 'tablet' : /Mobi|Android|iPhone|iPod/i.test(ua) ? 'phone' : 'computer';
  const cf = request.cf || {}, ts = Date.now();
  const [, ins] = await env.DB.batch([
    env.DB.prepare('INSERT INTO visitors (vid, first, last, n) VALUES (?, ?, ?, 1) ON CONFLICT(vid) DO UPDATE SET last = excluded.last, n = visitors.n + 1').bind(vid, ts, ts),
    env.DB.prepare('INSERT INTO hits (ts, day, vid, sid, path, ref, country, region, device, city, lat, lon, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, (SELECT user_id FROM visitors WHERE vid = ?)) RETURNING id')
      .bind(ts, etDay(ts), vid, sid, path, ref, String(cf.country || ''), String(cf.region || '').slice(0, 60), device, String(cf.city || '').slice(0, 60), rnd(cf.latitude), rnd(cf.longitude), vid)
  ]);
  if (Math.random() < 0.002) await env.DB.prepare('DELETE FROM hits WHERE ts < ?').bind(ts - KEEP_DAYS * 86400_000).run();
  const id = ins.results && ins.results[0] && ins.results[0].id;
  return json({id});
}
async function hitWho(request, env, user) {
  if (request.method !== 'POST') return json({error: 'Not found'}, 404);
  let b = {}; try { b = await request.json(); } catch (e) {}
  const vid = String(b.v || '');
  if (!ID_RE.test(vid)) return json({ok: false});
  await env.DB.batch([
    env.DB.prepare('UPDATE visitors SET user_id = ? WHERE vid = ?').bind(user, vid),
    env.DB.prepare('UPDATE hits SET user_id = ? WHERE vid = ? AND user_id IS NULL').bind(user, vid)
  ]);
  return json({ok: true});
}

// ---------- "Share an idea": a copy of each message for the admin portal (Web3Forms still emails it) ----------
async function idea(request, env) {
  if (request.method !== 'POST' || !env.DB) return json({error: 'Not found'}, 404);
  const origin = request.headers.get('Origin');
  if (!origin || !ORIGINS.includes(origin)) return json({error: 'Not allowed'}, 403);
  let b = {}; try { b = await request.json(); } catch (e) {}
  const s = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
  const name = s(b.name, 80), email = s(b.email, 120), message = s(b.message, 3000);
  if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({error: 'Missing'}, 400);
  await setup(env);
  await env.DB.prepare('INSERT INTO ideas (ts, name, email, kind, message, page) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(Date.now(), name, email, s(b.kind, 60), message, s(b.page, 300)).run();
  return json({ok: true});
}

// ---------- the admin portal (site/admin.html) ----------
// Only Lampertown's administrators get answers here: their Clerk account's verified primary email must be listed in
// the Worker variable ADMIN_EMAILS (comma-separated), or their Clerk user id in ADMIN_USERS.
// Account names and emails come from Clerk's Backend API, which needs the Worker secret CLERK_SECRET_KEY
// (Clerk dashboard > Configure > API keys > Secret key, sk_live_...).
const adminCache = new Map();
async function clerkApi(env, path, method = 'GET') {
  const r = await fetch('https://api.clerk.com' + path, {method, headers: {Authorization: `Bearer ${String(env.CLERK_SECRET_KEY).trim().replace(/^["']|["']$/g, '')}`}});
  const o = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(`Clerk ${r.status}`); e.status = r.status; throw e; }
  return o;
}
const primaryEmail = u => (u.email_addresses || []).find(x => x.id === u.primary_email_address_id) || (u.email_addresses || [])[0] || null;
const adminList = env => String(env.ADMIN_EMAILS || '').split(/[,;\s]+/).map(x => x.replace(/["'<>]/g, '').trim().toLowerCase()).filter(Boolean);
async function adminEmail(env, user) {
  const ids = String(env.ADMIN_USERS || '').split(',').map(x => x.trim()).filter(Boolean);
  if (ids.includes(user)) return {email: 'admin'};
  const list = adminList(env);
  if (!env.CLERK_SECRET_KEY || !list.length) return {email: null, why: 'setup'};
  const c = adminCache.get(user);
  if (c && Date.now() - c.at < (c.email ? 600_000 : 15_000)) return c;
  let out;
  try {
    const e = primaryEmail(await clerkApi(env, `/v1/users/${encodeURIComponent(user)}`));
    if (!e) out = {email: null, why: 'Clerk has no email on this account.'};
    else if (!list.includes(String(e.email_address).toLowerCase())) out = {email: null, why: `This account's email isn't in ADMIN_EMAILS (the setting has ${list.length} email${list.length > 1 ? 's' : ''}; check the spelling).`};
    else if (!e.verification || e.verification.status !== 'verified') out = {email: null, why: 'This email is not verified in Clerk yet.'};
    else out = {email: e.email_address};
  } catch (err) {
    console.error('admin check', err.message);
    out = {email: null, why: err.status === 401 || err.status === 403 ? 'Clerk refused CLERK_SECRET_KEY. Check that it is the Secret key (sk_live_…) of the production instance, copied whole.'
      : err.status === 404 ? 'Clerk could not find this account with CLERK_SECRET_KEY. The key may belong to the development instance (sk_test_…) instead of production.'
      : 'Could not reach Clerk (' + (err.status || err.message) + ').'};
  }
  out.at = Date.now();
  adminCache.set(user, out);
  return out;
}

let usersCache = null, usersAt = 0;
async function clerkUsers(env, fresh) {
  if (!env.CLERK_SECRET_KEY) return null;
  if (usersCache && !fresh && Date.now() - usersAt < 60_000) return usersCache;
  const out = [];
  for (let off = 0; off < 20000; off += 500) {
    const page = await clerkApi(env, `/v1/users?limit=500&offset=${off}&order_by=-created_at`);
    const arr = Array.isArray(page) ? page : page.data || [];
    out.push(...arr);
    if (arr.length < 500) break;
  }
  usersCache = out.map(u => {
    const e = primaryEmail(u), um = u.unsafe_metadata || {};
    return {id: u.id, name: [u.first_name, u.last_name].filter(Boolean).join(' '), email: e ? e.email_address : '',
      image: u.has_image ? u.image_url : '', created: u.created_at, lastSignIn: u.last_sign_in_at, lastActive: u.last_active_at || null,
      via: (u.external_accounts || []).map(x => String(x.provider || '').replace(/^oauth_/, '')).filter(Boolean).join(', ') || 'email',
      updates: um.updates === true, updatesAsked: 'updates' in um, banned: !!u.banned};
  });
  usersAt = Date.now();
  return usersCache;
}

// Teacher Portal members straight from Stripe, with what each one pays (after promo codes). Cached 5 minutes.
let stripeSubsCache = null, stripeSubsAt = 0;
async function stripeSubs(env) {
  if (!env.STRIPE_SECRET_KEY) return [];
  if (stripeSubsCache && Date.now() - stripeSubsAt < 300_000) return stripeSubsCache;
  const out = [];
  let after = '';
  for (let i = 0; i < 20; i++) {
    const r = await stripe(env, 'GET', `/v1/subscriptions?status=all&limit=100&expand[]=data.discounts${after ? '&starting_after=' + after : ''}`);
    for (const s of r.data || []) {
      const item = s.items && s.items.data && s.items.data[0], price = item && item.price || {};
      let amt = (price.unit_amount || 0) * ((item && item.quantity) || 1);
      for (const d of s.discounts || []) {
        const c = d && typeof d === 'object' ? (d.coupon || (d.source && d.source.coupon)) : null;
        if (c && typeof c === 'object') { if (c.percent_off) amt = amt * (1 - c.percent_off / 100); else if (c.amount_off) amt = Math.max(0, amt - c.amount_off); }
      }
      const yearly = price.recurring && price.recurring.interval === 'year';
      out.push({sub: s.id, customer: typeof s.customer === 'string' ? s.customer : s.customer && s.customer.id, user: s.metadata && s.metadata.clerk_user || null,
        status: s.status, plan: yearly ? 'yearly' : 'monthly', pays: Math.round(amt), monthly: Math.round(yearly ? amt / 12 : amt),
        free: amt === 0 && (price.unit_amount || 0) > 0, created: s.created * 1000, trial_end: s.trial_end ? s.trial_end * 1000 : null,
        period_end: (s.current_period_end || (item && item.current_period_end) || 0) * 1000 || null,
        cancel_at_end: !!(s.cancel_at_period_end || s.cancel_at), canceled_at: s.canceled_at ? s.canceled_at * 1000 : null, livemode: !!s.livemode});
    }
    if (!r.has_more || !(r.data || []).length) break;
    after = r.data[r.data.length - 1].id;
  }
  stripeSubsCache = out; stripeSubsAt = Date.now();
  return out;
}

// start of today in New York, as a timestamp
function etMidnight() {
  const now = Date.now(), d = new Date(new Date(now).toLocaleString('en-US', {timeZone: 'America/New_York'}));
  const off = now - d.getTime(); d.setHours(0, 0, 0, 0);
  return d.getTime() + off;
}

async function admin(request, env, url, user) {
  const chk = await adminEmail(env, user), email = chk.email;
  if (!email) {
    if (chk.why === 'setup')
      return json({error: 'The admin portal needs two settings in Cloudflare first.', setup: true, clerk: !!env.CLERK_SECRET_KEY, emails: adminList(env).length > 0, you: user}, 503);
    return json({error: 'This page is only for Lampertown’s administrators.', why: chk.why}, 403);
  }
  const p = url.pathname.slice('/api/admin/'.length), q = url.searchParams, M = request.method;
  const days = Math.min(Math.max(Number(q.get('days')) || 30, 1), KEEP_DAYS);
  const since = Date.now() - days * 86400_000;
  const all = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).all()).results;
  const one = async (sql, ...a) => await env.DB.prepare(sql).bind(...a).first();
  const D = 86400_000;

  // the chart's columns: one per day (New York time), or one per hour for the last 24 hours
  const perDay = days === 1
    ? 'SELECT CAST(ts / 3600000 AS INTEGER) AS day, COUNT(*) AS views, COUNT(DISTINCT vid) AS visitors FROM hits WHERE ts >= ? GROUP BY 1 ORDER BY 1'
    : 'SELECT day, COUNT(*) AS views, COUNT(DISTINCT vid) AS visitors FROM hits WHERE ts >= ? GROUP BY day ORDER BY day';

  if (p === 'me') return json({ok: true, email, clerk: !!env.CLERK_SECRET_KEY, stripe: !!env.STRIPE_SECRET_KEY, live: live(env)});

  if (p === 'summary') {
    const users = await clerkUsers(env).catch(e => { console.error(e); return null; });
    const subs = (await stripeSubs(env).catch(e => { console.error(e); return []; })).filter(s => s.livemode === live(env));
    const act = subs.filter(s => ACTIVE.includes(s.status));
    const span = async from => one('SELECT COUNT(*) AS views, COUNT(DISTINCT vid) AS visitors FROM hits WHERE ts >= ?', from);
    return json({
      accounts: users ? {total: users.length, new7: users.filter(u => u.created > Date.now() - 7 * D).length, newN: users.filter(u => u.created > since).length,
        updates: users.filter(u => u.updates).length, signupsByDay: users.filter(u => u.created > since).map(u => etDay(u.created))} : null,
      members: {active: act.filter(s => s.status === 'active').length, trialing: act.filter(s => s.status === 'trialing').length,
        pastDue: act.filter(s => s.status === 'past_due').length, canceling: act.filter(s => s.cancel_at_end).length,
        monthly: act.filter(s => s.plan === 'monthly').length, yearly: act.filter(s => s.plan === 'yearly').length,
        free: act.filter(s => s.free).length, mrr: act.filter(s => s.status !== 'trialing').reduce((a, s) => a + s.monthly, 0)},
      traffic: {today: await span(etMidnight()), d7: await span(Date.now() - 7 * D), range: await span(since),
        newVisitors: (await one('SELECT COUNT(*) AS n FROM visitors WHERE first >= ?', since)).n,
        daily: await all(perDay, since)},
      messages: (await one('SELECT COUNT(*) AS n FROM ideas WHERE done = 0')).n,
      ai: (await one('SELECT COALESCE(SUM(n), 0) AS n FROM ai_use WHERE month = ?', month())).n,
      notes: await one('SELECT COUNT(DISTINCT user_id) AS teachers, COUNT(*) AS n FROM notes'),
      plans: (await one('SELECT COUNT(*) AS n FROM plans')).n
    });
  }

  if (p === 'traffic') {
    // the first page of each visit (its entry page and where it came from)
    const firsts = 'SELECT sid, MIN(id) AS id FROM hits WHERE ts >= ? GROUP BY sid';
    return json({
      daily: await all(perDay, since),
      pages: await all('SELECT path, COUNT(*) AS views, COUNT(DISTINCT vid) AS visitors, CAST(AVG(dur) AS INTEGER) AS dur FROM hits WHERE ts >= ? GROUP BY path ORDER BY views DESC LIMIT 60', since),
      entries: await all(`SELECT h.path, COUNT(*) AS n FROM hits h JOIN (${firsts}) f ON h.id = f.id GROUP BY h.path ORDER BY n DESC LIMIT 15`, since),
      refs: await all(`SELECT CASE WHEN h.ref = '' OR h.ref IS NULL THEN '(typed in, bookmark or app)' ELSE h.ref END AS ref, COUNT(*) AS n FROM hits h JOIN (${firsts}) f ON h.id = f.id GROUP BY 1 ORDER BY n DESC LIMIT 20`, since),
      countries: await all('SELECT country, COUNT(DISTINCT vid) AS n FROM hits WHERE ts >= ? GROUP BY country ORDER BY n DESC LIMIT 25', since),
      regions: await all("SELECT region, COUNT(DISTINCT vid) AS n FROM hits WHERE ts >= ? AND country = 'US' AND region != '' GROUP BY region ORDER BY n DESC LIMIT 25", since),
      devices: await all('SELECT device, COUNT(DISTINCT vid) AS n FROM hits WHERE ts >= ? GROUP BY device ORDER BY n DESC', since),
      sessions: await one('SELECT COUNT(DISTINCT sid) AS n, CAST(COALESCE(SUM(dur), 0) AS INTEGER) AS secs FROM hits WHERE ts >= ?', since),
      returning: (await one('SELECT COUNT(*) AS n FROM visitors WHERE last >= ? AND first < ?', since, since)).n,
      fresh: (await one('SELECT COUNT(*) AS n FROM visitors WHERE first >= ?', since)).n
    });
  }

  if (p === 'sessions') { // recent visits, each with the pages it went through
    const who = q.get('user'), lim = Math.min(Number(q.get('limit')) || 40, 200);
    const sids = who
      ? await all('SELECT sid, MIN(ts) AS t FROM hits WHERE user_id = ? GROUP BY sid ORDER BY t DESC LIMIT ?', who, lim)
      : await all('SELECT sid, MIN(ts) AS t FROM hits WHERE ts >= ? GROUP BY sid ORDER BY t DESC LIMIT ?', since, lim);
    if (!sids.length) return json({sessions: []});
    const rows = await all(`SELECT sid, vid, ts, path, ref, country, region, city, device, dur, user_id FROM hits WHERE sid IN (${sids.map(() => '?').join(',')}) ORDER BY ts`, ...sids.map(s => s.sid));
    const by = new Map(sids.map(s => [s.sid, null]));
    for (const r of rows) {
      let s = by.get(r.sid);
      if (!s) { s = {sid: r.sid, vid: r.vid, start: r.ts, ref: r.ref, country: r.country, region: r.region, city: r.city, device: r.device, user: r.user_id, pages: []}; by.set(r.sid, s); }
      if (r.user_id) s.user = r.user_id;
      s.end = r.ts + (r.dur || 0) * 1000;
      s.pages.push({p: r.path, t: r.ts, d: r.dur});
    }
    const vids = [...new Set(rows.map(r => r.vid))];
    const vm = new Map((await all(`SELECT vid, first, n FROM visitors WHERE vid IN (${vids.map(() => '?').join(',')})`, ...vids)).map(v => [v.vid, v]));
    return json({sessions: [...by.values()].filter(Boolean).map(s => ({...s, firstSeen: vm.has(s.vid) ? vm.get(s.vid).first : null}))});
  }

  if (p === 'users') {
    const users = await clerkUsers(env, q.has('fresh'));
    if (!users) return json({error: 'Add CLERK_SECRET_KEY to see accounts', setup: true}, 503);
    const subs = (await stripeSubs(env).catch(() => [])).filter(s => s.livemode === live(env));
    const subBy = new Map(); for (const s of subs) if (s.user && (!subBy.has(s.user) || ACTIVE.includes(s.status))) subBy.set(s.user, s);
    const cnt = async t => new Map((await all(`SELECT user_id, COUNT(*) AS n FROM ${t} GROUP BY user_id`)).map(r => [r.user_id, r.n]));
    const [notes, plansN, picsN] = [await cnt('notes'), await cnt('plans'), await cnt('pics')];
    const ai = new Map((await all('SELECT user_id, SUM(n) AS n FROM ai_use GROUP BY user_id')).map(r => [r.user_id, r.n]));
    const visits = new Map((await all('SELECT user_id, COUNT(*) AS n, MAX(ts) AS last FROM hits WHERE user_id IS NOT NULL GROUP BY user_id')).map(r => [r.user_id, r]));
    return json({users: users.map(u => ({...u, sub: subBy.get(u.id) || null, notes: notes.get(u.id) || 0, plans: plansN.get(u.id) || 0, pics: picsN.get(u.id) || 0,
      ai: ai.get(u.id) || 0, views: visits.has(u.id) ? visits.get(u.id).n : 0, lastVisit: visits.has(u.id) ? visits.get(u.id).last : null}))});
  }

  if (p === 'user') {
    const id = q.get('id') || '';
    if (!/^user_[A-Za-z0-9]+$/.test(id)) return json({error: 'Unknown account'}, 400);
    const users = await clerkUsers(env) || [];
    const subs = (await stripeSubs(env).catch(() => [])).filter(s => s.user === id && s.livemode === live(env));
    return json({
      user: users.find(u => u.id === id) || {id},
      subs,
      notes: (await all('SELECT piece, data, updated FROM notes WHERE user_id = ? ORDER BY updated DESC', id)).map(r => ({piece: r.piece, updated: r.updated, size: r.data.length, data: JSON.parse(r.data)})),
      plans: (await all('SELECT id, data, updated FROM plans WHERE user_id = ? ORDER BY updated DESC', id)).map(r => ({id: r.id, updated: r.updated, data: JSON.parse(r.data)})),
      pics: await all('SELECT id, created, LENGTH(data) AS size FROM pics WHERE user_id = ? ORDER BY created DESC', id),
      ai: await all('SELECT month, n FROM ai_use WHERE user_id = ? ORDER BY month DESC', id)
    });
  }

  if (p === 'pic') {
    const r = await one('SELECT data FROM pics WHERE user_id = ? AND id = ?', q.get('user') || '', q.get('id') || '');
    return r ? json({data: r.data}) : json({error: 'Not found'}, 404);
  }

  if (p === 'notes') {
    if (M === 'DELETE') { // remove one story's notes (or one lesson plan) from a teacher's account
      const u = q.get('user') || '';
      if (q.get('plan')) await env.DB.prepare('DELETE FROM plans WHERE user_id = ? AND id = ?').bind(u, q.get('plan')).run();
      else await env.DB.prepare('DELETE FROM notes WHERE user_id = ? AND piece = ?').bind(u, q.get('piece') || '').run();
      return json({ok: true});
    }
    const filled = o => Object.values(o || {}).filter(x => x && (typeof x === 'string' ? x.trim() : (x.text || '').trim())).length;
    const media = o => Object.values(o || {}).reduce((a, x) => a + (Array.isArray(x) ? x.length : 0), 0);
    return json({
      notes: (await all('SELECT user_id, piece, updated, LENGTH(data) AS size, data FROM notes ORDER BY updated DESC LIMIT 300')).map(r => {
        const d = JSON.parse(r.data);
        return {user: r.user_id, piece: r.piece, updated: r.updated, size: r.size, lessons: filled(d.lessons), steps: filled(d.steps), pics: media(d.pics), vids: media(d.vids)};
      }),
      plans: (await all('SELECT user_id, id, updated, data FROM plans ORDER BY updated DESC LIMIT 300')).map(r => { const d = JSON.parse(r.data);
        return {user: r.user_id, id: r.id, updated: r.updated, title: d.title || 'Lesson plan', items: (d.items || []).length, ai: d.ai !== false, age: d.age}; })
    });
  }

  if (p === 'messages') {
    if (M === 'POST') {
      let b = {}; try { b = await request.json(); } catch (e) {}
      await env.DB.prepare('UPDATE ideas SET done = ? WHERE id = ?').bind(b.done ? 1 : 0, Number(b.id) || 0).run();
      return json({ok: true});
    }
    if (M === 'DELETE') { await env.DB.prepare('DELETE FROM ideas WHERE id = ?').bind(Number(q.get('id')) || 0).run(); return json({ok: true}); }
    return json({messages: await all('SELECT * FROM ideas ORDER BY ts DESC LIMIT 500')});
  }

  if (p === 'ai') {
    return json({
      months: await all('SELECT month, SUM(n) AS n, COUNT(*) AS teachers FROM ai_use GROUP BY month ORDER BY month DESC LIMIT 24'),
      thisMonth: await all('SELECT user_id, n FROM ai_use WHERE month = ? ORDER BY n DESC', month()),
      limit: AI_MONTHLY, ready: !!env.ANTHROPIC_API_KEY
    });
  }

  if (p === 'places') { // for the admin map: visitors by country, US state and town
    return json({
      countries: await all('SELECT country, COUNT(DISTINCT vid) AS n FROM hits WHERE ts >= ? AND country != \'\' GROUP BY country', since),
      regions: await all("SELECT region, COUNT(DISTINCT vid) AS n FROM hits WHERE ts >= ? AND country = 'US' AND region != '' GROUP BY region", since),
      towns: await all("SELECT city, region, country, ROUND(AVG(lat), 1) AS lat, ROUND(AVG(lon), 1) AS lon, COUNT(DISTINCT vid) AS n, COUNT(*) AS views FROM hits WHERE ts >= ? AND lat IS NOT NULL GROUP BY country, region, city ORDER BY n DESC LIMIT 500", since)
    });
  }

  if (p === 'members') return json({subs: (await stripeSubs(env)).filter(s => s.livemode === live(env)), live: live(env)});
  return json({error: 'Not found'}, 404);
}
