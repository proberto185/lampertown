/* Lampertown · video steps
   A miracle can carry one video that moves through all of its steps:
     video: {src: "peace_be_still.mp4", cues: [0, 5.08, 10.17, "end"]}
   cues[i] is the moment in the video that matches step i's picture.
   Going forward one step plays from cues[i-1] to cues[i] and stops there, so the teacher
   gets a pause on every scene. Going back or jumping simply shows that step's frame.
   The still pictures stay underneath, so if the video can't load, nothing changes. */
window.VideoSteps = function (stage, m) {
  if (!m.video || !m.video.src) return null;
  const v = document.createElement('video');
  v.className = 'vstep'; v.muted = true; v.playsInline = true; v.preload = 'auto';
  v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
  // Load the whole file first: the host doesn't answer range requests, and without them
  // a browser can't jump to a moment in the video. A blob copy can always be seeked.
  const url = `miracles/${m.dir}/${m.video.src}`; let blobUrl = null, gone = false;
  fetch(url).then(r => { if (!r.ok) throw 0; return r.blob(); })
    .then(b => { if (gone) return; blobUrl = URL.createObjectURL(b); v.src = blobUrl; })
    .catch(() => { if (!gone) v.src = url; });
  stage.appendChild(v);
  let ready = false, stopAt = null, want = 0, raf = 0;
  const cue = i => { const c = m.video.cues[i]; return c === 'end' ? Math.max(0, (v.duration || 0) - 0.04) : c; };
  function seek(i) { v.pause(); stopAt = null; cancelAnimationFrame(raf); v.currentTime = cue(i); }
  function watch() {
    if (stopAt === null) return;
    if (v.currentTime >= stopAt - 0.02 || v.ended) { v.pause(); v.currentTime = stopAt; stopAt = null; return; }
    raf = requestAnimationFrame(watch);
  }
  v.addEventListener('loadeddata', () => { ready = true; v.classList.add('on'); seek(want); }, {once: true});
  v.addEventListener('error', () => v.remove());
  return {
    // step: the step to show; from: the step we were on (or null)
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
};
