// "Who was there": a row of the Twelve's medallions for a miracle or a Passion Week moment,
// linking to that moment on The Twelve page. Needs twelve-data.js loaded first.
// Usage: LT_TWELVE.row('m-cana') or LT_TWELVE.row('e-supper') returns HTML ('' when there is no data).
(function () {
  const E = window.TW_EVENTS || [], T = window.TW || [], byId = Object.fromEntries(T.map(t => [t.id, t]));
  // where a page's moment is the same as one of The Twelve's moments, but the link key differs
  const ALIAS = {'e-feet': 'supper', 'e-risen': 'tomb', 'm-malchus': 'arrest'};
  // where Scripture names different men in this telling than in the moment it links to
  const OWN = {'m-catch': {ev: 'nets', ref: 'Luke 5:1–11', who: {peter: 'N', 'james-z': 'N', 'john-a': 'N'},
    note: 'Andrew is not named in Luke\'s telling; Mark 1 tells of his call beside them.'}};
  const base = (document.currentScript && document.currentScript.src || '').replace(/whos-here\.js.*$/, '');
  const nm = k => k === 'james-a' ? 'James son of Alphaeus' : k === 'simon-z' ? 'Simon the Zealot' : byId[k].short;
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const LAB = {N: 'named in Scripture', G: 'with the Twelve', T: 'identified by tradition'};
  if (!document.getElementById('lt-tw-css')) {
    const st = document.createElement('style'); st.id = 'lt-tw-css';
    st.textContent = `.lt-tw{margin-top:10px}.lt-tw .lt-tw-h{font:800 11.5px/1.2 'Alegreya Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;opacity:.75;margin-bottom:5px}
.lt-tw-row{display:flex;flex-wrap:wrap;gap:3px;align-items:center}
.lt-tw-row img{width:26px;height:26px;border-radius:50%;display:block}
.lt-tw-row .N{box-shadow:0 0 0 2px #ffcf6e,0 0 8px rgba(255,200,100,.7);width:30px;height:30px;margin:0 2px}
.lt-tw-row .T{outline:1.5px dashed #c98a3a;outline-offset:1px}
.lt-tw-row .G{opacity:.8}
.lt-tw p{margin:5px 0 0;font:13.5px/1.4 'Alegreya Sans',sans-serif;opacity:.9}
.lt-tw a.lt-tw-go{display:inline-block;margin-top:4px;font:700 13.5px 'Alegreya Sans',sans-serif;color:inherit;text-decoration:underline;text-underline-offset:2px}`;
    document.head.appendChild(st);
  }
  function row(key) {
    const own = OWN[key];
    const id = own ? own.ev : (ALIAS[key] || (E.find(e => e.link === key) || {}).id);
    const ev = E.find(e => e.id === id);
    if (!ev) return '';
    const who = own ? own.who : ev.who;
    const order = T.map(t => t.id).filter(k => who[k] && who[k] !== 'A');
    if (!order.length) return '';
    order.sort((a, b) => (who[a] === 'N' ? 0 : who[a] === 'T' ? 1 : 2) - (who[b] === 'N' ? 0 : who[b] === 'T' ? 1 : 2));
    const named = order.filter(k => who[k] === 'N').map(nm);
    const trad = order.filter(k => who[k] === 'T').map(nm);
    const grp = order.filter(k => who[k] === 'G').length;
    const away = T.filter(t => who[t.id] === 'A' && !(t.id === 'judas' && E.findIndex(e => e.id === id) > E.findIndex(e => e.id === 'field'))).map(t => nm(t.id));
    const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    let txt = named.length ? 'Named: ' + list(named) + '.' : '';
    if (trad.length) txt += ' ' + list(trad) + (trad.length > 1 ? ' are' : ' is') + ' there by tradition.';
    if (grp) txt += named.length || trad.length ? ` With ${grp === 1 ? 'one other' : 'the other ' + grp} of the Twelve.` : ` "His disciples" were there: the Twelve.`;
    if (away.length && away.length <= 3) txt += ' Not there: ' + list(away) + '.';
    else if (away.length) txt += ` The other ${['', '', '', '', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'][away.length] || away.length} were not there.`;
    if (own && own.note) txt += ' ' + own.note;
    return `<div class="lt-tw"><div class="lt-tw-h">Which of the Twelve were there</div><div class="lt-tw-row">${order.map(k => `<img class="${who[k]}" src="${base}img/em_${k}.webp" alt="${esc(byId[k].name)}" title="${esc(byId[k].name)}, ${LAB[who[k]]}" loading="lazy">`).join('')}</div><p>${esc(txt.trim())}</p><a class="lt-tw-go" href="${base}index.html#with-${ev.id}">See who was there on The Twelve ›</a></div>`;
  }
  window.LT_TWELVE = {row};
})();
