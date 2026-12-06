/* Quiet holiday background for The Christmas Story only (not the Study).
   Night sky with faint stars, a soft star glow, evergreen and holly in the
   corners, and a light snowfall the reader can switch off. Nothing here sits
   on top of the pictures or the text. */
(function () {
  const root = document.getElementById('festive');
  if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* Stars: fixed field, a few gently twinkle */
  let s = '';
  for (let i = 0; i < 140; i++) {
    const x = rnd(0, 100).toFixed(2), y = (Math.pow(Math.random(), 1.6) * 100).toFixed(2), r = rnd(.35, 1.15).toFixed(2);
    const tw = Math.random() < .18 ? ` class="tw" style="animation-delay:${rnd(0, 6).toFixed(1)}s"` : '';
    s += `<circle cx="${x}%" cy="${y}%" r="${r}" fill="#f3e7c8" opacity="${rnd(.25, .8).toFixed(2)}"${tw}/>`;
  }
  root.insertAdjacentHTML('beforeend', `<svg class="fx-stars" xmlns="${NS}" width="100%" height="100%">${s}</svg>`);

  /* The star: eight soft rays and a glow, high in the sky */
  root.insertAdjacentHTML('beforeend', `<div class="fx-star"><svg viewBox="-100 -100 200 200" xmlns="${NS}">
    <defs><radialGradient id="fxg"><stop offset="0" stop-color="#fff6dc" stop-opacity=".95"/><stop offset=".18" stop-color="#f3d58f" stop-opacity=".45"/><stop offset="1" stop-color="#e8c37c" stop-opacity="0"/></radialGradient></defs>
    <circle r="100" fill="url(#fxg)"/>
    <path d="M0-92L5-5 0 0-5-5ZM0 92L5 5 0 0-5 5ZM-70 0L-5-4 0 0-5 4ZM70 0L5-4 0 0 5 4Z" fill="#fff4d6" opacity=".9"/>
    <path d="M-34-34L-2-6 0 0-6-2ZM34 34L2 6 0 0 6 2ZM34-34L6-2 0 0 2-6ZM-34 34L-6 2 0 0-2 6Z" fill="#fff4d6" opacity=".6"/>
    <circle r="4" fill="#fffaf0"/></svg></div>`);

  /* Evergreen and holly in the corners (Chip's art; right side is mirrored) */
  [['tl', 'bough_top'], ['tr', 'bough_top'], ['bl', 'bough_bottom'], ['br', 'bough_bottom']].forEach(([c, f]) =>
    root.insertAdjacentHTML('beforeend', `<div class="fx-bough ${c}"><img src="${f}.webp" alt="" decoding="async"></div>`));

  /* Light snow on a canvas, with an on/off switch that is remembered */
  const cv = document.createElement('canvas'); cv.className = 'fx-snow'; root.appendChild(cv);
  const ctx = cv.getContext('2d');
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = !still; try { const v = localStorage.getItem('lt-snow'); if (v) on = v === '1'; } catch (e) {}
  let W = 0, H = 0, flakes = [], raf = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const want = Math.round(Math.min(90, W * H / 16000)); while (flakes.length < want) flakes.push(mk(true)); flakes.length = want; };
  const mk = top => ({x: rnd(0, W), y: top ? rnd(-H, H) : -6, r: rnd(.8, 2.4), v: rnd(.25, .7), s: rnd(0, 6.3), o: rnd(.25, .65)});
  let last = 0;
  const tick = t => {
    raf = requestAnimationFrame(tick);
    if (t - last < 30) return; last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v; f.s += .01; f.x += Math.sin(f.s) * .3;
      if (f.y > H + 6) Object.assign(f, mk(false));
      ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = '#f6f1e4'; ctx.fill();
    }
  };
  const run = () => { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); if (on && !document.hidden) raf = requestAnimationFrame(tick); };
  size(); addEventListener('resize', size); document.addEventListener('visibilitychange', run);
  const btn = document.getElementById('snowBtn');
  const label = () => { if (btn) { btn.textContent = on ? '❄ Snow: on' : '❄ Snow: off'; btn.setAttribute('aria-pressed', on); } };
  if (btn) btn.addEventListener('click', () => { on = !on; try { localStorage.setItem('lt-snow', on ? '1' : '0'); } catch (e) {} label(); run(); });
  label(); run();
})();
