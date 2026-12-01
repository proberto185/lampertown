/* Lampertown · video steps
   A miracle can carry video for its steps, in one of two shapes:

   1) One clip per step (preferred):
        video: {clips: [{src: "a.mp4", end: 6.5}, {src: "b.mp4", end: 7}, {src: "c.mp4"}, ...]}
      Clips can also be sections of one file: {src: "all.mp4", start: 6.5, end: 13.5}.
      Each file is downloaded once, however many sections use it.
      clips[i] is the action for step i. Step 1's clip plays by itself when the miracle opens;
      each Next plays the next step's clip and it stops on its last frame (or at `end`, in seconds),
      so the teacher can talk while the action plays and the class gets a pause on every scene.
      Going back or jumping shows that step's final frame. The first clip loads first and the
      rest load behind it.

   2) One file with pause points (older):
        video: {src: "all.mp4", cues: [0, 5.08, 10.17, "end"]}

   Add `sound: true` to the video object when the clips carry sound worth hearing. The player
   then plays them with sound (falling back to muted if the browser blocks it) and shows a small
   sound button on the stage; the visitor's choice is remembered on this device ("lt-sound").
   Third argument: {sound: false} keeps a player silent (the teacher's views in presenter mode),
   {button: false} hides the button (the kids' screen, where the first tap unlocks sound).

   3) Photo steps (no video): photos: ["step1.jpg", "step2.jpg", ...] on the miracle, one
      full-frame 16:9 picture per step from its folder. The stage becomes 16:9 so nothing is
      cropped. Each one fades in and slowly zooms in while the teacher talks. If photos is set, video is ignored.

   The still pictures stay underneath, so if a video can't load, nothing changes.
   The host doesn't answer range requests, and without them a browser can't jump to a moment
   in a video, so each file is fetched whole and played from a blob copy. */
window.VideoSteps = function (stage, m, opts) {
  if (m.photos && m.photos.length) return photoSteps(stage, m, m.photos);
  const V = m.video; if (!V) return null; opts = opts || {};
  if (V.clips && V.clips.length) return clipSteps(stage, m, V.clips, !!V.sound && opts.sound !== false, opts.button !== false);
  if (V.src) return cueSteps(stage, m, V);
  return null;
};

function vsVideo(stage) {
  const v = document.createElement('video');
  v.className = 'vstep'; v.muted = true; v.playsInline = true; v.preload = 'auto';
  v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
  stage.appendChild(v); return v;
}
function vsLoad(url) {
  return fetch(url).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b));
}

function vsPref() { try { return localStorage.getItem('lt-sound') !== 'off'; } catch (e) { return true; } }

