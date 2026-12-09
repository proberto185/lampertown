// Presenter-mode hookup for a Lampertown story page.
// A page calls LTP.register({...}) with its lessons and steps. Opened normally, nothing changes.
// Opened as page.html?present (inside present.html), only the story's stage shows, filling the window,
// and the presenter drives it through adapter.go(lessonId, stepIndex).
// Adapter: {stage: element or selector, aspect: '2/1' (letterboxed) or null (fills the window), hide: [selectors],
//           lessons(): [{id, title, sub}], steps(lessonId): [{id, title, cap, ref, read, ask: [[label, question]], more}],
//           go(lessonId, stepIndex, {forward})}
(() => {
  const q = new URLSearchParams(location.search);
  const LTP = window.LTP = {on: q.has('present'), screen: q.has('screen'), adapter: null};
  LTP.register = a => {
    // every presented lesson ends on the gospel: if its last step doesn't already link The Way Home,
    // add the lesson's "Where's the Gospel?" line (gospel-thread.js) to what the teacher says and to More to share
    if (a.piece && typeof a.steps === 'function') {
      const own = a.steps;
      a.steps = id => {
        const s = own(id);
        try {
          const G = window.GOSPEL, n = s && s.length - 1, last = n >= 0 && s[n];
          if (G && last && !/way-home/.test(String(last.more || '') + String(last.read || ''))) {
            s[n] = Object.assign({}, last, {read: `${last.read || ''} ${G.line(a.piece, id)}`.trim(), more: (last.more || '') + G.more(a.piece, id)});
          }
        } catch (e) {}
        return s;
      };
    }
    LTP.adapter = a;
    if (!LTP.on) {
      // with teacher tools on (lampertown.com/teach), a Present to a class button opens the presenter on the current lesson
      let on = false; try { on = localStorage.getItem('lt-teacher') === '1'; } catch (e) {}
      if (!on || !a.piece) return;
      const b = document.createElement('a');
      b.textContent = 'Present to a class'; b.target = '_blank'; b.rel = 'noopener'; b.title = 'Teach this to a class on a TV or projector, with your own notes';
      b.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:9000;display:inline-flex;align-items:center;gap:6px;background:linear-gradient(#f2c063,#c27a22);color:#24180a;border:1px solid #a9661a;border-radius:999px;padding:9px 16px;font:800 14px Nunito,system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.35)';
      const upd = () => { let l = ''; try { l = a.current ? a.current() : ''; } catch (e) {} b.href = `${a.root || '../'}present.html?p=${a.piece}${l ? '#' + encodeURIComponent(l) : ''}`; };
      b.addEventListener('pointerdown', upd); b.addEventListener('focus', upd); upd();
      document.body.appendChild(b);
      return;
    }
    const st = typeof a.stage === 'string' ? document.querySelector(a.stage) : a.stage;
    const css = document.createElement('style');
    css.textContent = `
html.ltp,html.ltp body{background:#000!important;overflow:hidden!important;height:100%!important}
html.ltp body{visibility:hidden}
html.ltp .ltp-stage{visibility:visible;position:fixed!important;inset:0!important;margin:auto!important;z-index:2147483000!important;
  max-width:none!important;max-height:none!important;border-radius:0!important;border:0!important;box-shadow:none!important;transform:none!important}
html.ltp .ltp-stage.ltp-ar{width:min(100vw,calc(100vh * (${a.aspect || '16/9'})))!important;height:auto!important;aspect-ratio:${a.aspect || '16/9'}!important}
html.ltp .ltp-stage.ltp-fill{width:100vw!important;height:100vh!important}
html.ltp .ltp-hide{display:none!important}`;
    document.head.appendChild(css);
    document.documentElement.classList.add('ltp');
    st.classList.add('ltp-stage', a.aspect ? 'ltp-ar' : 'ltp-fill');
    (a.hide || []).forEach(s => document.querySelectorAll(s).forEach(e => e.classList.add('ltp-hide')));
    // the presenter runs the story, so the page's own keys and speech stay quiet
    addEventListener('keydown', e => e.stopImmediatePropagation(), true);
    try { speechSynthesis.cancel(); } catch (e) {}
    const kick = () => dispatchEvent(new Event('resize'));
    requestAnimationFrame(kick); setTimeout(kick, 120); setTimeout(kick, 600);
  };
})();
