// Lampertown.com: serves the static site from ./site.
// This script does two jobs:
//  1. /api/notes: teachers' presenter notes, saved to their Lampertown account (Cloudflare D1 database "lampertown").
//     Every request must carry the teacher's Clerk sign-in token; we check it against Clerk's public keys,
//     so nobody can read or change anyone else's notes.
//  2. Videos: answer "Range" requests, which Safari and iPhones need before they will play a video.

const CLERK_ISSUER = 'https://clerk.lampertown.com';
const ORIGINS = ['https://lampertown.com', 'https://www.lampertown.com'];
const MAX_NOTES = 1_500_000; // bytes of notes per story

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try { return await api(request, env, url); }
      catch (e) { console.error(e); return json({error: 'Something went wrong'}, 500); }
    }
    return serveFile(request, env);
  }
};

// ---------- /api ----------
async function api(request, env, url) {
  if (!env.DB) return json({error: 'Notes storage is not set up'}, 503);
  const user = await signedInUser(request);
  if (!user) return json({error: 'Please sign in'}, 401);
  await setup(env);
  const piece = url.searchParams.get('piece');
  if (piece !== null && !/^[a-z0-9-]{1,32}$/.test(piece)) return json({error: 'Unknown story'}, 400);

  if (url.pathname === '/api/notes') {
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
      const data = {lessons: o.lessons || {}, steps: o.steps || {}}, updated = Number(o.updated) || Date.now();
      await env.DB.prepare('INSERT INTO notes (user_id, piece, data, updated) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, piece) DO UPDATE SET data = excluded.data, updated = excluded.updated')
        .bind(user, piece, JSON.stringify(data), updated).run();
      return json({ok: true, updated});
    }
    if (request.method === 'DELETE') { // one story's notes, or every note this teacher has saved
      if (piece) await env.DB.prepare('DELETE FROM notes WHERE user_id = ? AND piece = ?').bind(user, piece).run();
      else await env.DB.prepare('DELETE FROM notes WHERE user_id = ?').bind(user).run();
      return json({ok: true});
    }
  }
  return json({error: 'Not found'}, 404);
}

let tablesReady = false;
async function setup(env) {
  if (tablesReady) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS notes (user_id TEXT NOT NULL, piece TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY (user_id, piece))').run();
  tablesReady = true;
}

function json(o, status = 200) {
  return new Response(JSON.stringify(o), {status, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store'}});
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
