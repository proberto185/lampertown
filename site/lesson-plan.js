// A teacher's lesson plan beside presenter mode (the teacher's window only, never the kids' screen).
// The Lesson Builder's "Teach this plan" saves the plan in localStorage "lt-plan":
//   {id, title, hook, questions, verse, items: [{k, t, u, p, why}], i}
// This adds a "Lesson plan" button; its panel shows the hook, every kept link in order, the questions and the
// memory verse, with Back / Next in plan. Present links move this window (and the kids' screen follows).
// Map and life links show over the lesson on BOTH screens: a preview in the teacher's window and full size on the
// kids' screen (BroadcastChannel "lampertown-plan"; this script also runs on the kids' screen just for that).
// Where the teacher moves on the map (#story-…, #life-…) the kids' screen follows; "Back to the lesson" closes it.
// A presenter page that can change lesson when its #hash changes sets window.LTPlanHash = true; otherwise
// moving within the same presenter page reloads it.
// When the plan moves to a different story, the kids' screen already on the TV loads that story's kids' screen
// inside itself (message "story"), so it stays full screen and the teacher never has to open it again.
// The panel only shows on presenter pages that have a step or lesson in the plan, so a plan for one story
// does not follow the teacher into another.
(() => {
  const PCH = 'BroadcastChannel' in window ? new BroadcastChannel('lampertown-plan') : null;
  const ROOT0 = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, '');
  const frameCss = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:2147483646;background:#000';
  // ——— the kids' screen: show whatever map or life page the teacher puts up ———
  if (new URLSearchParams(location.search).has('screen')) {
    if (!PCH || window.top !== window) return; // a kids' screen shown inside another one leaves this to the outer window
    let f = null, sf = null, sfKey = '';
    const keyOf = u => u.pathname.replace(/\.html$/, '') + '|' + (u.searchParams.get('p') || '');
    const ownKey = keyOf(new URL(location.href));
    PCH.onmessage = ({data: m}) => {
      if (!m) return;
      // the plan moved to another story: show that story's kids' screen right here, so this window stays
      // full screen on the TV and the teacher doesn't have to open it again. Back to this story: take it away.
      if (m.type === 'story' && m.url) {
        const u = new URL(m.url, ROOT0); if (u.origin !== location.origin) return;
        const k = keyOf(u);
        if (k === ownKey) { if (sf) { sf.remove(); sf = null; sfKey = ''; } return; }
        if (sf && sfKey === k) return; // already showing it; it follows the teacher by itself
        if (!sf) { sf = document.createElement('iframe'); sf.title = 'Lampertown'; sf.style.cssText = frameCss.replace('2147483646', '2147483645'); document.body.appendChild(sf); }
        sfKey = k; sf.src = u.href; return;
      }
      if (m.type === 'hide') { if (f) { f.remove(); f = null; } return; }
      if (m.type !== 'show' || !m.url) return;
      const u = new URL(m.url, ROOT0); if (u.origin !== location.origin) return;
      if (f) {
        let cur = null; try { cur = new URL(f.contentWindow.location.href); } catch (e) {}
        if (cur && cur.pathname === u.pathname && cur.search === u.search) { if (cur.hash !== u.hash) f.contentWindow.location.hash = u.hash; return; }
        f.src = u.href; return;
      }
      f = document.createElement('iframe'); f.title = 'Lampertown'; f.style.cssText = frameCss; f.src = u.href; document.body.appendChild(f);
    };
    PCH.postMessage({type: 'hello'});
    return;
  }
  let P = null;
  try { P = JSON.parse(localStorage.getItem('lt-plan') || 'null'); } catch (e) {}
  if (!P || !Array.isArray(P.items) || !P.items.length) return;
  const ROOT = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, '');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const abs = it => new URL(it.u, ROOT);
  const present = it => it.k === 'step' || it.k === 'lesson';
  const samePage = a => a.pathname.replace(/\.html$/, '') === location.pathname.replace(/\.html$/, '') && a.search === location.search;
  const store = () => { try { localStorage.setItem('lt-plan', JSON.stringify(P)); } catch (e) {} };
  // the plan belongs to the stories in it: on any other presenter page, stay out of the way (it stays saved)
  if (!P.items.some(it => present(it) && samePage(abs(it)))) return;
  // the kids' screen for a presenter page: the same page with ?screen, at the same lesson and step
  const kidsUrl = a => { const u = new URL(a.href); u.searchParams.set('screen', ''); return u.pathname + u.search.replace('screen=', 'screen') + u.hash; };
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
    if (!present(it)) { P.i = i; store(); showBig(it); paint(); return; }
    hideBig();
    P.i = i; store();
    if (samePage(a)) {
      if (location.hash === a.hash) { paint(); return; }
      location.hash = a.hash;
      if (!window.LTPlanHash) location.reload(); else paint();
    } else { say({type: 'story', url: kidsUrl(a)}); location.href = a.href; } // the TV switches story too
  }
  // ——— map and life pages on the big screen ———
  let big = null, bigBar = null, bigUrl = '', watch = null;
  const say = m => { if (PCH) PCH.postMessage(m); };
  function showBig(it) {
    const a = abs(it); bigUrl = a.pathname + a.search + a.hash;
    if (!big) {
      bigBar = document.createElement('div');
      bigBar.style.cssText = 'position:fixed;left:0;right:0;top:0;height:52px;z-index:2147483500;display:flex;align-items:center;gap:12px;padding:0 14px;background:linear-gradient(#1c2c4d,#14213b);color:#f4e7c9;font:800 14px Nunito,system-ui,sans-serif;border-bottom:1px solid rgba(232,195,124,.5)';
      big = document.createElement('iframe'); big.title = 'On the kids’ screen';
      big.style.cssText = 'position:fixed;left:0;right:0;top:52px;bottom:0;width:100vw;height:calc(100vh - 52px);border:0;z-index:2147483500;background:#000';
      document.body.append(big, bigBar);
      // follow the teacher around the map: the kids' screen goes where this preview goes
      watch = setInterval(() => { let h = ''; try { const w = big.contentWindow.location; h = w.pathname + w.search + w.hash; } catch (e) {} if (h && h !== bigUrl) { bigUrl = h; say({type: 'show', url: h}); } }, 400);
    }
    bigBar.innerHTML = `<span style="color:#f2c063;letter-spacing:.1em;text-transform:uppercase;font-size:11px">On the kids’ screen</span><span style="flex:1;font:600 20px 'Cormorant Garamond',Georgia,serif">${esc(it.t)}</span><span style="font-weight:600;font-size:12.5px;opacity:.75">Where you go on the map, the kids’ screen follows</span><button type="button" style="border:1px solid #a9661a;background:linear-gradient(#f2c063,#c27a22);color:#24180a;border-radius:9px;padding:8px 14px;font:800 14px Nunito,sans-serif;cursor:pointer">‹ Back to the lesson</button>`;
    bigBar.querySelector('button').onclick = () => { hideBig(); paint(); };
    big.src = a.href; say({type: 'show', url: bigUrl});
  }
  function hideBig() {
    if (!big) return;
    clearInterval(watch); big.remove(); bigBar.remove(); big = bigBar = null; say({type: 'hide'});
  }
  if (PCH) PCH.onmessage = ({data: m}) => { if (m && m.type === 'hello') say(big ? {type: 'show', url: bigUrl} : {type: 'hide'}); };
  say({type: 'hide'});
  say({type: 'story', url: kidsUrl(new URL(location.href))}); // the TV shows this story (also after Back or a reload)

  function paint() {
    const i = P.i || 0, n = P.items.length;
    b.textContent = open ? `✕  Hide lesson plan` : `☰  My lesson plan · ${Math.min(i + 1, n)} of ${n}`;
    pan.hidden = !open; if (!open) return;
    pan.innerHTML = `<h4>${esc(P.title || 'Lesson plan')}</h4>`
      + (P.hook ? `<h5>Opening hook</h5><p>${esc(P.hook)}</p>` : '')
      + `<div class="nav"><button class="bk" ${i <= 0 ? 'disabled' : ''}>‹ Back</button><button class="nx" ${i >= n - 1 ? 'disabled' : ''}>${i >= n - 1 ? 'Last in plan' : 'Next in plan ›'}</button></div>`
      + `<h5>In order</h5><ol>${P.items.map((it, k) => `<li><button class="it${k === i ? ' on' : ''}" data-k="${k}">${esc(it.t)}<small>${present(it) ? 'Present' : it.k === 'story' ? 'Map · shows on the kids’ screen' : 'Shows on the kids’ screen'}${it.p && present(it) ? ' · ' + esc(it.p) : ''}</small></button></li>`).join('')}</ol>`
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
