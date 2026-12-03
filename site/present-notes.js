// Teacher's own notes for presenter mode: "My lesson notes" (upload a Word or text file, or paste) and "My note for this step".
// Signed out: saved on this device, in localStorage key lt-notes-<piece>.
// Signed in (Lampertown account): saved to the account through /api/notes (worker.js), so they follow the teacher
//   to any computer; nothing is left on the device. Both hold {lessons: {lessonId: {text, file}}, steps: {"lessonId/stepId": text}, updated}.
// "Save my notes to a file" / "Open a saved notes file" still work either way (text only, not pictures).
// Pictures for a step ("+ Add a picture", or paste one into the step note): shrunk to TV size (JPEG) and listed in
//   N.pics {"lessonId/stepId": [{id, name}]}. The picture data lives apart from the notes: in the account (/api/pics)
//   when signed in, otherwise in this browser's IndexedDB ("lampertown" → "pics"). "Show on TV" sends it to the kids'
//   screen (BroadcastChannel "lampertown-kids", shown by kids-window.js); it comes down when hidden or the step changes.
// Videos for a step ("+ Add a video link"): a YouTube or Vimeo link, kept in N.vids {"lessonId/stepId": [{id, src, vid,
//   hash, start, title}]}. "Play on TV" plays it full screen on the kids' screen; the teacher gets play/pause, ±10 s,
//   restart, a scrub bar and Stop. Nothing is uploaded.
// Usage: const notes = LTNotes.mount({piece, title, lessonBox, stepBox, onSteps});
//        notes.set(lessonId, lessonTitle, stepId);   notes.has(lessonId, stepId) → bool
(() => {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  if (!window.LTAccount && BASE) { const sc = document.createElement('script'); sc.src = BASE + 'clerk-session.js'; document.head.appendChild(sc); }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const CSS = `
.ltn{background:#fff8e2;color:#2e1f0e;border:2px solid #e0b860;border-radius:12px;padding:14px 16px;font-family:Nunito,system-ui,sans-serif}
.ltn h3{margin:0 0 6px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#8a5a12;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ltn h3 em{font-style:normal;letter-spacing:.02em;text-transform:none;color:#6f5a3a;font-weight:700}
.ltn textarea{width:100%;box-sizing:border-box;min-height:84px;resize:vertical;font:inherit;font-size:15.5px;line-height:1.5;color:#2e1f0e;background:#fff;border:1px solid #d8c299;border-radius:8px;padding:8px 10px}
.ltn .saved{font-size:11px;font-weight:700;color:#3f7a4a;letter-spacing:.04em;text-transform:none;opacity:0;transition:opacity .4s}
.ltn .saved.on{opacity:1}
.ltn .lesson{max-height:340px;overflow:auto;white-space:pre-wrap;font-size:15px;line-height:1.55;background:#fff;border:1px solid #d8c299;border-radius:8px;padding:10px 12px;margin-top:6px}
.ltn .lesson:empty{display:none}
.ltn .lesson mark{background:#ffe08a;border-radius:3px}
.ltn textarea.ed{display:block;min-height:240px;font-size:15px}
.ltn .empty{font-size:14.5px;color:#6f5a3a;margin:2px 0 0;line-height:1.5}
.ltn .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.ltn .mb{border:1px solid #d8c299;background:#f4e7cc;color:#2e1f0e;border-radius:9px;padding:6px 11px;font:inherit;font-weight:800;font-size:13px;cursor:pointer}
.ltn .mb:hover{border-color:#c27a22}
.ltn .mb.pri{background:linear-gradient(#f2c063,#c27a22);border-color:#c27a22}
.ltn .mb[hidden]{display:none}
.ltn .fn{font-size:12px;color:#6f5a3a;margin-top:6px}
.ltn .acct{font-size:13px;line-height:1.45;color:#6f5a3a;background:#f4e7cc;border-radius:8px;padding:7px 10px;margin:4px 0 8px}
.ltn .acct b{color:#3f7a4a}.ltn .acct.err b{color:#a33}
.ltn .acct button{all:unset;cursor:pointer;color:#8a5a12;font-weight:800;text-decoration:underline}
.ltn .acct:empty{display:none}
.ltn .pics{margin-top:10px}
.ltn .pl{display:flex;flex-wrap:wrap;gap:10px}
.ltn .pic{position:relative;width:150px;background:#fff;border:2px solid #d8c299;border-radius:10px;overflow:hidden}
.ltn .pic.live{border-color:#c0392b;box-shadow:0 0 0 3px rgba(192,57,43,.25)}
.ltn .pic img{display:block;width:100%;height:92px;object-fit:cover;background:#2a2016;cursor:pointer}
.ltn .pic .lv{position:absolute;left:6px;top:6px;background:#c0392b;color:#fff;font-size:10.5px;font-weight:800;letter-spacing:.08em;border-radius:5px;padding:1px 6px}
.ltn .pic .pb{display:flex;gap:4px;padding:5px}
.ltn .pic .pb button{flex:1;border:1px solid #d8c299;background:#f4e7cc;border-radius:7px;padding:4px 6px;font:800 12px Nunito,system-ui,sans-serif;cursor:pointer;color:#2e1f0e}
.ltn .pic .pb .tv{background:linear-gradient(#f2c063,#c27a22);border-color:#c27a22}
.ltn .pic.live .pb .tv{background:#c0392b;border-color:#c0392b;color:#fff}
.ltn .pic .pb .x{flex:none;color:#8c2f2a}
.ltn .pmsg{font-size:12.5px;color:#6f5a3a;margin-top:6px}
.ltn .pic.vid img{object-fit:cover}
.ltn .pic .play{position:absolute;left:50%;top:46px;transform:translate(-50%,-50%);width:38px;height:38px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;display:grid;place-items:center;font-size:16px;pointer-events:none}
.ltn .pic .vt{font-size:12px;line-height:1.3;padding:5px 6px 0;color:#2e1f0e;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ltn .vlink{display:flex;gap:6px;margin-top:8px}
.ltn .vlink[hidden],.ltn .vctl .vm[hidden]{display:none}
.ltn .vlink input{flex:1;min-width:0;font:inherit;font-size:14px;padding:6px 9px;border:1px solid #d8c299;border-radius:8px;background:#fff}
.ltn .vctl{margin-top:10px;background:#2a2016;color:#fbefd5;border-radius:10px;padding:10px 12px}
.ltn .vctl .vh{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;margin-bottom:6px}
.ltn .vctl .vh .lv2{background:#c0392b;color:#fff;font-size:10.5px;letter-spacing:.08em;border-radius:5px;padding:1px 6px}
.ltn .vctl .vh span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;opacity:.85}
.ltn .vctl .vb{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.ltn .vctl button{border:1px solid #6b5536;background:#3a2c1e;color:#fbefd5;border-radius:8px;padding:5px 10px;font:800 13px Nunito,system-ui,sans-serif;cursor:pointer}
.ltn .vctl button.big{background:linear-gradient(#f2c063,#c27a22);border-color:#c27a22;color:#24180a;min-width:74px}
.ltn .vctl button.stop{margin-left:auto;background:#c0392b;border-color:#c0392b;color:#fff}
.ltn .vctl input[type=range]{width:100%;margin:8px 0 2px;accent-color:#f2c063}
.ltn .vctl .tm{font-size:12px;font-variant-numeric:tabular-nums;opacity:.9}
.ltn .vctl .vm{font-size:12.5px;color:#ffd98a;margin-top:4px}`;

  // pictures on this device (signed out): IndexedDB, which holds far more than localStorage
  const idb = (() => {
    let dbp = null;
    const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('lampertown', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('pics'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
    const tx = (mode, f) => db().then(d => new Promise((res, rej) => { const t = d.transaction('pics', mode), q = f(t.objectStore('pics'));
      t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
    return {get: id => tx('readonly', st => st.get(id)), put: (id, v) => tx('readwrite', st => st.put(v, id)), del: id => tx('readwrite', st => st.delete(id))};
  })();
  // shrink a photo to TV size, as a JPEG data: URL under ~1.3 MB
  async function shrinkPic(file) {
    let src; try { src = await createImageBitmap(file); }
    catch (e) { src = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(file); }); }
    const w0 = src.width || src.naturalWidth, h0 = src.height || src.naturalHeight, k = Math.min(1, 1920 / Math.max(w0, h0));
    const c = document.createElement('canvas'); c.width = Math.round(w0 * k); c.height = Math.round(h0 * k);
    const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height);
    let q = .86, d = c.toDataURL('image/jpeg', q);
    while (d.length > 1_300_000 && q > .45) { q -= .1; d = c.toDataURL('image/jpeg', q); }
    return d;
  }
  const newId = () => [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join('');

  // a Word file is a zip; pull the text out of word/document.xml (no outside library needed)
  async function docxText(file) {
    const buf = new Uint8Array(await file.arrayBuffer()), dv = new DataView(buf.buffer);
    let e = buf.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('not a zip');
    let p = dv.getUint32(e + 16, true); const n = dv.getUint16(e + 10, true);
    for (let i = 0; i < n; i++) {
      const method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const name = new TextDecoder().decode(buf.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
      if (name !== 'word/document.xml') continue;
      const start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true), raw = buf.subarray(start, start + size);
      const xml = method === 0 ? new TextDecoder().decode(raw) : await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
      const doc = new DOMParser().parseFromString(xml, 'application/xml'), WN = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', out = [];
      for (const para of doc.getElementsByTagNameNS(WN, 'p')) {
        let line = ''; const isList = para.getElementsByTagNameNS(WN, 'numPr').length > 0;
        for (const node of para.getElementsByTagNameNS('*', '*')) {
          if (node.namespaceURI !== WN) continue;
          if (node.localName === 't') line += node.textContent; else if (node.localName === 'tab') line += '\t'; else if (node.localName === 'br') line += '\n';
        }
        out.push((isList && line ? '• ' : '') + line);
      }
      return out.join('\n');
    }
    throw new Error('no document');
  }

  function mount({piece, title, lessonBox, stepBox, onSteps, onLesson}) {
    if (!document.getElementById('ltn-css')) { const s = document.createElement('style'); s.id = 'ltn-css'; s.textContent = CSS; document.head.appendChild(s); }
    const KEY = 'lt-notes-' + piece;
    const readLocal = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return {lessons: o.lessons || {}, steps: o.steps || {}, pics: o.pics || {}, vids: o.vids || {}, updated: o.updated || 0}; } catch (e) { return {lessons: {}, steps: {}, pics: {}, vids: {}, updated: 0}; } };
    const empty = o => !Object.keys(o.lessons).length && !Object.keys(o.steps).length && !Object.keys(o.pics || {}).length && !Object.keys(o.vids || {}).length;
    let N = readLocal(), where = 'device', sendT = null, sending = false, again = false;
    let L = '', LT = '', S = '', editing = false, findQ = '';
    lessonBox.classList.add('ltn'); stepBox.classList.add('ltn');
    lessonBox.innerHTML = `<h3>My lesson notes <em class="lt"></em> <span class="saved">Saved</span></h3>
      <p class="empty">Bring the notes you already teach from. Upload a Word file (.docx) or a text file, or paste them in. They stay on this device and sit here while you teach this lesson.</p>
      <div class="acct"></div><div class="lesson"></div><div class="fn"></div>
      <div class="row"><button class="mb pri" data-a="up">Upload notes</button><button class="mb" data-a="edit">Paste or edit</button><button class="mb" data-a="find" hidden>Find in notes</button><button class="mb" data-a="links" hidden>Find Lampertown links ›</button>
        <button class="mb" data-a="export">Save my notes to a file</button><button class="mb" data-a="import">Open a saved notes file</button><button class="mb" data-a="clear" hidden>Clear</button></div>
      <input type="file" class="fup" accept=".docx,.txt,.md,text/plain" hidden><input type="file" class="fin" accept=".json,application/json" hidden>`;
    stepBox.innerHTML = `<h3>My note for this step <span class="saved">Saved</span></h3>
      <textarea placeholder="Anything you want to say or remember at this step: a story of your own, a name to call on, a question for your group. You can paste a picture here too."></textarea>
      <div class="pics"><div class="pl"></div><div class="vc"></div><div class="row"><button class="mb" data-a="pic">+ Add a picture</button><button class="mb" data-a="vid">+ Add a video link</button></div>
      <div class="vlink" hidden><input type="url" placeholder="Paste a YouTube or Vimeo link" aria-label="YouTube or Vimeo link"><button class="mb pri" data-a="vadd">Add</button><button class="mb" data-a="vcancel">Cancel</button></div>
      <p class="pmsg" hidden></p>
      <input type="file" class="pin" accept="image/*" multiple hidden></div>`;
    const q = (box, s) => box.querySelector(s), btn = a => q(lessonBox, `[data-a="${a}"]`);
    const flash = el => { el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1400); };
    const save = which => {
      N.updated = Date.now();
      if (where === 'account') { clearTimeout(sendT); sendT = setTimeout(push, 1200); if (which) flash(q(which, '.saved')); return; }
      try { localStorage.setItem(KEY, JSON.stringify(N)); if (which) flash(q(which, '.saved')); }
      catch (e) { alert('These notes are too large to save on this device. Try a shorter file, or paste just the parts you need.'); } };
    // ——— the teacher's Lampertown account ———
    const acct = q(lessonBox, '.acct');
    function status(kind, msg) {
      const A = window.LTAccount, u = A && A.user();
      acct.classList.toggle('err', kind === 'err');
      if (kind === 'err') acct.innerHTML = `<b>Couldn’t reach your account.</b> ${esc(msg || 'Your notes will save when the connection is back.')}`;
      else if (where === 'account') acct.innerHTML = `<b>☁ Saved to your account</b>${u ? ' · ' + esc(u.firstName || (u.primaryEmailAddress && u.primaryEmailAddress.emailAddress) || '') : ''}. Your notes follow you to any computer you sign in on.`;
      else if (A && A.available()) acct.innerHTML = 'Saved on this device only. <button type="button" data-a="signin">Sign in</button> to keep your notes on every computer.';
      else acct.innerHTML = '';
      const b = acct.querySelector('[data-a="signin"]'); if (b) b.onclick = () => window.LTAccount.signIn();
    }
    async function call(method, body) {
      const t = await window.LTAccount.token(); if (!t) throw new Error('signed out');
      const r = await fetch(`${BASE}api/notes?piece=${encodeURIComponent(piece)}`, {method, headers: {Authorization: 'Bearer ' + t, 'content-type': 'application/json'}, body});
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'HTTP ' + r.status);
      return r.json();
    }
    async function push() {
      if (where !== 'account') return;
      if (sending) { again = true; return; } sending = true;
      try { await call('PUT', JSON.stringify(N)); status('ok'); }
      catch (e) { status('err', /large/.test(e.message) ? 'These notes are too large to save. Try a shorter file.' : ''); setTimeout(push, 8000); }
      sending = false; if (again) { again = false; push(); }
    }
    async function sync() {
      const A = window.LTAccount;
      if (!A || !A.user()) { if (where === 'account') { where = 'device'; N = readLocal(); repaint(); } status(); return; }
      try {
        const r = await call('GET');
        const local = readLocal(), mine = r.data ? {lessons: r.data.lessons || {}, steps: r.data.steps || {}, pics: r.data.pics || {}, vids: r.data.vids || {}, updated: r.updated} : {lessons: {}, steps: {}, pics: {}, vids: {}, updated: 0};
        where = 'account'; N = mine;
        // notes made on this device before signing in can move into the account, and then leave the device
        if (!empty(local) && confirm(empty(mine) ? 'Move the notes saved on this device into your Lampertown account?' : 'You have notes saved on this device too. Add them to the notes in your account? (Where both have a note, this device’s note is kept.)')) {
          N = {lessons: {...mine.lessons, ...local.lessons}, steps: {...mine.steps, ...local.steps}, pics: {...mine.pics}, vids: {...mine.vids, ...(local.vids || {})}, updated: Date.now()};
          // pictures made on this device go up to the account too
          for (const [k, list] of Object.entries(local.pics || {})) for (const m of list) {
            try { const d = await idb.get(m.id); if (!d) continue; await picCall('PUT', m.id, d); idb.del(m.id).catch(() => {}); (N.pics[k] = N.pics[k] || []).push(m); } catch (e) {}
          }
          await call('PUT', JSON.stringify(N)); try { localStorage.removeItem(KEY); } catch (e) {}
        }
        status('ok'); repaint();
      } catch (e) { status('err', 'Showing the notes saved on this device for now.'); }
    }
    const lessonChanged = () => { if (onLesson) setTimeout(() => onLesson(N.lessons[L] || null), 0); };
    function repaint() { api.set(L, LT, S, true); if (onSteps) onSteps(); lessonChanged(); }
    const cur = () => N.lessons[L] || {text: '', file: ''};
    function paint() {
      const c = cur(), has = !!c.text.trim();
      q(lessonBox, '.lt').textContent = LT ? `· ${LT}` : '';
      q(lessonBox, '.empty').hidden = has || editing; btn('clear').hidden = !has; btn('find').hidden = !has || editing; btn('links').hidden = !has || editing;
      q(lessonBox, '.fn').textContent = has && c.file ? `From ${c.file}` : '';
      if (editing) return;
      let h = esc(c.text);
      if (findQ) { const r = esc(findQ).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); h = h.replace(new RegExp(r, 'gi'), m => `<mark>${m}</mark>`); }
      q(lessonBox, '.lesson').innerHTML = h;
      const m = q(lessonBox, '.lesson mark'); if (m) q(lessonBox, '.lesson').scrollTop = m.offsetTop - 40;
    }
    // keep the rest of the lesson's entry (e.g. where the teacher's notes were placed on the steps: place)
    const setText = (text, file) => { if (text.trim()) N.lessons[L] = {...(N.lessons[L] || {}), text, file: file || ''}; else delete N.lessons[L]; };
    function stopEdit() { const was = editing; editing = false; btn('edit').textContent = 'Paste or edit'; paint(); if (was) lessonChanged(); }
    btn('edit').onclick = () => {
      if (editing) { save(lessonBox); stopEdit(); return; }
      editing = true; btn('edit').textContent = 'Done';
      q(lessonBox, '.lesson').innerHTML = '<textarea class="ed" aria-label="My lesson notes"></textarea>';
      const t = q(lessonBox, '.lesson textarea'); t.value = cur().text; t.oninput = () => { setText(t.value, cur().file); save(); }; t.focus(); paint();
    };
    btn('find').onclick = () => { const v = prompt('Find in your notes:', findQ); if (v !== null) { findQ = v.trim(); paint(); } };
    btn('links').onclick = () => {
      try { localStorage.setItem('lt-builder-incoming', JSON.stringify({text: cur().text, from: `${title}${LT ? ' · ' + LT : ''}`})); } catch (e) {}
      window.open(BASE + 'lesson-builder.html', '_blank', 'noopener');
    };
    btn('clear').onclick = () => { if (confirm('Clear your notes for this lesson from this device? Your notes on each step stay.')) { setText(''); save(lessonBox); paint(); lessonChanged(); } };
    btn('up').onclick = () => q(lessonBox, '.fup').click();
    q(lessonBox, '.fup').onchange = async e => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      try {
        const text = /\.docx$/i.test(f.name) ? await docxText(f) : await f.text();
        if (!text.trim()) throw new Error('empty');
        if (cur().text.trim() && !confirm('Replace the notes you already have for this lesson?')) return;
        setText(text.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim(), f.name); save(lessonBox); stopEdit(); lessonChanged();
      } catch (err) { alert(/\.pdf$/i.test(f.name) ? 'PDFs can’t be read here yet. Open the PDF, copy the text, and use Paste or edit.' : 'That file couldn’t be read. Try a Word (.docx) or text file, or paste your notes in.'); }
    };
    btn('export').onclick = () => {
      const data = {kind: 'lampertown-notes', piece, saved: new Date().toISOString(), lessons: N.lessons, steps: N.steps, vids: N.vids || {}};
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
      a.download = `Lampertown - ${title} - my notes.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    btn('import').onclick = () => q(lessonBox, '.fin').click();
    q(lessonBox, '.fin').onchange = async e => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      try { const d = JSON.parse(await f.text()); if (d.kind !== 'lampertown-notes') throw 0;
        if (d.piece && d.piece !== piece && !confirm('This notes file is from a different Lampertown story. Open it here anyway?')) return;
        if ((Object.keys(N.lessons).length || Object.keys(N.steps).length) && !confirm('Replace the notes on this device with the ones in this file?')) return;
        N = {lessons: d.lessons || {}, steps: d.steps || {}, pics: N.pics || {}, vids: d.vids || N.vids || {}}; save(lessonBox); stopEdit(); repaint();
      } catch (err) { alert('That isn’t a Lampertown notes file. To bring in notes you wrote elsewhere, use Upload notes.'); }
    };
    const ta = q(stepBox, 'textarea');
    ta.oninput = () => { const k = L + '/' + S, v = ta.value; if (v.trim()) N.steps[k] = v; else delete N.steps[k]; save(stepBox); if (onSteps) onSteps(); };
    // ——— pictures for this step ———
    if (!N.pics) N.pics = {};
    if (!N.vids) N.vids = {};
    const kidsCh = 'BroadcastChannel' in window ? new BroadcastChannel('lampertown-kids') : null;
    const CACHE = new Map(); let LIVE = null; // LIVE: {id, k} while a picture is on the TV
    const pmsg = q(stepBox, '.pmsg'), say = (t, ms) => { pmsg.textContent = t; pmsg.hidden = !t; clearTimeout(pmsg._t); if (t && ms) pmsg._t = setTimeout(() => { pmsg.hidden = true; }, ms); };
    async function picCall(method, id, body) {
      const t = await window.LTAccount.token(); if (!t) throw new Error('signed out');
      const r = await fetch(`${BASE}api/pics?id=${id}`, {method, headers: {Authorization: 'Bearer ' + t, 'content-type': 'text/plain'}, body});
      const o = await r.json().catch(() => ({})); if (!r.ok) throw new Error(o.error || 'HTTP ' + r.status); return o;
    }
    async function picData(id) {
      if (CACHE.has(id)) return CACHE.get(id);
      let d = null;
      if (where === 'account') { try { d = (await picCall('GET', id)).data; } catch (e) {} }
      if (!d) d = await idb.get(id).catch(() => null);
      if (d) CACHE.set(id, d); return d;
    }
    const tv = src => { if (kidsCh) kidsCh.postMessage({type: 'pic', src}); };
    // the TV answers "pic-shown"; no answer means no TV window, or one opened before pictures existed (old code)
    let ackT = null;
    async function show(id) {
      const d = await picData(id); if (!d) { say('That picture couldn’t be loaded.', 4000); return; }
      LIVE = {id, k: L + '/' + S, kind: 'pic'}; tv(d); paintPics();
      clearTimeout(ackT); ackT = setTimeout(noTv, 1800);
    }
    function noTv() {
      pmsg.innerHTML = '<b>The TV didn’t show it.</b> If the presenter view was opened before this page was refreshed, it needs to be opened again. <button type="button" class="mb" data-a="reopen" style="margin-top:6px">Reopen the TV window</button>';
      pmsg.hidden = false; clearTimeout(pmsg._t);
      const b = pmsg.querySelector('[data-a="reopen"]');
      if (b) b.onclick = () => { if (window.LTKids) LTKids.closeAll(); pmsg.hidden = true; setTimeout(() => { const o = document.getElementById('openScr'); if (o) o.click(); }, 400); };
    }
    function hide() { if (!LIVE) return; LIVE = null; clearTimeout(ackT); tv(null); paintPics(); }
    if (kidsCh) kidsCh.onmessage = ({data}) => {
      if (data && data.type === 'pic-hello') {
        if (LIVE && LIVE.kind === 'vid' && LIVE.v) { if (kidsCh) kidsCh.postMessage({type: 'vid', v: {...LIVE.v, start: VST.t || LIVE.v.start || 0}}); }
        else if (LIVE && CACHE.has(LIVE.id)) tv(CACHE.get(LIVE.id)); else tv(null);
      }
      if (data && data.type === 'vid-status' && LIVE && LIVE.kind === 'vid') { Object.assign(VST, data); paintCtl(); }
      if (data && data.type === 'pic-shown' && data.on) { clearTimeout(ackT); if (pmsg.querySelector('[data-a="reopen"]')) pmsg.hidden = true; }
    };
    tv(null); // a new presenter page starts with no picture up
    addEventListener('pagehide', () => tv(null));
    async function addPics(files) {
      const imgs = [...files].filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|gif|webp|heic|bmp)$/i.test(f.name)); if (!imgs.length) return;
      const k = L + '/' + S; say(imgs.length > 1 ? `Adding ${imgs.length} pictures…` : 'Adding your picture…');
      let ok = 0;
      for (const f of imgs) {
        try {
          const d = await shrinkPic(f), id = newId();
          if (where === 'account') await picCall('PUT', id, d); else await idb.put(id, d);
          CACHE.set(id, d); (N.pics[k] = N.pics[k] || []).push({id, name: (f.name || 'Picture').slice(0, 80)}); ok++;
        } catch (e) { say(/large|most pictures/.test(e.message) ? e.message : `“${f.name || 'That picture'}” couldn’t be added. Try a JPEG or PNG photo.`); }
      }
      if (ok) { save(stepBox); paintPics(); if (onSteps) onSteps(); if (!pmsg.textContent.startsWith('“')) say(ok > 1 ? `${ok} pictures added. Press Show on TV when you’re ready.` : 'Picture added. Press Show on TV when you’re ready.', 5000); }
    }
    async function delPic(id) {
      if (!confirm('Delete this picture from this step?')) return;
      if (LIVE && LIVE.id === id) hide();
      const k = L + '/' + S; N.pics[k] = (N.pics[k] || []).filter(m => m.id !== id); if (!N.pics[k].length) delete N.pics[k];
      CACHE.delete(id); save(stepBox); paintPics(); if (onSteps) onSteps();
      if (where === 'account') picCall('DELETE', id).catch(() => {}); else idb.del(id).catch(() => {});
    }
    function paintPics() {
      const list = N.pics[L + '/' + S] || [], box = q(stepBox, '.pl'), vids = N.vids[L + '/' + S] || [];
      box.innerHTML = vids.map(m => `<div class="pic vid${LIVE && LIVE.id === m.id ? ' live' : ''}" data-v="${m.id}">${LIVE && LIVE.id === m.id ? '<span class="lv">ON THE TV</span>' : ''}<img alt="" src="${esc(thumbOf(m))}"><span class="play">▶</span><div class="vt" title="${esc(m.title)}">${esc(m.title)}${m.start ? ` · from ${fmt(m.start)}` : ''}</div>
        <div class="pb"><button type="button" class="tv">${LIVE && LIVE.id === m.id ? 'Stop' : 'Play on TV'}</button><button type="button" class="x" title="Remove this video" aria-label="Remove ${esc(m.title)}">✕</button></div></div>`).join('') + list.map(m => `<div class="pic${LIVE && LIVE.id === m.id ? ' live' : ''}" data-id="${m.id}">${LIVE && LIVE.id === m.id ? '<span class="lv">ON THE TV</span>' : ''}<img alt="${esc(m.name)}" title="${esc(m.name)}">
        <div class="pb"><button type="button" class="tv">${LIVE && LIVE.id === m.id ? 'Hide from TV' : 'Show on TV'}</button><button type="button" class="x" title="Delete this picture" aria-label="Delete ${esc(m.name)}">✕</button></div></div>`).join('');
      box.querySelectorAll('.pic.vid').forEach(el => {
        const id = el.dataset.v, item = vids.find(m => m.id === id);
        const tog = () => (LIVE && LIVE.id === id ? hide() : playVid(item));
        el.querySelector('.tv').onclick = tog; el.querySelector('img').onclick = tog; el.querySelector('.x').onclick = () => delVid(id);
      });
      paintCtl();
      box.querySelectorAll('.pic:not(.vid)').forEach(el => {
        const id = el.dataset.id, im = el.querySelector('img');
        picData(id).then(d => { if (d) im.src = d; else im.alt = 'Picture not found on this computer'; });
        const tog = () => (LIVE && LIVE.id === id ? hide() : show(id));
        el.querySelector('.tv').onclick = tog; im.onclick = tog;
        el.querySelector('.x').onclick = () => delPic(id);
      });
    }
    // ——— videos for this step (YouTube / Vimeo links) ———
    const VST = {state: '', t: 0, d: 0, err: ''};
    function parseVid(raw) {
      let u; try { u = new URL(raw.trim()); } catch (e) { return null; }
      const h = u.hostname.replace(/^(www|m|music)\./, '');
      let start = 0; const t = u.searchParams.get('t') || u.searchParams.get('start') || (u.hash.match(/t=([\dhms]+)/) || [])[1];
      if (t) { if (/^\d+$/.test(t)) start = +t; else { const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/); if (m) start = (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0); } }
      let id = null;
      if (h === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
      else if (/(^|\.)youtube(-nocookie)?\.com$/.test(h)) id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/) || [])[1];
      if (id && /^[\w-]{11}$/.test(id)) return {src: 'yt', vid: id, hash: '', start};
      if (/(^|\.)vimeo\.com$/.test(h)) { const m = u.pathname.match(/\/(?:video\/)?(\d{5,12})(?:\/([0-9a-f]{6,}))?/); if (m) return {src: 'vimeo', vid: m[1], hash: m[2] || u.searchParams.get('h') || '', start}; }
      return null;
    }
    const thumbOf = v => v.thumb || (v.src === 'yt' ? `https://i.ytimg.com/vi/${v.vid}/mqdefault.jpg` : '');
    async function addVid(raw) {
      const v = parseVid(raw);
      if (!v) { say('That doesn’t look like a YouTube or Vimeo link. Copy the address from the video’s page (or its Share button) and paste it here.'); return false; }
      const k = L + '/' + S, item = {id: 'v' + newId().slice(0, 15), ...v, title: v.src === 'yt' ? 'YouTube video' : 'Vimeo video'};
      // the video's title and picture (best effort; the link works either way)
      try {
        const w = 'https://www.youtube.com/watch?v=' + v.vid;
        const o = v.src === 'yt' ? await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(w)).then(r => r.json()).catch(() => fetch('https://noembed.com/embed?url=' + encodeURIComponent(w)).then(r => r.json()))
          : await fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent('https://vimeo.com/' + v.vid + (v.hash ? '/' + v.hash : ''))).then(r => r.json());
        if (o && o.title) item.title = String(o.title).slice(0, 120);
        if (v.src === 'vimeo' && o && o.thumbnail_url && /^https:\/\//.test(o.thumbnail_url)) item.thumb = o.thumbnail_url;
      } catch (e) {}
      (N.vids[k] = N.vids[k] || []).push(item); save(stepBox); paintPics(); if (onSteps) onSteps();
      say('Video added. Press Play on TV when you’re ready.' + (v.start ? ` It starts at ${fmt(v.start)}.` : ''), 5000); return true;
    }
    const fmt = x => { x = Math.max(0, Math.floor(x || 0)); const hh = Math.floor(x / 3600), mm = Math.floor(x % 3600 / 60), ss = String(x % 60).padStart(2, '0'); return hh ? `${hh}:${String(mm).padStart(2, '0')}:${ss}` : `${mm}:${ss}`; };
    function playVid(item) {
      LIVE = {id: item.id, k: L + '/' + S, kind: 'vid', v: {src: item.src, vid: item.vid, hash: item.hash || '', start: item.start || 0}, title: item.title};
      Object.assign(VST, {state: 'loading', t: item.start || 0, d: 0, err: ''});
      if (kidsCh) kidsCh.postMessage({type: 'vid', v: LIVE.v});
      clearTimeout(ackT); ackT = setTimeout(noTv, 1800); paintPics();
    }
    const vcmd = (cmd, t) => { if (kidsCh) kidsCh.postMessage({type: 'vid-cmd', cmd, t}); };
    function delVid(id) {
      if (!confirm('Remove this video from this step?')) return;
      if (LIVE && LIVE.id === id) hide();
      const k = L + '/' + S; N.vids[k] = (N.vids[k] || []).filter(m => m.id !== id); if (!N.vids[k].length) delete N.vids[k];
      save(stepBox); paintPics(); if (onSteps) onSteps();
    }
    function paintCtl() {
      const box = q(stepBox, '.vc');
      if (!(LIVE && LIVE.kind === 'vid')) { box.innerHTML = ''; return; }
      const playing = VST.state === 'playing' || VST.state === 'buffering';
      const msg = VST.state === 'error' ? (VST.err === 'embed' ? 'This video’s owner doesn’t allow it to play on other websites. Try a different video, or play it from YouTube itself.' : 'This video can’t be found. It may have been removed or made private.')
        : VST.state === 'ready' ? 'Ready. Press ▶ Play to start it on the TV.' : VST.state === 'loading' ? 'Loading on the TV…' : '';
      if (!box.firstChild) {
        box.innerHTML = `<div class="vctl"><div class="vh"><span class="lv2">ON THE TV</span><span class="vtt"></span></div>
          <div class="vb"><button type="button" data-v="restart" title="From the start">⏮</button><button type="button" data-v="back" title="Back 10 seconds">⟲ 10</button><button type="button" class="big" data-v="pp"></button><button type="button" data-v="fwd" title="Forward 10 seconds">10 ⟳</button><span class="tm"></span><button type="button" class="stop" data-v="stop">■ Stop</button></div>
          <input type="range" min="0" max="100" step="0.1" value="0" aria-label="Video position"><div class="vm" hidden></div></div>`;
        const c = box.firstChild, rg = c.querySelector('input');
        c.querySelector('[data-v="restart"]').onclick = () => vcmd('seek', LIVE.v.start || 0);
        c.querySelector('[data-v="back"]').onclick = () => vcmd('seek', (VST.t || 0) - 10);
        c.querySelector('[data-v="fwd"]').onclick = () => vcmd('seek', (VST.t || 0) + 10);
        c.querySelector('[data-v="pp"]').onclick = () => {
          const p = VST.state === 'playing' || VST.state === 'buffering';
          if (p) vcmd('pause'); else { if (VST.state === 'ended') vcmd('seek', LIVE.v.start || 0); vcmd('play'); }
          VST.state = p ? 'paused' : 'playing'; paintCtl(); // the button flips right away; the TV confirms
        };
        c.querySelector('[data-v="stop"]').onclick = () => hide();
        rg.oninput = () => { rg.dataset.drag = 1; c.querySelector('.tm').textContent = `${fmt(rg.value / 100 * VST.d)} / ${fmt(VST.d)}`; };
        rg.onchange = () => { delete rg.dataset.drag; if (VST.d) vcmd('seek', rg.value / 100 * VST.d); };
      }
      const c = box.firstChild, rg = c.querySelector('input');
      c.querySelector('.vtt').textContent = LIVE.title || '';
      c.querySelector('[data-v="pp"]').textContent = playing ? '⏸ Pause' : '▶ Play';
      if (!rg.dataset.drag) { rg.value = VST.d ? Math.min(100, VST.t / VST.d * 100) : 0; c.querySelector('.tm').textContent = VST.d ? `${fmt(VST.t)} / ${fmt(VST.d)}` : fmt(VST.t); }
      const m = c.querySelector('.vm'); m.textContent = msg; m.hidden = !msg;
    }
    q(stepBox, '[data-a="vid"]').onclick = () => { const w = q(stepBox, '.vlink'); w.hidden = !w.hidden; if (!w.hidden) w.querySelector('input').focus(); };
    q(stepBox, '[data-a="vcancel"]').onclick = () => { const w = q(stepBox, '.vlink'); w.hidden = true; w.querySelector('input').value = ''; };
    const doAdd = async () => { const w = q(stepBox, '.vlink'), inp = w.querySelector('input'); if (!inp.value.trim()) { inp.focus(); return; } if (await addVid(inp.value)) { inp.value = ''; w.hidden = true; } };
    q(stepBox, '[data-a="vadd"]').onclick = doAdd;
    q(stepBox, '.vlink input').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); doAdd(); } });
    q(stepBox, '[data-a="pic"]').onclick = () => q(stepBox, '.pin').click();
    q(stepBox, '.pin').onchange = e => { const fs = [...e.target.files]; e.target.value = ''; addPics(fs); };
    ta.addEventListener('paste', e => { const fs = [...(e.clipboardData && e.clipboardData.files || [])].filter(f => /^image\//.test(f.type)); if (fs.length) { e.preventDefault(); addPics(fs); } });
    stepBox.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
    stepBox.addEventListener('drop', e => { const fs = [...e.dataTransfer.files]; if (fs.length) { e.preventDefault(); addPics(fs); } });
    const api = {
      set(lessonId, lessonTitle, stepId, force) {
        const lessonChanged = lessonId !== L; L = lessonId; LT = lessonTitle || ''; S = stepId;
        if (lessonChanged) { findQ = ''; if (editing) stopEdit(); }
        if (force || document.activeElement !== ta || ta.dataset.k !== L + '/' + S) { ta.value = N.steps[L + '/' + S] || ''; ta.dataset.k = L + '/' + S; }
        if (LIVE && LIVE.k !== L + '/' + S) hide(); // a picture comes down when the lesson moves on
        if (!N.pics) N.pics = {}; if (!N.vids) N.vids = {};
        if (force || q(stepBox, '.pl').dataset.k !== L + '/' + S) { q(stepBox, '.pl').dataset.k = L + '/' + S; paintPics(); }
        if (lessonChanged || force) paint();
      },
      // the whole-lesson entry ({text, file, place}) and saving where the teacher's notes sit on the steps
      lesson: () => N.lessons[L] || null,
      setPlace(place) { if (!N.lessons[L]) return; if (place) N.lessons[L].place = place; else delete N.lessons[L].place; save(lessonBox); },
      where: () => where,
      has: (lessonId, stepId) => !!N.steps[lessonId + '/' + stepId] || !!(N.pics && (N.pics[lessonId + '/' + stepId] || []).length) || !!(N.vids && (N.vids[lessonId + '/' + stepId] || []).length)
    };
    const waitAcct = n => { if (window.LTAccount) { LTAccount.ready.then(() => { sync(); LTAccount.onChange(sync); }); } else if (n < 100) setTimeout(() => waitAcct(n + 1), 100); };
    waitAcct(0);
    return api;
  }
  window.LTNotes = {mount, docxText};
})();
