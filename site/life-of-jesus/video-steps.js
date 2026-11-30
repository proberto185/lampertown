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

   The still pictures stay underneath, so if a video can't load, nothing changes.
   The host doesn't answer range requests, and without them a browser can't jump to a moment
   in a video, so each file is fetched whole and played from a blob copy. */
window.VideoSteps = function (stage, m) {
  const V = m.video; if (!V) return null;
  if (V.clips && V.clips.length) return clipSteps(stage, m, V.clips);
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

function clipSteps(stage, m, clips) {
  const urls = {}, blobs = [];
  const loadOnce = src => urls[src] || (urls[src] = vsLoad(/^https?:/.test(src) ? src : `miracles/${m.dir}/${src}`).then(u => { blobs.push(u); return u; }));
  let gone = false, cur = -1, playing = -1, want = {step: 0, play: true}, raf = 0;
  const C = clips.map(c => ({c, v: vsVideo(stage), url: null, ready: false, stopAt: null}));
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
      const p = x.v.play(); if (p && p.catch) p.catch(() => { x.stopAt = null; x.v.currentTime = endOf(k); });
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
    remove() { gone = true; stopAll(); C.forEach(x => { x.v.removeAttribute('src'); x.v.remove(); }); blobs.forEach(u => URL.revokeObjectURL(u)); }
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
