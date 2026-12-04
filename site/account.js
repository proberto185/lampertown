/* Lampertown accounts (Clerk).
   Free accounts for everyone: sign in, choose whether to get update emails,
   and later unlock premium on the same account.

   To turn accounts on, paste the Clerk "Publishable key" below
   (Clerk Dashboard > Configure > API keys). Until it is set, nothing shows. */
(function () {
  var CLERK_KEY = 'pk_live_Y2xlcmsubGFtcGVydG93bi5jb20k';

  if (!CLERK_KEY) return;
  var nav = document.querySelector('.ltnav');
  if (!nav) return;

  // The key carries the Clerk host: pk_live_<base64("host$")>.
  var host;
  try { host = atob(CLERK_KEY.split('_').slice(2).join('_')).replace(/\$$/, ''); } catch (e) { return; }

  var css = document.createElement('style');
  css.textContent =
    '.ltnav .ltacct{display:inline-flex;align-items:center;gap:6px}' +
    '.ltnav .ltacct svg{width:1.05em;height:1.05em;flex:none}' +
    '.ltnav .ltacct[hidden]{display:none}' +
    '.acctopt{display:flex;gap:10px;align-items:flex-start;margin:14px 0;padding:12px 14px;border-radius:10px;background:#f7ead0;cursor:pointer}' +
    '.acctopt input{width:20px;height:20px;margin-top:2px;accent-color:#8a5a1e;flex:none}' +
    '.acctopt b{display:block}.acctstat{margin-left:8px;font-size:14px;color:#6b4b22}' +
    '.acctdel{all:unset;cursor:pointer;color:#8c2f2a;font-weight:700;text-decoration:underline;margin-left:4px}' +
    '@media(max-width:720px){.ltnav .ltacct .alng{display:none}}';
  document.head.appendChild(css);

  // Top-bar button, placed just before Support.
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ltacct';
  btn.hidden = true;
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="alab">Sign in</span>';
  var give = nav.querySelector('.ltgive');
  nav.insertBefore(btn, give || null);

  // "Your Lampertown account" dialog, in the site's parchment style.
  var dlg = document.createElement('dialog');
  dlg.className = 'ltdlg';
  dlg.id = 'dlg-account';
  dlg.setAttribute('aria-labelledby', 'dlgAcctT');
  dlg.innerHTML =
    '<button class="dlgx" type="button" aria-label="Close">&times;</button>' +
    '<img class="dlgemb" src="town/shared/emblem_small.webp" alt="">' +
    '<h2 id="dlgAcctT">Welcome to Lampertown</h2>' +
    '<p id="acctHello">Your free account is ready.</p>' +
    '<label class="acctopt"><input type="checkbox" id="acctUpdates"><span><b>Email me when new things are added</b>New stories, new pieces of the village, and premium features when they arrive. A few emails a year at most, and you can stop them any time.</span></label>' +
    '<p class="dlgbtns"><button type="button" class="ltbtn" id="acctSave">Save &rsaquo;</button><span class="acctstat" id="acctStat" role="status"></span></p>' +
    '<p class="dlgbtns"><button type="button" class="ltbtn ghost" id="acctManage">Manage my account</button><button type="button" class="ltbtn ghost" id="acctOut">Sign out</button></p>' +
    '<p class="dlgsmall"><a href="teach.html">Teacher Portal &rsaquo;</a> Presenter mode, your lesson notes and tools for leading a class.</p>' +
    '<p class="dlgsmall" id="acctNotesRow" hidden>Teaching notes saved to your account: <span id="acctNotesN"></span> <button type="button" class="acctdel" id="acctNotesDel">Delete my saved teaching notes</button></p>' +
    '<p class="dlgsmall">Accounts are for adults (parents, teachers and leaders). Everything in Lampertown stays free to explore without one. We never share or sell your email. <a href="privacy.html">Privacy</a></p>';
  document.body.appendChild(dlg);
  var $ = function (id) { return document.getElementById(id); };
  dlg.querySelector('.dlgx').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  function closeDialogs() { document.querySelectorAll('dialog[open]').forEach(function (d) { d.close(); }); }

  var appearance = {
    variables: { colorPrimary: '#8a5a1e', colorText: '#2e1f0e', colorBackground: '#fbf4e4', fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '17px', borderRadius: '10px' }
  };

  function openAccount(first) {
    var u = window.Clerk.user; if (!u) return;
    var name = u.firstName || (u.primaryEmailAddress && u.primaryEmailAddress.emailAddress) || '';
    $('dlgAcctT').textContent = first ? 'Welcome to Lampertown' : 'Your Lampertown account';
    $('acctHello').textContent = first
      ? 'Your free account is ready' + (u.firstName ? ', ' + u.firstName : '') + '. One quick question:'
      : 'Signed in as ' + name + '.';
    $('acctUpdates').checked = first ? true : !!(u.unsafeMetadata && u.unsafeMetadata.updates);
    $('acctStat').textContent = '';
    closeDialogs();
    dlg.showModal();
    notesInfo();
  }

  // Teaching notes saved from presenter mode (see present-notes.js and worker.js)
  var NAMES = { miracles: 'Miracles', armor: 'Armor of God Study', exodus: 'Exodus', paul: "Paul's Journeys", passion: 'Passion Week', parables: 'Parable Village', library: 'Library Study', well: 'Well Study' };
  function notesApi(method) {
    return window.Clerk.session.getToken().then(function (t) {
      return fetch('/api/notes', { method: method, headers: { Authorization: 'Bearer ' + t } }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    });
  }
  function notesInfo() {
    $('acctNotesRow').hidden = true;
    notesApi('GET').then(function (r) {
      var ps = (r.pieces || []).map(function (p) { return NAMES[p.piece] || p.piece; });
      if (!ps.length) return;
      $('acctNotesN').textContent = ps.join(', ') + '.';
      $('acctNotesRow').hidden = false;
    }).catch(function () {});
  }
  $('acctNotesDel').addEventListener('click', function () {
    if (!confirm('Delete every teaching note saved to your account? This cannot be undone. (Tip: in any presenter, Save my notes to a file keeps a copy first.)')) return;
    notesApi('DELETE').then(function () { $('acctNotesN').textContent = 'none.'; $('acctNotesDel').hidden = true; }, function () { alert('Could not delete your notes. Please try again.'); });
  });

  $('acctSave').addEventListener('click', function () {
    var u = window.Clerk.user; if (!u) return;
    var on = $('acctUpdates').checked;
    $('acctStat').textContent = 'Saving…';
    var meta = Object.assign({}, u.unsafeMetadata || {}, { updates: on, updatesAt: new Date().toISOString() });
    u.update({ unsafeMetadata: meta }).then(function () {
      $('acctStat').textContent = on ? 'Saved. We will let you know when new things arrive.' : 'Saved. No update emails.';
    }, function () { $('acctStat').textContent = 'Could not save. Please try again.'; });
  });
  $('acctManage').addEventListener('click', function () { dlg.close(); window.Clerk.openUserProfile({ appearance: appearance }); });
  $('acctOut').addEventListener('click', function () { dlg.close(); window.Clerk.signOut(); });

  function render() {
    var C = window.Clerk, u = C.user;
    btn.hidden = false;
    btn.querySelector('.alab').innerHTML = u
      ? '<span class="alng">' + (u.firstName ? escapeHtml(u.firstName) : 'My account') + '</span>'
      : 'Sign in';
    btn.setAttribute('aria-label', u ? 'Your Lampertown account' : 'Sign in or create a free account');
    // First visit after creating an account: ask about update emails.
    if (u && !(u.unsafeMetadata && 'updates' in u.unsafeMetadata) && !dlg.open) openAccount(true);
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  btn.addEventListener('click', function () {
    var C = window.Clerk; if (!C || !C.loaded) return;
    if (C.user) openAccount(false);
    else { closeDialogs(); C.openSignIn({ appearance: appearance }); }
  });
  if (location.hash === '#account' || location.hash === '#sign-in') {
    window.addEventListener('lampertown-clerk-ready', function () { btn.click(); }, { once: true });
  }

  function add(src, attrs) {
    return new Promise(function (ok, bad) {
      var s = document.createElement('script');
      s.src = src; s.async = true; s.crossOrigin = 'anonymous';
      for (var k in attrs) s.setAttribute(k, attrs[k]);
      s.onload = ok; s.onerror = bad;
      document.head.appendChild(s);
    });
  }
  Promise.all([
    add('https://' + host + '/npm/@clerk/ui@1/dist/ui.browser.js', {}),
    add('https://' + host + '/npm/@clerk/clerk-js@6/dist/clerk.browser.js', { 'data-clerk-publishable-key': CLERK_KEY })
  ]).then(function () {
    return window.Clerk.load({ ui: { ClerkUI: window.__internal_ClerkUICtor }, appearance: appearance });
  }).then(function () {
    window.Clerk.addListener(render);
    render();
    window.dispatchEvent(new Event('lampertown-clerk-ready'));
  }).catch(function (e) { console.warn('[Lampertown] accounts unavailable', e); });
})();
