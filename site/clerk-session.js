/* Lampertown sign-in for pages without the top bar (the presenters).
   window.LTAccount.ready  → Promise of Clerk once loaded (or null if accounts are unavailable)
   LTAccount.user()        → the signed-in user, or null
   LTAccount.token()       → Promise of a fresh session token for /api calls, or null when signed out
   LTAccount.signIn()      → opens Clerk's sign-in window
   LTAccount.onChange(fn)  → fn() whenever someone signs in or out
   If account.js already loaded Clerk on this page, that copy is reused. */
(function () {
  if (window.LTAccount) return;
  var CLERK_KEY = 'pk_live_Y2xlcmsubGFtcGVydG93bi5jb20k';
  var host; try { host = atob(CLERK_KEY.split('_').slice(2).join('_')).replace(/\$$/, ''); } catch (e) {}
  var appearance = { variables: { colorPrimary: '#8a5a1e', colorText: '#2e1f0e', colorBackground: '#fbf4e4', fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '17px', borderRadius: '10px' } };
  // Clerk's production keys only work on lampertown.com itself
  var live = /(^|\.)lampertown\.com$/.test(location.hostname);
  function add(src, attrs) {
    return new Promise(function (ok, bad) {
      var s = document.createElement('script'); s.src = src; s.async = true; s.crossOrigin = 'anonymous';
      for (var k in attrs) s.setAttribute(k, attrs[k]);
      s.onload = ok; s.onerror = bad; document.head.appendChild(s);
    });
  }
  var ready = !host || !live ? Promise.resolve(null) : new Promise(function (resolve) {
    if (window.Clerk && window.Clerk.loaded) return resolve(window.Clerk);
    if (document.querySelector('script[src*="account.js"]')) { // account.js is loading Clerk already
      window.addEventListener('lampertown-clerk-ready', function () { resolve(window.Clerk); }, { once: true });
      setTimeout(function () { resolve(window.Clerk && window.Clerk.loaded ? window.Clerk : null); }, 15000);
      return;
    }
    Promise.all([
      add('https://' + host + '/npm/@clerk/ui@1/dist/ui.browser.js', {}),
      add('https://' + host + '/npm/@clerk/clerk-js@6/dist/clerk.browser.js', { 'data-clerk-publishable-key': CLERK_KEY })
    ]).then(function () { return window.Clerk.load({ ui: { ClerkUI: window.__internal_ClerkUICtor }, appearance: appearance }); })
      .then(function () { resolve(window.Clerk); }, function (e) { console.warn('[Lampertown] accounts unavailable', e); resolve(null); });
  });
  window.LTAccount = {
    ready: ready,
    available: function () { return !!(window.Clerk && window.Clerk.loaded); },
    user: function () { return window.Clerk && window.Clerk.user || null; },
    token: function () { return ready.then(function (C) { return C && C.session ? C.session.getToken() : null; }).catch(function () { return null; }); },
    signIn: function () { ready.then(function (C) { if (C) C.openSignIn({ appearance: appearance }); }); },
    onChange: function (fn) { ready.then(function (C) { if (!C) return; var last = C.user ? C.user.id : null;
      C.addListener(function () { var now = C.user ? C.user.id : null; if (now !== last) { last = now; fn(); } }); }); }
  };
})();
