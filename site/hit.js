/* Lampertown visit counting, for the admin portal (lampertown.com/admin). No cookies, nothing sent to anyone else.
   Each page, or each view on a page that changes with #hash (the village home), is one row in worker.js's "hits" table,
   with the time spent looking at it. The browser keeps a random visitor code (localStorage "lt-vid") and a code for this
   visit (sessionStorage "lt-sid"). If someone is signed in, their visits are linked to their account.
   Skipped: browsers asking not to be tracked (Do Not Track / Global Privacy Control), the presenter's kids' screen and other
   framed copies, the admin portal itself, and anything not on lampertown.com. */
(function () {
  if (!/(^|\.)lampertown\.com$/.test(location.hostname)) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  try { if (window.top !== window) return; } catch (e) { return; }
  if (/[?&]present\b/.test(location.search) || /^\/admin/.test(location.pathname)) return;

  function code() { var a = new Uint8Array(12); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return (b % 36).toString(36); }).join(''); }
  function keep(store, k) { try { var v = store.getItem(k); if (!v) { v = code(); store.setItem(k, v); } return v; } catch (e) { return code(); } }
  var vid = keep(localStorage, 'lt-vid'), sid = keep(sessionStorage, 'lt-sid');
  var touch = navigator.maxTouchPoints > 1;

  function page() {
    var p = location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    var h = location.hash.replace(/^#/, '').split(/[/?&]/)[0];
    if (h && h !== 'home') p += '#' + h.slice(0, 40);
    return p;
  }

  var cur = null; // {id, key, shown (ms visible so far), since (when it last became visible)}
  function end() {
    if (!cur) return;
    var c = cur; cur = null;
    var send = function (id) { if (!id) return;
      var body = JSON.stringify({ v: vid, id: id, d: Math.round((c.shown + (c.since ? Date.now() - c.since : 0)) / 1000) });
      if (!(navigator.sendBeacon && navigator.sendBeacon('/api/hit/end', body))) fetch('/api/hit/end', { method: 'POST', body: body, keepalive: true }).catch(function () {}); };
    if (c.id) send(c.id); else c.wait = send;
  }
  function start() {
    var key = page();
    if (cur && cur.key === key) return;
    end();
    var c = cur = { key: key, shown: 0, since: document.visibilityState === 'visible' ? Date.now() : 0 };
    var ref = document.referrer;
    fetch('/api/hit', { method: 'POST', body: JSON.stringify({ v: vid, s: sid, p: key, r: ref, t: touch }), keepalive: true })
      .then(function (r) { return r.status === 200 ? r.json() : null; })
      .then(function (j) { c.id = j && j.id; if (c.wait) c.wait(c.id); })
      .catch(function () {});
  }

  // only visible time counts; leaving the tab sends the time so far, coming back carries on
  document.addEventListener('visibilitychange', function () {
    if (!cur) return;
    if (document.visibilityState === 'hidden') {
      if (cur.since) { cur.shown += Date.now() - cur.since; cur.since = 0; }
      var c = cur; if (c.id) {
        var body = JSON.stringify({ v: vid, id: c.id, d: Math.round(c.shown / 1000) });
        if (navigator.sendBeacon) navigator.sendBeacon('/api/hit/end', body);
      }
    } else if (!cur.since) cur.since = Date.now();
  });
  window.addEventListener('pagehide', end);
  var t = 0;
  window.addEventListener('hashchange', function () { clearTimeout(t); t = setTimeout(start, 700); });
  start();

  // signed in: link this browser's visits to the account (once per visit)
  function who() {
    var C = window.Clerk;
    if (!C || !C.user || !C.session) return;
    try { if (sessionStorage.getItem('lt-who') === C.user.id) return; } catch (e) {}
    C.session.getToken().then(function (tok) {
      return fetch('/api/hit/who', { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ v: vid }) });
    }).then(function (r) { if (r.ok) try { sessionStorage.setItem('lt-who', C.user.id); } catch (e) {} }).catch(function () {});
  }
  window.addEventListener('lampertown-clerk-ready', function () { who(); try { window.Clerk.addListener(who); } catch (e) {} });
  if (window.Clerk && window.Clerk.loaded) who();
  else if (window.LTAccount) window.LTAccount.ready.then(function (C) { if (C) { who(); C.addListener(who); } });
})();
