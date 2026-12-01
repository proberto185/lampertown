// Teacher's own notes for presenter mode: "My lesson notes" (upload a Word or text file, or paste) and "My note for this step".
// Saved on this device only, in localStorage key lt-notes-<piece>:
//   {lessons: {lessonId: {text, file}}, steps: {"lessonId/stepId": text}}
// "Save my notes to a file" / "Open a saved notes file" move them to another computer.
// Usage: const notes = LTNotes.mount({piece, title, lessonBox, stepBox, onSteps});
//        notes.set(lessonId, lessonTitle, stepId);   notes.has(lessonId, stepId) → bool
(() => {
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
.ltn .fn{font-size:12px;color:#6f5a3a;margin-top:6px}`;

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

  function mount({piece, title, lessonBox, stepBox, onSteps}) {
    if (!document.getElementById('ltn-css')) { const s = document.createElement('style'); s.id = 'ltn-css'; s.textContent = CSS; document.head.appendChild(s); }
    const KEY = 'lt-notes-' + piece;
    let N = {lessons: {}, steps: {}};
    try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); N.lessons = o.lessons || {}; N.steps = o.steps || {}; } catch (e) {}
    let L = '', LT = '', S = '', editing = false, findQ = '';
    lessonBox.classList.add('ltn'); stepBox.classList.add('ltn');
    lessonBox.innerHTML = `<h3>My lesson notes <em class="lt"></em> <span class="saved">Saved on this device</span></h3>
      <p class="empty">Bring the notes you already teach from. Upload a Word file (.docx) or a text file, or paste them in. They stay on this device and sit here while you teach this lesson.</p>
      <div class="lesson"></div><div class="fn"></div>
      <div class="row"><button class="mb pri" data-a="up">Upload notes</button><button class="mb" data-a="edit">Paste or edit</button><button class="mb" data-a="find" hidden>Find in notes</button>
        <button class="mb" data-a="export">Save my notes to a file</button><button class="mb" data-a="import">Open a saved notes file</button><button class="mb" data-a="clear" hidden>Clear</button></div>
      <input type="file" class="fup" accept=".docx,.txt,.md,text/plain" hidden><input type="file" class="fin" accept=".json,application/json" hidden>`;
    stepBox.innerHTML = `<h3>My note for this step <span class="saved">Saved</span></h3>
      <textarea placeholder="Anything you want to say or remember at this step: a story of your own, a name to call on, a question for your group."></textarea>`;
    const q = (box, s) => box.querySelector(s), btn = a => q(lessonBox, `[data-a="${a}"]`);
    const flash = el => { el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1400); };
    const save = which => { try { localStorage.setItem(KEY, JSON.stringify(N)); if (which) flash(q(which, '.saved')); }
      catch (e) { alert('These notes are too large to save on this device. Try a shorter file, or paste just the parts you need.'); } };
    const cur = () => N.lessons[L] || {text: '', file: ''};
    function paint() {
      const c = cur(), has = !!c.text.trim();
      q(lessonBox, '.lt').textContent = LT ? `· ${LT}` : '';
      q(lessonBox, '.empty').hidden = has || editing; btn('clear').hidden = !has; btn('find').hidden = !has || editing;
      q(lessonBox, '.fn').textContent = has && c.file ? `From ${c.file}` : '';
      if (editing) return;
      let h = esc(c.text);
      if (findQ) { const r = esc(findQ).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); h = h.replace(new RegExp(r, 'gi'), m => `<mark>${m}</mark>`); }
      q(lessonBox, '.lesson').innerHTML = h;
      const m = q(lessonBox, '.lesson mark'); if (m) q(lessonBox, '.lesson').scrollTop = m.offsetTop - 40;
    }
    const setText = (text, file) => { if (text.trim()) N.lessons[L] = {text, file: file || ''}; else delete N.lessons[L]; };
    function stopEdit() { editing = false; btn('edit').textContent = 'Paste or edit'; paint(); }
    btn('edit').onclick = () => {
      if (editing) { save(lessonBox); stopEdit(); return; }
      editing = true; btn('edit').textContent = 'Done';
      q(lessonBox, '.lesson').innerHTML = '<textarea class="ed" aria-label="My lesson notes"></textarea>';
      const t = q(lessonBox, '.lesson textarea'); t.value = cur().text; t.oninput = () => { setText(t.value, cur().file); save(); }; t.focus(); paint();
    };
    btn('find').onclick = () => { const v = prompt('Find in your notes:', findQ); if (v !== null) { findQ = v.trim(); paint(); } };
    btn('clear').onclick = () => { if (confirm('Clear your notes for this lesson from this device? Your notes on each step stay.')) { setText(''); save(lessonBox); paint(); } };
    btn('up').onclick = () => q(lessonBox, '.fup').click();
    q(lessonBox, '.fup').onchange = async e => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      try {
        const text = /\.docx$/i.test(f.name) ? await docxText(f) : await f.text();
        if (!text.trim()) throw new Error('empty');
        if (cur().text.trim() && !confirm('Replace the notes you already have for this lesson?')) return;
        setText(text.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim(), f.name); save(lessonBox); stopEdit();
      } catch (err) { alert(/\.pdf$/i.test(f.name) ? 'PDFs can’t be read here yet. Open the PDF, copy the text, and use Paste or edit.' : 'That file couldn’t be read. Try a Word (.docx) or text file, or paste your notes in.'); }
    };
    btn('export').onclick = () => {
      const data = {kind: 'lampertown-notes', piece, saved: new Date().toISOString(), lessons: N.lessons, steps: N.steps};
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
      a.download = `Lampertown - ${title} - my notes.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    btn('import').onclick = () => q(lessonBox, '.fin').click();
    q(lessonBox, '.fin').onchange = async e => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      try { const d = JSON.parse(await f.text()); if (d.kind !== 'lampertown-notes') throw 0;
        if (d.piece && d.piece !== piece && !confirm('This notes file is from a different Lampertown story. Open it here anyway?')) return;
        if ((Object.keys(N.lessons).length || Object.keys(N.steps).length) && !confirm('Replace the notes on this device with the ones in this file?')) return;
        N = {lessons: d.lessons || {}, steps: d.steps || {}}; save(lessonBox); stopEdit(); api.set(L, LT, S, true); if (onSteps) onSteps();
      } catch (err) { alert('That isn’t a Lampertown notes file. To bring in notes you wrote elsewhere, use Upload notes.'); }
    };
    const ta = q(stepBox, 'textarea');
    ta.oninput = () => { const k = L + '/' + S, v = ta.value; if (v.trim()) N.steps[k] = v; else delete N.steps[k]; save(stepBox); if (onSteps) onSteps(); };
    const api = {
      set(lessonId, lessonTitle, stepId, force) {
        const lessonChanged = lessonId !== L; L = lessonId; LT = lessonTitle || ''; S = stepId;
        if (lessonChanged) { findQ = ''; if (editing) stopEdit(); }
        if (force || document.activeElement !== ta || ta.dataset.k !== L + '/' + S) { ta.value = N.steps[L + '/' + S] || ''; ta.dataset.k = L + '/' + S; }
        if (lessonChanged || force) paint();
      },
      has: (lessonId, stepId) => !!N.steps[lessonId + '/' + stepId]
    };
    return api;
  }
  window.LTNotes = {mount};
})();
