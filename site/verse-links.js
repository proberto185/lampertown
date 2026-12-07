/* Lampertown: turn every Scripture reference on a page into a link to Bible Gateway (KJV).
   Add <script src="../verse-links.js"></script> after the page's own scripts. It links references
   inside <main> (and a footer outside it), and keeps watching, so text drawn later is linked too.
   Matches full book names only: "Luke 1:26–38", "Luke 1:31, 37–38", "Revelation 2–3", "John 4", "1 Kings 16:31". */
(function () {
  const BOOKS = 'Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|[12] Samuel|[12] Kings|[12] Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|[123] John|John|Acts|Romans|[12] Corinthians|Galatians|Ephesians|Philippians|Colossians|[12] Thessalonians|[12] Timothy|Titus|Philemon|Hebrews|James|[12] Peter|Jude|Revelation';
  const RANGE = '\\d{1,3}(?::\\d{1,3})?(?:[–-]\\d{1,3}(?::\\d{1,3})?)?';
  const LIST = '(?:,\\s?\\d{1,3}(?:[–-]\\d{1,3})?(?!\\s?[A-Z]|\\d))*';
  // "Genesis 16; 21:14–19": more chapter:verse parts after a semicolon belong to the same book
  const RE = new RegExp('(?<![\\w])(' + BOOKS + ') ' + RANGE + LIST + '(?:;\\s?\\d{1,3}:\\d{1,3}(?:[–-]\\d{1,3}(?::\\d{1,3})?)?' + LIST + ')*(?![\\w:])', 'g');
  const url = r => { const book = r.match(new RegExp('^(' + BOOKS + ')'))[0];
    const q = r.split(/;\s*/).map((p, i) => i ? book + ' ' + p : p).join('; ');
    return 'https://www.biblegateway.com/passage/?search=' + encodeURIComponent(q.replace(/–/g, '-').replace(/,\s*/g, ',')) + '&version=KJV'; };
  const SKIP = /^(A|SCRIPT|STYLE|BUTTON|TEXTAREA|INPUT|SELECT|OPTION|svg|SVG)$/;

  const css = document.createElement('style');
  css.textContent = 'a.vref{color:inherit;text-decoration:underline;text-decoration-style:dotted;text-decoration-color:rgba(232,195,124,.75);text-underline-offset:3px;cursor:pointer;pointer-events:auto}' +
    'a.vref:hover,a.vref:focus-visible{text-decoration-style:solid;text-decoration-color:currentColor}';
  document.head.appendChild(css);

  function run(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => {
      for (let e = n.parentElement; e && e !== root.parentElement; e = e.parentElement) if (SKIP.test(e.tagName)) return NodeFilter.FILTER_REJECT;
      RE.lastIndex = 0; return RE.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }});
    const hits = []; while (w.nextNode()) hits.push(w.currentNode);
    hits.forEach(n => {
      const f = document.createDocumentFragment(); let last = 0, m; RE.lastIndex = 0;
      while ((m = RE.exec(n.data))) {
        f.append(n.data.slice(last, m.index));
        const a = document.createElement('a'); a.className = 'vref'; a.href = url(m[0]); a.target = '_blank'; a.rel = 'noopener';
        a.title = 'Read ' + m[0] + ' (KJV) on Bible Gateway'; a.textContent = m[0];
        ['click', 'pointerdown', 'mousedown', 'touchstart'].forEach(t => a.addEventListener(t, e => e.stopPropagation(), {passive: true}));
        f.append(a); last = m.index + m[0].length;
      }
      f.append(n.data.slice(last)); n.replaceWith(f);
    });
  }
  const start = () => {
    const roots = [...document.querySelectorAll('main, body > footer')];
    let q = 0; const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; roots.forEach(run); }); };
    roots.forEach(r => { run(r); new MutationObserver(later).observe(r, {childList: true, subtree: true, characterData: true}); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