function clipSteps(stage, m, clips, sound, withButton) {
  const urls = {}, blobs = [];
  const loadOnce = src => urls[src] || (urls[src] = vsLoad(/^https?:/.test(src) ? src : `miracles/${m.dir}/${src}`).then(u => { blobs.push(u); return u; }));
  let gone = false, cur = -1, playing = -1, want = {step: 0, play: true}, raf = 0;
  const C = clips.map(c => ({c, v: vsVideo(stage), url: null, ready: false, stopAt: null}));
  // sound: wantSound is the visitor's choice; blocked means the browser refused sound until a tap
  let wantSound = sound && vsPref(), blocked = false, btn = null;
  const paintBtn = () => { if (!btn) return; const on = wantSound && !blocked;
    btn.textContent = on ? '🔊 Sound on' : blocked ? '🔈 Tap for sound' : '🔇 Sound off';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false'); };
  if (sound && withButton) {
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'vsnd';
    btn.style.cssText = 'position:absolute;right:10px;bottom:10px;z-index:70;border:0;border-radius:999px;padding:6px 12px;background:rgba(0,0,0,.58);color:#fff;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;pointer-events:auto';
    btn.addEventListener('click', e => { e.stopPropagation();
      if (blocked) { blocked = false; wantSound = true; } else wantSound = !wantSound;
      try { localStorage.setItem('lt-sound', wantSound ? 'on' : 'off'); } catch (err) {}
      C.forEach(x => { x.v.muted = !wantSound; }); paintBtn(); });
    stage.appendChild(btn); paintBtn();
  }
  C.forEach(x => { x.v.muted = !(wantSound && !blocked); });
  // stop a section at its end; checked every frame, with timeupdate as a backup
  // (frame callbacks pause in background windows, timeupdate keeps firing)
  const stopIfDone = x => { if (x.stopAt !== null && (x.v.currentTime >= x.stopAt - 0.02 || x.v.ended)) { x.v.pause(); x.v.currentTime = x.stopAt; x.stopAt = null; return true; } return false; };
  C.forEach(x => x.v.addEventListener('timeupdate', () => stopIfDone(x)));
  const startOf = k => C[k].c.start || 0;
  const endOf = k => { const x = C[k]; return Math.min(x.c.end ?? Infinity, (x.v.duration || 0) - 0.04); };
  function stopAll() { cancelAnimationFrame(raf); playing = -1; C.forEach(x => { x.stopAt = null; if (!x.v.paused) x.v.pause(); }); }
  function show(k) { C.forEach((x, i) => x.v.classList.toggle('on', i === k)); cur = k; }
  function watch() {
    const x = C[playing]; if (!x || x.stopAt === null || stopIfDone(x)) return;
    raf = requestAnimationFrame(watch);
  }
  function apply() {
    const k = want.step, x = C[k]; if (!x) { stopAll(); show(-1); return; }
    if (!x.ready) { stopAll(); show(-1); return; }   // stills show until this clip has loaded
    stopAll();
    if (want.play) {
      want.play = false; playing = k; x.v.currentTime = startOf(k); x.stopAt = endOf(k);
      x.v.muted = !(wantSound && !blocked);
      const fail = () => { x.stopAt = null; x.v.currentTime = endOf(k); };
      const p = x.v.play();
      if (p && p.catch) p.catch(() => {
        if (x.v.muted) return fail();
        // the browser refused sound without a tap: play muted and offer the tap
        blocked = true; C.forEach(y => { y.v.muted = true; }); paintBtn();
        // any later tap or key press on the page unlocks sound
        const unblock = () => { if (!blocked || gone) return; blocked = false; C.forEach(y => { y.v.muted = !wantSound; }); paintBtn(); };
        document.addEventListener('pointerdown', unblock, {once: true, capture: true});
        document.addEventListener('keydown', unblock, {once: true, capture: true});
        const q = x.v.play(); if (q && q.catch) q.catch(fail);
      });
      const onPlaying = () => show(k); x.v.addEventListener('playing', onPlaying, {once: true});
      if (cur !== k && x.v.readyState >= 2) show(k);
      raf = requestAnimationFrame(watch);
    } else { x.v.currentTime = endOf(k); show(k); }
  }
  // load the first clip first, then the rest in order
  (async () => {
    for (let k = 0; k < C.length && !gone; k++) {
      const x = C[k];
      try {
        x.url = await loadOnce(x.c.src); if (gone) break;
        x.v.src = x.url;
        await new Promise((ok, no) => { x.v.addEventListener('loadeddata', ok, {once: true}); x.v.addEventListener('error', no, {once: true}); });
        x.ready = true; if (want.step === k) apply();
      } catch (e) { x.v.remove(); }
    }
  })();
  return {
    go(step, from) {
      const play = from === null || from === undefined ? step === 0 : step === from + 1;
      want = {step, play}; apply();
    },
    remove() { gone = true; stopAll(); if (btn) btn.remove(); C.forEach(x => { x.v.removeAttribute('src'); x.v.remove(); }); blobs.forEach(u => URL.revokeObjectURL(u)); }
  };
}

function cueSteps(stage, m, V) {
  const v = vsVideo(stage);
  const url = `miracles/${m.dir}/${V.src}`; let blobUrl = null, gone = false;
  vsLoad(url).then(u => { if (gone) return; blobUrl = u; v.src = u; }).catch(() => { if (!gone) v.src = url; });
  let ready = false, stopAt = null, want = 0, raf = 0;
  const cue = i => { const c = V.cues[i]; return c === 'end' ? Math.max(0, (v.duration || 0) - 0.04) : c; };
  function seek(i) { v.pause(); stopAt = null; cancelAnimationFrame(raf); v.currentTime = cue(i); }
  function watch() {
    if (stopAt === null) return;
    if (v.currentTime >= stopAt - 0.02 || v.ended) { v.pause(); v.currentTime = stopAt; stopAt = null; return; }
    raf = requestAnimationFrame(watch);
  }
  v.addEventListener('loadeddata', () => { ready = true; v.classList.add('on'); seek(want); }, {once: true});
  v.addEventListener('error', () => v.remove());
  return {
    go(step, from) {
      want = step; if (!ready) return;
      if (from !== null && from !== undefined && step === from + 1) {
        cancelAnimationFrame(raf); v.currentTime = cue(from); stopAt = cue(step);
        const p = v.play(); if (p && p.catch) p.catch(() => seek(step));
        raf = requestAnimationFrame(watch);
      } else seek(step);
    },
    remove() { gone = true; cancelAnimationFrame(raf); v.pause(); v.removeAttribute('src'); v.remove(); if (blobUrl) URL.revokeObjectURL(blobUrl); }
  };
}

function photoSteps(stage, m, photos) {
  if (!document.getElementById('ps-style')) {
    const st = document.createElement('style'); st.id = 'ps-style';
    st.textContent = '.stage img.pstep{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:60;opacity:0;transform:scale(1);transition:opacity 1.1s ease;pointer-events:none}'
      + '.stage img.pstep.on{opacity:1;animation:pszoom 16s ease-out forwards}'
      + '@keyframes pszoom{from{transform:scale(1)}to{transform:scale(1.08)}}'
      + '.stage.photo{aspect-ratio:16/9}'
      + '.scr .stage.photo{width:min(100vw,calc((100vh - var(--cap,0px)) * 16 / 9))}'
      + '@media (prefers-reduced-motion:reduce){.stage img.pstep.on{animation:none}}';
    document.head.appendChild(st);
  }
  // photo miracles use a taller 16:9 stage so the whole picture shows, nothing cropped
  stage.classList.add('photo');
  let want = 0;
  const P = photos.map(src => {
    const im = document.createElement('img'); im.className = 'pstep'; im.alt = ''; im.setAttribute('aria-hidden', 'true');
    im.decoding = 'async'; im.ok = false;
    im.onload = () => { im.ok = true; if (P.indexOf(im) === want) show(want); };
    im.onerror = () => im.remove();
    im.src = /^https?:/.test(src) ? src : `miracles/${m.dir}/${src}`;
    stage.appendChild(im); return im;
  });
  function show(k) {
    P.forEach((im, i) => {
      if (i === k && im.ok) { im.classList.remove('on'); void im.offsetWidth; im.classList.add('on'); }
      else im.classList.remove('on');
    });
  }
  return { go(step) { want = step; show(step); }, remove() { stage.classList.remove('photo'); P.forEach(im => im.remove()); } };
}
