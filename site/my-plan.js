// A teacher's own lesson notes, placed on a presenter lesson's steps (Dec 3, 2026; first used by armor-present.html).
//   LTMyPlan.split(text)                 → paragraphs, split exactly as worker.js paragraphs() does
//   LTMyPlan.hash(text)                  → a short fingerprint, so a changed document is placed again
//   LTMyPlan.place({piece, title, text, steps}) → Promise {places: ['stepId' | 'top', …] per paragraph, by: 'ai' | 'words', note}
//       steps: [{id, t (what the step is, for the AI), name (the step's own title), words (for the fallback)}]
// Signed-in members use the AI (/api/place, one of their monthly AI analyses; the same notes are free to re-open).
// Signed out, or if the AI can't answer, notes are placed by matching words, and the teacher checks them in the preview.
(() => {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  function split(text) {
    const blocks = String(text || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    return blocks.length === 1 && blocks[0].split('\n').length > 3 ? blocks[0].split('\n').map(s => s.trim()).filter(Boolean) : blocks;
  }
  function hash(t) { let h = 5381; t = String(t || ''); for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36) + '-' + t.length; }

  const STOP = new Set('the a an and or but of to in on at for with by from as is are was were be been being it its this that these those he she they we you i me my our your his her their them us him not no so if then than there here what which who whom when where why how all any each every some can could will would shall should may might must do does did done have has had into out up down over under about after before again also just only very more most other such own same too one two three let lets said say says unto ye thee thou thy hath shall god lord jesus christ paul read ask class kids children students teacher step steps lesson verse'.split(' '));
  const words = t => (String(t || '').toLowerCase().match(/[a-z’']+/g) || []).map(w => w.replace(/[’']s$|[’']/g, '')).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.replace(/(ies)$/, 'y').replace(/(es|s)$/, ''));
  const refs = t => (String(t || '').match(/\d+:\d+/g) || []);

  // the fallback: each paragraph goes to the step whose words it shares most (rarer words count more);
  // with no clear match it stays with the step before it (notes usually follow the lesson in order)
  function byWords(ps, steps) {
    const sw = steps.map(s => new Set(words(s.words))), sr = steps.map(s => refs(s.words)), df = new Map();
    sw.forEach(set => set.forEach(w => df.set(w, (df.get(w) || 0) + 1)));
    let prev = -1;
    return ps.map(p => {
      const pw = new Set(words(p)), pr = refs(p), low = p.toLowerCase();
      let best = -1, bs = 0;
      steps.forEach((s, i) => {
        let sc = 0; pw.forEach(w => { if (sw[i].has(w)) sc += 1 / df.get(w); });
        pr.forEach(r => { if (sr[i].includes(r)) sc += 1.5 / Math.max(1, steps.filter((_, j) => sr[j].includes(r)).length); });
        if (s.name && s.name.length > 5 && low.includes(s.name.toLowerCase())) sc += 3; // the paragraph names this step outright
        if (i >= prev) sc *= 1.15; // a little nudge to keep the teacher's order
        if (sc > bs) { bs = sc; best = i; }
      });
      if (bs >= .9) prev = best; else best = prev;
      return best < 0 ? 'top' : steps[best].id;
    });
  }

  async function place({piece, title, text, steps}) {
    const ps = split(text);
    const A = window.LTAccount;
    if (A && A.user && A.user()) {
      try {
        const t = await A.token();
        const r = await fetch(BASE + 'api/place', {method: 'POST', headers: {Authorization: 'Bearer ' + t, 'content-type': 'application/json'},
          body: JSON.stringify({piece, title, text, steps: steps.map(s => ({id: s.id, t: s.t}))})});
        const o = await r.json().catch(() => ({}));
        if (r.ok && Array.isArray(o.places) && o.places.length === ps.length) return {places: o.places, by: 'ai', left: o.left};
        return {places: byWords(ps, steps), by: 'words', note: o.error || ''};
      } catch (e) { return {places: byWords(ps, steps), by: 'words', note: ''}; }
    }
    return {places: byWords(ps, steps), by: 'words', note: 'signed-out'};
  }
  window.LTMyPlan = {split, hash, place, byWords};
})();
