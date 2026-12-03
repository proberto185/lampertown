// Opening the kids' screen on the TV or projector (the second display), for every presenter page.
//   LTKids.open(url, name) → the window (or null if pop-ups are blocked)
//   LTKids.closeAll()      → closes the kids' screen, even one opened before this page was reloaded
// Chrome and Edge can put a window on another display once the site is allowed "Window management".
// The reliable way is to open it there directly (window.open with the TV's position), which needs the display
// list ready BEFORE the click. So once permission is granted, the list is fetched when the page loads.
// The very first time, the window opens here, the browser asks for permission, and then it is moved to the TV.
// Other browsers can't move windows between displays, so the teacher gets a short note to drag it over.
(() => {
  const ch = 'BroadcastChannel' in window ? new BroadcastChannel('lampertown-kids') : null;
  // the kids' screen itself listens for "close", and for the teacher's own media to show over the story (sent by
  // present-notes.js; only the outer TV window shows it):
  //   {type: 'pic', src: data URL | null}            a picture, or null to take any picture or video down
  //   {type: 'vid', v: {src: 'yt'|'vimeo', vid, hash, start}}   play a YouTube or Vimeo video full screen, with sound
  //   {type: 'vid-cmd', cmd: 'play'|'pause'|'seek', t}         the teacher's controls
  // It answers 'pic-shown' (so the teacher knows the TV has it) and, for videos, 'vid-status' {state, t, d, err}.
  if (new URLSearchParams(location.search).has('screen')) {
    const top = window.top === window;
    let box = null, blackT = null, frame = null, V = null, heard = false, listenT = null, last = 0;
    const VS = {state: 'loading', t: 0, d: 0, err: ''};
    function clear() {
      if (!box) return; box.style.opacity = '0'; const b = box; box = null; frame = null; V = null; clearInterval(blackT); clearInterval(listenT); setTimeout(() => b.remove(), 300);
    }
    function overlay(html) {
      if (box) { box.innerHTML = html; frame = null; clearInterval(listenT); return; }
      box = document.createElement('div');
      box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s';
      box.innerHTML = html; document.body.appendChild(box); requestAnimationFrame(() => { if (box) box.style.opacity = '1'; });
      // blackout (B) still darkens the screen while a picture or video is up
      blackT = setInterval(() => { if (box && box.firstChild) box.firstChild.style.visibility = document.querySelector('.black.on') ? 'hidden' : ''; }, 250);
    }
    function showPic(src) {
      if (!src) { clear(); return; }
      overlay('<img alt="" style="max-width:100%;max-height:100%;object-fit:contain;display:block">'); box.firstChild.src = src;
    }
    // ——— videos: YouTube and Vimeo players, driven by postMessage (no outside script needed) ———
    const say = () => { const n = Date.now(); if (ch && n - last > 250) { last = n; ch.postMessage({type: 'vid-status', state: VS.state, t: VS.t, d: VS.d, err: VS.err}); } };
    const tell = m => { if (frame && frame.contentWindow) frame.contentWindow.postMessage(typeof m === 'string' ? m : JSON.stringify(m), '*'); };
    const yt = (func, args) => tell({event: 'command', func, args: args || []});
    const vm = (method, value) => tell(value === undefined ? {method} : {method, value});
    function showVid(v) {
      V = v; heard = false; Object.assign(VS, {state: 'loading', t: v.start || 0, d: 0, err: ''});
      const st = Math.max(0, Math.floor(v.start || 0));
      const src = v.src === 'yt'
        ? `https://www.youtube-nocookie.com/embed/${v.vid}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&start=${st}&origin=${encodeURIComponent(location.origin)}`
        : `https://player.vimeo.com/video/${v.vid}?autoplay=1&api=1${v.hash ? '&h=' + v.hash : ''}#t=${st}s`;
      overlay(`<iframe title="Video" src="${src}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" style="border:0;width:100%;height:100%;display:block"></iframe>`);
      frame = box.firstChild;
      // ask the player to send us its state until it answers
      const hello = () => { if (heard) { clearInterval(listenT); return; }
        if (V && V.src === 'yt') tell({event: 'listening', id: 1, channel: 'widget'});
        else ['timeupdate', 'play', 'pause', 'ended', 'error'].forEach(e => vm('addEventListener', e)); };
      frame.addEventListener('load', hello); clearInterval(listenT); listenT = setInterval(hello, 600);
      say();
      // autoplay with sound can be refused; then the teacher sees "press play"
      setTimeout(() => { if (V === v && VS.state === 'loading') { VS.state = 'ready'; last = 0; say(); } }, 4000);
    }
    addEventListener('message', e => {
      if (!frame || e.source !== frame.contentWindow) return;
      let d = e.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } } if (!d) return;
      heard = true;
      if (V && V.src === 'yt') {
        if (d.event === 'onError') { VS.state = 'error'; VS.err = [101, 150].includes(+d.info) ? 'embed' : 'missing'; last = 0; return say(); }
        // play / pause / end arrive as onStateChange with a number (not inside infoDelivery)
        if (d.event === 'onStateChange') { VS.state = {0: 'ended', 1: 'playing', 2: 'paused', 3: 'buffering'}[+d.info] || VS.state; last = 0; return say(); }
        const i = d.info; if (!i || typeof i !== 'object') return;
        if (typeof i.currentTime === 'number') VS.t = i.currentTime;
        if (typeof i.duration === 'number' && i.duration) VS.d = i.duration;
        if (typeof i.playerState === 'number') VS.state = {0: 'ended', 1: 'playing', 2: 'paused', 3: 'buffering'}[i.playerState] || (VS.state === 'loading' ? 'loading' : 'ready');
        say();
      } else if (V) {
        if (d.event === 'timeupdate' && d.data) { VS.t = d.data.seconds || 0; VS.d = d.data.duration || VS.d; if (VS.state !== 'paused') VS.state = 'playing'; }
        else if (d.event === 'play') { VS.state = 'playing'; last = 0; } else if (d.event === 'pause') { VS.state = 'paused'; last = 0; }
        else if (d.event === 'ended' || d.event === 'finish') { VS.state = 'ended'; last = 0; }
        else if (d.event === 'error') { VS.state = 'error'; VS.err = 'embed'; last = 0; }
        else if (d.event === 'ready') { ['timeupdate', 'play', 'pause', 'ended', 'error'].forEach(e => vm('addEventListener', e)); }
        say();
      }
    });
    function cmd(c, t) {
      if (!V) return;
      if (V.src === 'yt') { if (c === 'play') yt('playVideo'); else if (c === 'pause') yt('pauseVideo'); else if (c === 'seek') { yt('seekTo', [Math.max(0, t), true]); VS.t = t; } }
      else { if (c === 'play') vm('play'); else if (c === 'pause') vm('pause'); else if (c === 'seek') { vm('setCurrentTime', Math.max(0, t)); VS.t = t; } }
      if (c === 'play') VS.state = 'playing'; else if (c === 'pause') VS.state = 'paused'; // the player confirms a moment later
      last = 0; say();
    }
    const ack = on => { if (ch) ch.postMessage({type: 'pic-shown', on}); }; // tells the teacher's window the TV has it
    if (ch) ch.onmessage = ({data}) => {
      if (data === 'close') window.close();
      else if (!top || !data) return;
      else if (data.type === 'pic') { showPic(data.src); ack(!!data.src); }
      else if (data.type === 'vid' && data.v) { showVid(data.v); ack(true); }
      else if (data.type === 'vid-cmd') cmd(data.cmd, data.t);
    };
    if (ch && top) ch.postMessage({type: 'pic-hello'}); // a teacher with a picture or video up sends it again
    return;
  }
  let SD = null;
  const ready = () => window.getScreenDetails().then(sd => { SD = sd; return sd; });
  if ('getScreenDetails' in window && navigator.permissions) {
    navigator.permissions.query({name: 'window-management'}).then(p => { if (p.state === 'granted') ready().catch(() => {}); }).catch(() => {});
  }
  const tv = sd => {
    const others = sd.screens.filter(s => s !== sd.currentScreen && !(s.left === sd.currentScreen.left && s.top === sd.currentScreen.top));
    return others.sort((a, b) => b.width * b.height - a.width * a.height)[0] || null;
  };
  function note(html, ms = 14000) {
    let n = document.getElementById('ltkids-note');
    if (!n) {
      n = document.createElement('div'); n.id = 'ltkids-note'; n.setAttribute('role', 'status');
      n.style.cssText = 'position:fixed;right:16px;top:64px;z-index:2147483640;max-width:400px;background:#fbf4e4;color:#2e1f0e;border:2px solid #e0b860;border-radius:12px;padding:12px 38px 12px 14px;font:15px/1.45 Nunito,system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.45)';
      document.body.appendChild(n);
    }
    n.innerHTML = html + '<button type="button" aria-label="Close" style="all:unset;position:absolute;right:10px;top:6px;font-size:22px;cursor:pointer;color:#6f5a3a">×</button>';
    n.querySelector('button').onclick = () => n.remove();
    clearTimeout(n._t); n._t = setTimeout(() => n.remove(), ms);
  }
  const DRAG = '<b>Drag the kids’ screen onto the TV.</b> It opened on this screen. Drag that window onto the TV or projector, then click it once to fill the screen.';
  // the usable area of a display. Chrome on a Mac can report the wrong "avail" area for an external display
  // (the laptop's), so when it doesn't sit inside that display, use the display's full bounds instead.
  const area = t => {
    const ok = t.availLeft >= t.left && t.availTop >= t.top && t.availLeft + t.availWidth <= t.left + t.width && t.availTop + t.availHeight <= t.top + t.height;
    return ok ? {x: t.availLeft, y: t.availTop, w: t.availWidth, h: t.availHeight} : {x: t.left, y: t.top, w: t.width, h: t.height};
  };
  const onIt = (w, t) => { let x = null, y = null; try { x = w.screenX; y = w.screenY; } catch (e) {} return x === null || (x >= t.left - 40 && x < t.left + t.width && y >= t.top - 40 && y < t.top + t.height); };
  const feats = t => { const a = area(t); return `popup,left=${a.x},top=${a.y},width=${a.w},height=${a.h}`; };
  function landed(w, t) {
    setTimeout(() => {
      if (!onIt(w, t)) note(DRAG + '<br><small>If your displays are set to separate Spaces (Mac), try again once the TV shows a desktop.</small>');
      else note('<b>The kids’ screen is on your TV.</b> Click it once there to fill the whole screen.', 8000);
    }, 900);
  }
  async function later(w) { // first time: ask, then move the window that is already open
    if (!('getScreenDetails' in window)) { note(DRAG + '<br><small>Chrome and Edge can put it on the TV for you.</small>'); return; }
    let sd; try { sd = await ready(); }
    catch (e) { note('<b>Lampertown wasn’t allowed to use your other display.</b> Drag the kids’ screen onto the TV for now. To let Lampertown place it for you, click the icon at the left of the address bar, turn on <b>Window management</b>, reload this page and press Open presenter view again.', 22000); return; }
    const t = tv(sd);
    if (!t) { note('<b>Only one display found.</b> Connect the TV or projector and set it to <b>extend</b> your desktop (not mirror), then press Open presenter view again. Or drag the kids’ screen over by hand.', 18000); return; }
    try { const a = area(t); w.moveTo(a.x, a.y); w.resizeTo(a.w, a.h); } catch (e) {}
    setTimeout(() => {
      if (onIt(w, t)) { note('<b>The kids’ screen is on your TV.</b> Click it once there to fill the whole screen.', 8000); return; }
      note('<b>Almost there.</b> Lampertown can now use your TV. Press <b>Open presenter view</b> once more and it will open there.', 16000);
      try { w.close(); } catch (e) {}
    }, 900);
  }
  // called by the toolbar's "Open presenter view" (a click, before the setup box): Chrome can only ask for
  // "Window management" during a click, and not once the kids' window has opened over this one
  let asked = false;
  function prepare() {
    if (SD || !('getScreenDetails' in window)) return;
    asked = true;
    ready().then(sd => { if (!tv(sd)) note('<b>Only one display found.</b> Connect the TV or projector and set it to <b>extend</b> your desktop (not mirror), then try again.', 18000); })
      .catch(() => note('<b>Lampertown wasn’t allowed to use your other display.</b> To let it put the kids’ screen on your TV, click the icon at the left of the address bar, turn on <b>Window management</b>, and reload this page. Or drag the kids’ screen over by hand.', 22000));
  }
  window.LTKids = {
    prepare,
    open(url, name) {
      // not asked yet: ask now (this click), and open on the next press, straight onto the TV
      if (!SD && !asked && 'getScreenDetails' in window) {
        prepare();
        note('<b>One moment:</b> Chrome is asking to use your other displays. Choose <b>Allow</b>, then press <b>Open presenter view</b> again and it will open on your TV.', 20000);
        return null;
      }
      const t = SD && tv(SD);
      let w;
      // a fresh window each time, so the browser places it where we ask (an old kids' screen is closed first)
      if (ch) ch.postMessage('close');
      const nm = name + '-' + Date.now().toString(36);
      w = t ? window.open(url, nm, feats(t)) : window.open(url, nm, 'popup,width=1280,height=720');
      if (!w) { alert('Your browser blocked the new window. Allow pop-ups for this site, then try again.'); return null; }
      if (t) landed(w, t); else later(w);
      return w;
    },
    closeAll(w) { if (ch) ch.postMessage('close'); try { if (w && !w.closed) w.close(); } catch (e) {} }
  };
})();
