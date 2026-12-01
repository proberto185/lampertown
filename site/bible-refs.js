// Lampertown: reading Scripture references out of ordinary text.
// BibleRefs.find(text)  → [{book, b, c1, v1, c2, v2, text, index}]  (b = book number 1–66; v1/v2 null = whole chapter)
// BibleRefs.overlap(a, b) → true when two references share any verse (a whole chapter overlaps every verse in it)
// Understands "John 3:16", "Jn 3:16-18", "1 Cor. 13:4–7", "First Corinthians 13", "Ps 23", "Acts 13:4–14:28",
// "Romans 8:28, 31; 12:1" and "Genesis 1–3". Works in the browser and in Node.
(function (root) {
  const BOOKS = [
    ['Genesis', 'gen ge gn'], ['Exodus', 'exod exo ex'], ['Leviticus', 'lev le lv'], ['Numbers', 'num nu nm nb'], ['Deuteronomy', 'deut deu dt'],
    ['Joshua', 'josh jos'], ['Judges', 'judg jdg jg'], ['Ruth', 'ru rth'], ['1 Samuel', '1 sam 1 sa 1sam 1sa'], ['2 Samuel', '2 sam 2 sa 2sam 2sa'],
    ['1 Kings', '1 kgs 1 ki 1kgs 1ki'], ['2 Kings', '2 kgs 2 ki 2kgs 2ki'], ['1 Chronicles', '1 chron 1 chr 1 ch 1chr'], ['2 Chronicles', '2 chron 2 chr 2 ch 2chr'],
    ['Ezra', 'ezr'], ['Nehemiah', 'neh ne'], ['Esther', 'esth est es'], ['Job', 'jb'], ['Psalms', 'psalm pss psa ps'], ['Proverbs', 'prov pro prv pr'],
    ['Ecclesiastes', 'eccles eccl ecc qoh'], ['Song of Solomon', 'song of songs song sos canticles'], ['Isaiah', 'isa is'], ['Jeremiah', 'jer je'],
    ['Lamentations', 'lam la'], ['Ezekiel', 'ezek eze ezk'], ['Daniel', 'dan da dn'], ['Hosea', 'hos ho'], ['Joel', 'jl'], ['Amos', 'am'], ['Obadiah', 'obad ob'],
    ['Jonah', 'jon jnh'], ['Micah', 'mic mi'], ['Nahum', 'nah na'], ['Habakkuk', 'hab hb'], ['Zephaniah', 'zeph zep zp'], ['Haggai', 'hag hg'],
    ['Zechariah', 'zech zec zc'], ['Malachi', 'mal ml'], ['Matthew', 'matt mat mt'], ['Mark', 'mrk mk mr'], ['Luke', 'luk lk'], ['John', 'jhn jn'],
    ['Acts', 'act ac'], ['Romans', 'rom ro rm'], ['1 Corinthians', '1 cor 1 co 1cor'], ['2 Corinthians', '2 cor 2 co 2cor'], ['Galatians', 'gal ga'],
    ['Ephesians', 'eph ephes'], ['Philippians', 'phil php pp'], ['Colossians', 'col co'], ['1 Thessalonians', '1 thess 1 thes 1 th 1thess'],
    ['2 Thessalonians', '2 thess 2 thes 2 th 2thess'], ['1 Timothy', '1 tim 1 ti 1tim'], ['2 Timothy', '2 tim 2 ti 2tim'], ['Titus', 'tit ti'],
    ['Philemon', 'philem phm pm'], ['Hebrews', 'heb'], ['James', 'jas jm'], ['1 Peter', '1 pet 1 pe 1pet 1pt'], ['2 Peter', '2 pet 2 pe 2pet 2pt'],
    ['1 John', '1 jn 1 jhn 1jn 1jo'], ['2 John', '2 jn 2 jhn 2jn 2jo'], ['3 John', '3 jn 3 jhn 3jn 3jo'], ['Jude', 'jud jd'], ['Revelation', 'rev re rv revelations']
  ];
  const ORD = {first: '1', second: '2', third: '3', i: '1', ii: '2', iii: '3', '1st': '1', '2nd': '2', '3rd': '3'};
  const NAME = {};
  const key = s => s.toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();
  BOOKS.forEach(([n, alts], i) => {
    NAME[key(n)] = i + 1;
    alts.split(' ').reduce((acc, w) => { // aliases are space-separated; "1 sam" is two tokens, so rejoin a leading number
      if (/^[123]$/.test(w)) acc.push(w); else if (acc.length && /^[123]$/.test(acc[acc.length - 1])) acc[acc.length - 1] += ' ' + w; else acc.push(w); return acc;
    }, []).forEach(a => { NAME[key(a)] = i + 1; });
    const m = /^([123]) (.+)$/.exec(n); if (m) NAME[key(m[1] + m[2])] = i + 1;
  });
  NAME['psalm'] = 19; NAME['song of songs'] = 22;
  // the second half of numbered books ("corinthians", "sam"), only used after "First", "2nd", "II" and so on
  const TAIL = new Set(Object.keys(NAME).filter(n => /^[123] /.test(n)).map(n => n.slice(2)));
  // names longest first, so "1 John" wins over "John"
  const names = [...new Set([...Object.keys(NAME), ...TAIL])].sort((a, b) => b.length - a.length).map(n => n.replace(/ /g, '\\s*').replace(/^([123])/, '$1'));
  const ordPre = '(?:(first|second|third|1st|2nd|3rd|iii|ii|i)\\s+)?';
  const RE = new RegExp(`\\b${ordPre}(${names.join('|')})\\.?\\s*(\\d{1,3})(?:\\s*[:.]\\s*(\\d{1,3}))?((?:\\s*[-–—]\\s*\\d{1,3}(?:\\s*[:.]\\s*\\d{1,3})?)?(?:\\s*[,;]\\s*(?!\\s*(?:${ordPre})?(?:${names.join('|')})\\b)\\d{1,3}(?:\\s*[:.]\\s*\\d{1,3})?(?:\\s*[-–—]\\s*\\d{1,3}(?:\\s*[:.]\\s*\\d{1,3})?)?)*)`, 'gi');
  // single-chapter books: "Jude 3" means verse 3
  const ONE = new Set([31, 57, 63, 64, 65]);
  // words that look like books but usually aren't in ordinary writing, unless a chapter follows
  const WEAK = new Set(['am', 'is', 'la', 'ac', 'co', 'pr', 'mi', 'na', 'ti', 're', 'es', 'ho', 'da', 'ge', 'ex', 'jl', 'pp', 'pm', 'rm', 'ro', 'ru', 'tit', 'act', 'job', 'jb', 'song', 'mark', 'nah', 'heb', 'dan', 'pro', 'mal']);

  function find(text) {
    const out = []; let m; RE.lastIndex = 0;
    while ((m = RE.exec(text))) {
      const ordWord = m[1] ? ORD[m[1].toLowerCase()] : '', bookTxt = key(m[2]);
      let b = NAME[(ordWord ? ordWord + ' ' : '') + bookTxt] || NAME[bookTxt.replace(/^([123])(\S)/, '$1 $2')];
      if (!b && TAIL.has(bookTxt)) continue; // "Corinthians 13" without a number in front: unclear which letter
      if (!b) continue;
      // ordinary words ("am 3", "is 5", "Mark 2" as a name) need a verse to count, except clear book names
      const lower = m[2][0] === m[2][0].toLowerCase();
      if (WEAK.has(bookTxt.replace(/\s/g, '')) && lower && !m[4]) continue;
      if (/^(am|is|la|co|ac|pr|mi|ti|re|es|ho|da|ge|ex|na)$/i.test(m[2]) && lower) continue; // lower-case "is 3:4" is not Isaiah
      const book = BOOKS[b - 1][0];
      const first = ONE.has(b) && !m[4] ? {c: 1, v: +m[3]} : {c: +m[3], v: m[4] ? +m[4] : null};
      const add = (c1, v1, c2, v2) => out.push({book, b, c1, v1, c2: c2 == null ? c1 : c2, v2: v2 == null ? v1 : v2, text: m[0].trim(), index: m.index});
      // the rest: "-7", "–14:28", ", 31", "; 12:1-3"
      const rest = m[5] || ''; let cur = first, lastC = first.c, pend = null;
      const parts = rest.match(/[-–—,;]\s*\d{1,3}(?:\s*[:.]\s*\d{1,3})?/g) || [];
      const startHas = first.v != null;
      let start = first;
      const flush = (s, e) => add(s.c, s.v, e ? e.c : null, e ? e.v : null);
      let open = start;
      for (const p of parts) {
        const sep = p[0], nums = p.slice(1).match(/\d{1,3}/g).map(Number), hasColon = /[:.]/.test(p.slice(1));
        let pt;
        if (hasColon) pt = {c: nums[0], v: nums[1]};
        else if (sep === ';') pt = {c: nums[0], v: null};
        else pt = (open && open.v != null) || (startHas && sep === ',') ? {c: lastC, v: nums[0]} : {c: nums[0], v: null};
        if (/[-–—]/.test(sep)) { if (open) { flush(open, pt.v == null && open.v != null ? {c: pt.c, v: 999} : pt); open = null; } }
        else { if (open) flush(open); open = pt; }
        lastC = pt.c;
      }
      if (open) flush(open);
    }
    // whole chapters read as every verse
    return out.map(r => r.v1 == null ? {...r, v1: 1, v2: 999, whole: true} : r);
  }
  const code = (c, v) => c * 1000 + v;
  const overlap = (a, b) => a.b === b.b && code(a.c1, a.v1) <= code(b.c2, b.v2) && code(b.c1, b.v1) <= code(a.c2, a.v2);
  const label = r => r.whole ? `${r.book} ${r.c1}${r.c2 !== r.c1 ? '–' + r.c2 : ''}` : `${r.book} ${r.c1}:${r.v1}${r.c2 !== r.c1 ? '–' + r.c2 + ':' + r.v2 : r.v2 !== r.v1 ? '–' + r.v2 : ''}`;
  const api = {find, overlap, label, BOOKS: BOOKS.map(x => x[0])};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BibleRefs = api;
})(typeof window !== 'undefined' ? window : globalThis);
