// Opening the kids' screen on the TV or projector (the second display), for every presenter page.
// LTKids.open(url, name) → the window (or null if pop-ups are blocked).
// The window is opened right away, inside the click (waiting first, for example for the browser's
// "manage windows on all your displays" question, lets the click expire and the window then opens on the laptop).
// Then, in Chrome and Edge, it is moved and sized to fill the other display. Other browsers can't move windows
// between displays, so the teacher gets a short note to drag it over.
(() => {
  function note(html, ms = 12000) {
    let n = document.getElementById('ltkids-note');
    if (!n) {
      n = document.createElement('div'); n.id = 'ltkids-note'; n.setAttribute('role', 'status');
      n.style.cssText = 'position:fixed;right:16px;top:64px;z-index:2147483640;max-width:380px;background:#fbf4e4;color:#2e1f0e;border:2px solid #e0b860;border-radius:12px;padding:12px 38px 12px 14px;font:15px/1.45 Nunito,system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.45)';
      document.body.appendChild(n);
    }
    n.innerHTML = html + '<button type="button" aria-label="Close" style="all:unset;position:absolute;right:10px;top:6px;font-size:22px;cursor:pointer;color:#6f5a3a">×</button>';
    n.querySelector('button').onclick = () => n.remove();
    clearTimeout(n._t); n._t = setTimeout(() => n.remove(), ms);
  }
  const DRAG = '<b>Drag the kids’ screen onto the TV.</b> It opened on this screen. Drag that window onto the TV or projector, then click it once to fill the screen.';
  async function place(w) {
    if (!('getScreenDetails' in window)) { note(DRAG + '<br><small>Tip: in Chrome or Edge, Lampertown can put it on the TV for you.</small>'); return; }
    let sd;
    try { sd = await window.getScreenDetails(); }
    catch (e) {
      note('<b>Lampertown wasn’t allowed to use your other display.</b> Drag the kids’ screen onto the TV for now. To let Lampertown place it for you, click the icon at the left of the address bar, turn on <b>Window management</b>, and press Open kids’ screen again.', 20000);
      return;
    }
    const others = sd.screens.filter(s => s !== sd.currentScreen);
    if (!others.length) { note('<b>Only one display found.</b> Connect the TV or projector and set it to <b>extend</b> your desktop (not mirror), then press Open kids’ screen again. Or drag the kids’ screen over by hand.', 16000); return; }
    const t = others.sort((a, b) => b.width * b.height - a.width * a.height)[0];
    try { w.moveTo(t.availLeft, t.availTop); w.resizeTo(t.availWidth, t.availHeight); } catch (e) {}
    // check it landed; some systems ignore the move
    setTimeout(() => {
      let x = null; try { x = w.screenX; } catch (e) {}
      if (x !== null && (x < t.left - 20 || x > t.left + t.width)) note(DRAG);
      else note('<b>The kids’ screen is on your TV.</b> Click it once there to fill the whole screen.', 8000);
    }, 700);
  }
  window.LTKids = {
    open(url, name) {
      const w = window.open(url, name, 'popup,width=1280,height=720');
      if (!w) { alert('Your browser blocked the new window. Allow pop-ups for this site, then try again.'); return null; }
      place(w);
      return w;
    }
  };
})();
