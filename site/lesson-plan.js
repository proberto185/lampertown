// A teacher's lesson plan beside presenter mode (the teacher's window only, never the kids' screen).
// The Lesson Builder's "Teach this plan" saves the plan in localStorage "lt-plan":
//   {id, title, hook, questions, verse, items: [{k, t, u, p, why}], i}
// This adds a "Lesson plan" button; its panel shows the hook, every kept link in order, the questions and the
// memory verse, with Back / Next in plan. Present links move this window (and the kids' screen follows);
// map and life links open in a new tab.
// A presenter page that can change lesson when its #hash changes sets window.LTPlanHash = true; otherwise
// moving within the same presenter page reloads it.
(() => {
  if (new URLSearchParams(location.search).has('screen')) return;
  let P = null;
  try { P = JSON.parse(localStorage.getItem('lt-plan') || 'null'); } catch (e) {}
  if (!P || !Array.isArray(P.items) || !P.items.length) return;
  const ROOT = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, '');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const abs = it => new URL(it.u, ROOT);
  const present = it => it.k === 'step' || it.k === 'lesson';
  const samePage = a => a.pathname.replace(/\.html$/, '') === location.pathname.replace(/\.html$/, '') && a.search === location.search;
  const store = () => { try { localStorage.setItem('lt-plan', JSON.stringify(P)); } catch (e) {} };
  // which plan item is this page? the saved position if it fits, otherwise the first item on this page
  if (!(P.items[P.i] && samePage(abs(P.items[P.i])))) {
    const j = P.items.findIndex(it => samePage(abs(it)) && abs(it).hash === location.hash);
    const k = j >= 0 ? j : P.items.findIndex(it => samePage(abs(it)));
    if (k >= 0) { P.i = k; store(); }
  }
  // opened straight from "Teach this plan": show the plan right away
  let open = !!P.fresh;
  if (P.fresh) { delete P.fresh; store(); }
  const css = document.createElement('style');
  css.textContent = `
.ltplan-b{position:fixed;left:14px;bottom:14px;z-index:2147483600;display:inline-flex;align-items:center;gap:8px;background:linear-gradient(#f2c063,#c27a22);color:#24180a;border:1px solid #a9661a;border-radius:999px;padding:9px 16px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 0 0 3px rgba(242,192,99,.35),0 6px 18px rgba(0,0,0,.45)}
.ltplan{position:fixed;left:14px;bottom:62px;z-index:2147483600;width:min(380px,calc(100vw - 28px));max-height:min(72vh,640px);overflow:auto;background:#fbf4e4;color:#2e1f0e;border:2px solid #e0b860;border-radius:14px;padding:14px 16px;font:15px/1.5 Nunito,system-ui,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.45)}
.ltplan[hidden]{display:none}
.ltplan h4{margin:0 0 2px;font:600 22px/1.15 "Cormorant Garamond",Georgia,serif}
.ltplan h5{margin:12px 0 4px;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#8a5a12}
.ltplan p{margin:0}.ltplan ol{margin:0;padding-left:20px}
.ltplan .it{all:unset;display:block;cursor:pointer;padding:4px 6px;border-radius:7px;line-height:1.35}
.ltplan .it:hover{background:#fff}.ltplan .it.on{background:#ffe9b0;font-weight:800}
.ltplan .it small{display:block;font-weight:600;color:#6f5a3a;font-size:12.5px}
.ltplan .nav{display:flex;gap:8px;margin:10px 0 2px}
.ltplan .nav button,.ltplan .end{border:1px solid #d8c299;background:#f4e7cc;border-radius:9px;padding:6px 12px;font:800 13px Nunito,system-ui,sans-serif;cursor:pointer;color:#2e1f0e}
.ltplan .nav .nx{background:linear-gradient(#f2c063,#c27a22);border-color:#c27a22;flex:1}
.ltplan .nav button:disabled{opacity:.45;cursor:default}
.ltplan .verse{font:19px/1.35 "Cormorant Garamond",Georgia,serif}.ltplan cite{display:block;font:800 12px Nunito,sans-serif;color:#a9661a;font-style:normal}
.ltplan .end{margin-top:12px;background:none;color:#8c2f2a}`;
  document.head.appendChild(css);
  const b = document.createElement('button'); b.type = 'button'; b.className = 'ltplan-b';
  const pan = document.createElement('div'); pan.className = 'ltplan'; pan.hidden = true; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Lesson plan');
  document.body.append(pan, b);
  b.onclick = () => { open = !open; paint(); };
  function go(i) {
    const it = P.items[i]; if (!it) return;
    const a = abs(it);
    if (!present(it)) { P.i = i; store(); paint(); window.open(a.href, '_blank', 'noopener'); return; }
    P.i = i; store();
    if (samePage(a)) {
      if (location.hash === a.hash) { paint(); return; }
      location.hash = a.hash;
      if (!window.LTPlanHash) location.reload(); else paint();
    } else location.href = a.href;
  }
  function paint() {
    const i = P.i || 0, n = P.items.length;
    b.textContent = open ? `✕  Hide lesson plan` : `☰  My lesson plan · ${Math.min(i + 1, n)} of ${n}`;
    pan.hidden = !open; if (!open) return;
    pan.innerHTML = `<h4>${esc(P.title || 'Lesson plan')}</h4>`
      + (P.hook ? `<h5>Opening hook</h5><p>${esc(P.hook)}</p>` : '')
      + `<div class="nav"><button class="bk" ${i <= 0 ? 'disabled' : ''}>‹ Back</button><button class="nx" ${i >= n - 1 ? 'disabled' : ''}>${i >= n - 1 ? 'Last in plan' : 'Next in plan ›'}</button></div>`
      + `<h5>In order</h5><ol>${P.items.map((it, k) => `<li><button class="it${k === i ? ' on' : ''}" data-k="${k}">${esc(it.t)}<small>${present(it) ? 'Present' : it.k === 'story' ? 'Map · opens in a new tab' : 'Opens in a new tab'}${it.p && present(it) ? ' · ' + esc(it.p) : ''}</small></button></li>`).join('')}</ol>`
      + (P.questions && P.questions.length ? `<h5>Discussion questions</h5><ol>${P.questions.map(q => `<li>${esc(q)}</li>`).join('')}</ol>` : '')
      + (P.verse ? `<h5>Memory verse</h5><p class="verse">${esc(P.verse.text)}<cite>${esc(P.verse.ref)} (KJV)</cite></p>` : '')
      + `<button class="end">End this plan</button>`;
    pan.querySelector('.bk').onclick = () => go(i - 1);
    pan.querySelector('.nx').onclick = () => go(i + 1);
    pan.querySelectorAll('.it').forEach(x => x.onclick = () => go(+x.dataset.k));
    pan.querySelector('.end').onclick = () => { if (!confirm('Close this lesson plan? It stays saved in your account and the Lesson Builder.')) return; try { localStorage.removeItem('lt-plan'); } catch (e) {} pan.remove(); b.remove(); };
  }
  paint();
})();
