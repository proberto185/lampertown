/* The Tabernacle: the Walk, the Blueprint and A Priest's Year.
   Every measurement comes from Exodus 25-40 (KJV). Positions on the 3200 x 1800 paintings are Chip's manifest. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const rm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = 'town/tabernacle/';
  const W = 3200, H = 1800, P = (v, t) => (v / t * 100).toFixed(3) + '%';
  const BX = {"altar_fire_1": [1210, 915, 766, 254], "altar_fire_2": [1206, 955, 774, 214], "altar_fire_3": [1207, 978, 779, 189], "altar_fire_4": [1206, 939, 787, 228], "altar_smoke": [1543, 266, 421, 882], "cloud_pillar": [1432, 79, 326, 836], "gate_hanging": [1051, 1007, 1097, 266], "gate_lifted": [1051, 1006, 1097, 266], "glory": [1010, 116, 1158, 1095], "incense_cloud": [1125, 596, 950, 701], "incense_smoke": [1497, 334, 195, 699], "lamp_flames_1": [578, 854, 569, 58], "lamp_flames_2": [579, 851, 567, 59], "lamp_flames_3": [576, 859, 573, 53], "lamp_flames_4": [578, 845, 569, 66], "lamp_glow": [0, 0, 2514, 1800], "vail_torn_left": [1124, 379, 273, 777], "vail_torn_right": [1740, 380, 291, 776], "vail_whole": [1124, 380, 907, 776], "worshipper": [596, 1083, 414, 654]};
  const at = n => { const b = BX[n]; return `left:${P(b[0], W)};top:${P(b[1], H)};width:${P(b[2], W)};height:${P(b[3], H)}`; };
  const box = b => `left:${P(b[0], W)};top:${P(b[1], H)};width:${P(b[2] - b[0], W)};height:${P(b[3] - b[1], H)}`;

  // ---------------- the Walk: stations ----------------
  const ST = [
    {id: 'camp', scene: 'camp', name: 'The camp of Israel', kicker: 'Before you go in', hot: [1196, 794, 1985, 1402],
      verse: ['And let them make me a sanctuary; that I may dwell among them.', 'Exodus 25:8'],
      intro: 'The tabernacle stood in the middle of the camp. The Levites camped in an inner ring around it, and the twelve tribes camped outside them, three on each side (Numbers 2:2, 17). The cloud of the LORD rested on it by day, and fire by night (Exodus 40:38).',
      next: 'Come down to the gate'},
    {id: 'gate', scene: 'outside', name: 'The gate', icon: 'gate', hot: [1046, 1010, 2157, 1269],
      verse: ['And for the gate of the court shall be an hanging of twenty cubits, of blue, and purple, and scarlet, and fine twined linen, wrought with needlework.', 'Exodus 27:16'],
      size: '20 cubits wide, 5 high (30 × 7½ ft)', made: 'Needlework of blue, purple and scarlet on fine linen, hung on four pillars', where: 'The middle of the east side. The only way in.',
      priest: 'Every worshipper came in here, bringing an offering "at the door of the tabernacle of the congregation before the LORD" (Leviticus 1:3).',
      common: 'There was one way in. Many teachers connect it with Jesus’ words, "I am the door" and "I am the way" (John 10:9; 14:6).',
      ask: 'Why do you think God gave the court only one entrance?', refs: 'Exodus 27:9–18; 38:9–20', next: 'Enter the gate'},
    {id: 'altar', scene: 'court', name: 'The brazen altar', icon: 'altar', hot: [1143, 995, 2048, 1668],
      verse: ['And thou shalt make an altar of shittim wood, five cubits long, and five cubits broad; the altar shall be foursquare: and the height thereof shall be three cubits.', 'Exodus 27:1'],
      size: '5 × 5 cubits, 3 high (7½ × 7½ ft, 4½ ft high)', made: 'Shittim wood overlaid with brass, a horn on each corner, a brass grate, brass pans, shovels, basons, fleshhooks and firepans', where: 'Just inside the gate, by the door of the tent (Exodus 40:6, 29)',
      priest: 'Offerings were burned here, and the fire was never to go out (Leviticus 6:13). A lamb was offered every morning and every evening (Exodus 29:38–39).',
      nt: '"We have an altar." Jesus "suffered without the gate" to sanctify the people with his own blood (Hebrews 13:10–12). He is "the Lamb of God, which taketh away the sin of the world" (John 1:29).',
      common: 'Brass stands for judgment. The first thing a worshipper met was the place where sin was dealt with.',
      ask: 'Why did the way to God begin with a sacrifice?', refs: 'Exodus 27:1–8; 38:1–7; Leviticus 1; 6:13'},
    {id: 'laver', scene: 'court', name: 'The laver', icon: 'laver', hot: [1437, 823, 1774, 1044],
      verse: ['Thou shalt also make a laver of brass, and his foot also of brass, to wash withal: and thou shalt put it between the tabernacle of the congregation and the altar, and thou shalt put water therein.', 'Exodus 30:18'],
      size: 'Not given in Scripture', made: 'Brass, with a brass foot, made from "the lookingglasses of the women" (Exodus 38:8)', where: 'Between the altar and the tent',
      priest: 'Aaron and his sons washed their hands and feet here before going into the tent or serving at the altar, "that they die not" (Exodus 30:19–21).',
      nt: '"Let us draw near with a true heart… having our hearts sprinkled from an evil conscience, and our bodies washed with pure water" (Hebrews 10:22).',
      common: 'Cleansing comes after the sacrifice and before service. A basin made of mirrors shows us ourselves.',
      ask: 'What does it mean to come to God washed?', refs: 'Exodus 30:17–21; 38:8; 40:30–32'},
    {id: 'door', scene: 'court', name: 'The door of the tent', icon: 'door', hot: [1290, 277, 1927, 771],
      verse: ['And thou shalt make an hanging for the door of the tent, of blue, and purple, and scarlet, and fine twined linen, wrought with needlework.', 'Exodus 26:36'],
      size: 'The width of the tent, about 10 cubits (worked out)', made: 'Needlework hanging on five pillars of shittim wood overlaid with gold, with gold hooks, on five sockets of brass (Exodus 26:37)', where: 'The east end of the tent',
      priest: 'Only priests went through this door, to tend the lamps, the bread and the incense.',
      nt: '"The priests went always into the first tabernacle, accomplishing the service of God" (Hebrews 9:6).',
      common: 'Outside the door almost everything is brass. Inside, everything is gold.',
      ask: 'What changes as you get closer to God’s presence?', refs: 'Exodus 26:36–37; 36:37–38', next: 'Go inside'},
    {id: 'table', scene: 'holy', name: 'The table of shewbread', icon: 'table', hot: [2056, 939, 2630, 1668],
      verse: ['And thou shalt set upon the table shewbread before me alway.', 'Exodus 25:30'],
      size: '2 × 1 cubits, 1½ high (3 × 1½ ft, 2¼ ft high)', made: 'Shittim wood overlaid with pure gold, a crown of gold, a border a handbreadth wide, four rings and staves; dishes, spoons, covers and bowls of pure gold', where: 'The north side of the Holy Place (Exodus 26:35)',
      priest: 'Twelve loaves in two rows, with pure frankincense on each row, renewed every sabbath. The priests ate the old bread in the holy place (Leviticus 24:5–9).',
      common: 'Twelve loaves for twelve tribes, always before God. Many connect it with Jesus: "I am the bread of life" (John 6:35).',
      ask: 'Why do you think there was one loaf for every tribe?', refs: 'Exodus 25:23–30; 37:10–16; Leviticus 24:5–9'},
    {id: 'lampstand', scene: 'holy', name: 'The lampstand', icon: 'lampstand', hot: [503, 884, 1143, 1641],
      verse: ['And thou shalt make a candlestick of pure gold: of beaten work shall the candlestick be made.', 'Exodus 25:31'],
      size: 'Not given. Made from one talent of pure gold, about 75 lb (Exodus 25:39)', made: 'One piece of beaten gold: a shaft and six branches, 22 cups shaped like almonds, each with a knop and a flower, and seven lamps', where: 'The south side of the Holy Place, across from the table (Exodus 26:35)',
      priest: 'Fed with "pure oil olive beaten for the light", the lamps burned from evening to morning. The priest dressed them every morning and lit them every evening (Exodus 27:20–21; 30:7–8).',
      common: 'The only light in the room. Many connect it with "I am the light of the world" (John 8:12).',
      ask: 'Where does the light in your life come from?', refs: 'Exodus 25:31–40; 27:20–21; 37:17–24'},
    {id: 'incense', scene: 'holy', name: 'The altar of incense', icon: 'incense', hot: [1476, 991, 1686, 1396],
      verse: ['And Aaron shall burn thereon sweet incense every morning: when he dresseth the lamps, he shall burn incense upon it.', 'Exodus 30:7'],
      size: '1 × 1 cubit, 2 high (1½ × 1½ ft, 3 ft high)', made: 'Shittim wood overlaid with pure gold, with horns, a crown of gold, two rings and staves', where: '"Before the vail that is by the ark of the testimony" (Exodus 30:6)',
      priest: 'Incense every morning and evening, made only to God’s recipe: stacte, onycha, galbanum and frankincense (Exodus 30:34). Once a year its horns received the blood of atonement (30:10).',
      nt: 'Golden vials "full of odours, which are the prayers of saints" (Revelation 5:8), and incense offered "with the prayers of all saints upon the golden altar" (Revelation 8:3).',
      common: 'The altar nearest to God’s presence was the altar of prayer.',
      ask: 'What would you like to pray about together tonight?', refs: 'Exodus 30:1–10, 34–38; 37:25–29'},
    {id: 'vail', scene: 'holy', name: 'The vail', icon: 'vail', hot: [1110, 381, 2042, 1155],
      verse: ['And the vail shall divide unto you between the holy place and the most holy.', 'Exodus 26:33'],
      size: 'The width and height of the room, 10 × 10 cubits (worked out)', made: 'Blue, purple, scarlet and fine twined linen, cunning work with cherubim, on four pillars of shittim wood overlaid with gold, on silver sockets (Exodus 26:31–32)', where: 'Between the Holy Place and the Most Holy Place',
      priest: 'No one went past it except the high priest, alone, once a year, "not without blood" (Hebrews 9:7).',
      nt: '"The way into the holiest of all was not yet made manifest, while as the first tabernacle was yet standing" (Hebrews 9:8).',
      ask: 'How would it feel to stand here and know you could go no farther?', refs: 'Exodus 26:31–33; 36:35–36', next: 'What changed?'},
    {id: 'ark', scene: 'most', name: 'The ark and the mercy seat', icon: 'ark', hot: [1039, 1136, 2101, 1767],
      verse: ['And there I will meet with thee, and I will commune with thee from above the mercy seat, from between the two cherubims.', 'Exodus 25:22'],
      size: '2½ × 1½ cubits, 1½ high (3¾ × 2¼ ft, 2¼ ft high)', made: 'Shittim wood overlaid with pure gold within and without; a mercy seat of pure gold with two cherubim of beaten gold; four rings and two staves never taken out', where: 'The Most Holy Place, a cube of 10 cubits (worked out)',
      priest: 'Once a year, on the Day of Atonement, the high priest brought incense and blood and sprinkled it on the mercy seat and before it seven times (Leviticus 16:12–15).',
      nt: 'Christ, "by his own blood… entered in once into the holy place, having obtained eternal redemption for us" (Hebrews 9:12). Hebrews calls the mercy seat the hilastērion (9:5); Paul uses the same word for Christ, "a propitiation" (Romans 3:25).',
      common: 'Under the mercy seat lay the broken law; over it, the blood. Mercy covers the law.',
      ask: 'What does it mean that God meets us at a mercy seat?', refs: 'Exodus 25:10–22; 37:1–9; Leviticus 16; Hebrews 9:4–5'}
  ];
  const SHORT = {gate: 'Gate', altar: 'Altar', laver: 'Laver', door: 'Door', table: 'Table', lampstand: 'Lampstand', incense: 'Incense', vail: 'Vail', ark: 'Ark'};
  const byId = Object.fromEntries(ST.map(s => [s.id, s]));
  const SCENES = {
    camp: {bg: 'camp_above', alt: 'The camp of Israel from above, the tribes in four great blocks around the tabernacle, with the pillar of cloud over it and Mount Sinai behind', layers: [['cloud_pillar', 'tbcloud']]},
    outside: {bg: 'outside_fence', alt: 'Outside the white linen fence of the court, facing the gate on the east side; a man leads a lamb toward it', layers: [['gate_lifted', 'tbgo'], ['gate_hanging', 'tbgc'], ['worshipper', '']]},
    court: {bg: 'court', alt: 'Inside the court: the bronze altar with its fire, the laver behind it, and the tent of meeting with its door hanging', layers: [['altar_smoke', 'tbsmoke'], ['altar_fire_1', 'tbfire f1'], ['altar_fire_2', 'tbfire f2'], ['altar_fire_3', 'tbfire f3'], ['altar_fire_4', 'tbfire f4']]},
    holy: {bg: 'holy_place', alt: 'The Holy Place: gold walls, a ceiling of linen woven with cherubim, the lampstand on the left, the table of shewbread on the right, and the altar of incense before the vail', layers: [['lamp_glow', 'tbglow'], ['vail_whole', 'tbvw'], ['vail_torn_left', 'tbvl'], ['vail_torn_right', 'tbvr'], ['incense_smoke', 'tbsmoke'], ['lamp_flames_1', 'tbflame f1'], ['lamp_flames_2', 'tbflame f2'], ['lamp_flames_3', 'tbflame f3'], ['lamp_flames_4', 'tbflame f4']]},
    most: {bg: 'most_holy', alt: 'The Most Holy Place: the ark of the covenant with two golden cherubim on the mercy seat, lit only by the glory between them', layers: [['glory', 'tbglory'], ['incense_cloud', 'tbcloudin']]}
  };
  const ICONS = ST.filter(s => s.icon);

  // ---------------- state ----------------
  let curScene = '', tranT = 0, built = false, mode = 'walk', si = 0, torn = false, atone = false, frameT = 0, frame = 0;
  const KEY = 'lt-tabernacle';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({si})); } catch (e) {} };
  const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o.si | 0; } catch (e) { return 0; } };

  // the seven lamps of the lampstand: living flames (flame.js) where the browser can draw them, else the four painted frames
  const LIVE = !!(window.LampFlame && window.LampFlame.ok);
  const LAMPS = [14.5, 85.5, 157.5, 229.5, 300.5, 370.5, 439.5].map((c, i) => {
    const cx = 578 + c * 569 / 455, base = 854 + [37, 36, 36, 35, 33, 33, 34][i] * 58 / 46, h = 46, w = 30;
    return `<div class="L flame tblamp" style="left:${P(cx - w / 2, W)};top:${P(base + h * .1 - h, H)};width:${P(w, W)};height:${P(h, H)}"></div>`;
  }).join('');
  function build() {
    if (built) return; built = true;
    const scenes = Object.entries(SCENES).map(([k, s]) => `<div class="tbscene" data-scene="${k}" hidden>
        <img class="L" src="${A}${s.bg}.webp" alt="${esc(s.alt)}" style="left:0;top:0;width:100%;height:100%">
        ${s.layers.filter(([n]) => !(LIVE && n.startsWith('lamp_flames'))).map(([n, c]) => `<img class="L ${c}" src="${A}${n}.webp" alt="" style="${at(n)}">`).join('')}
        ${LIVE && s.bg === 'holy_place' ? LAMPS : ''}
      </div>`).join('');
    const hots = ST.map(s => `<button type="button" class="tbhot" data-st="${s.id}" style="${box(s.hot)}" aria-label="${esc(s.name)}" hidden></button>`).join('');
    $('#tb').innerHTML = `
      <div class="tbmodes" role="tablist" aria-label="Ways to explore the tabernacle">
        <button type="button" role="tab" data-mode="walk">The Walk</button>
        <button type="button" role="tab" data-mode="blueprint">The Blueprint</button>
        <button type="button" role="tab" data-mode="year">A Priest’s Year</button>
        <a class="tbpres" id="tbPres" hidden href="present.html?p=tabernacle" target="_blank" rel="noopener" title="Teach the Tabernacle to a class on a TV or projector, with your own notes">Present to a class ›</a>
      </div>
      <div class="tbwrap" id="tbWalk">
        <div class="tst" id="tbst"><div class="tbcam"><div class="tbzoom" id="tbZoom">${scenes}${hots}</div></div>
          <div class="room-title tbtitle"><div class="crumb chip-crumb"><a href="#home">Home</a><i>&rsaquo;</i><a href="#garden">Follow a study</a><i>&rsaquo;</i>The Tabernacle Study</div>
            <h2 class="ttl" id="tbTitle">The Tabernacle Study</h2><div class="tbsub" id="tbSub">Walk from the gate to the mercy seat.</div></div>
        </div>
        <div class="tbbar" id="tbBar"><button type="button" class="tbib camp" data-st="camp" aria-label="The camp"><span>Camp</span></button>${ICONS.map(s => `<button type="button" class="tbib" data-st="${s.id}" aria-label="${esc(s.name)}"><img src="${A}icon_${s.icon}.webp" alt=""><b>${esc(SHORT[s.id])}</b></button>`).join('')}</div>
        <div class="tbcard" id="tbCard" aria-live="polite"></div>
      </div>
      <div class="tbwrap" id="tbBlue" hidden></div>
      <div class="tbwrap" id="tbYear" hidden></div>`;
    $('#tb').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { location.hash = b.dataset.mode === 'walk' ? '#tabernacle' : '#tabernacle-' + b.dataset.mode; });
    $('#tb').querySelectorAll('.tbhot, .tbib').forEach(b => b.onclick = () => go(ST.findIndex(s => s.id === b.dataset.st)));
  }

  // ---------------- walk rendering ----------------
  function animate(on) {
    clearInterval(frameT); if (!on || rm()) return;
    frameT = setInterval(() => { frame = (frame + 1) % 4; $('#tbst').dataset.f = frame + 1; }, 170);
  }
  function go(i, opts) {
    si = Math.max(0, Math.min(ST.length - 1, i)); const s = ST[si];
    if (s.id !== 'vail') torn = s.scene === 'most' ? true : false;
    if (s.id !== 'ark') atone = false;
    const st = $('#tbst');
    if (curScene && curScene !== s.scene && !rm()) sceneMove(curScene, s.scene);
    else { clearTimeout(tranT); st.querySelectorAll('.tbscene').forEach(d => { d.hidden = d.dataset.scene !== s.scene; d.classList.remove('tbleaveF', 'tbenterF', 'tbleaveB', 'tbenterB'); }); }
    curScene = s.scene;
    const k = ZOOM[s.id] || 1, cx = (s.hot[0] + s.hot[2]) / 2 / W * 100, cy = (s.hot[1] + s.hot[3]) / 2 / H * 100;
    $('#tbZoom').style.transform = k === 1 ? 'none' : `translate(${((1 - k) * cx).toFixed(2)}%, ${((1 - k) * cy).toFixed(2)}%) scale(${k})`;
    st.querySelectorAll('.tbhot').forEach(h => { const hs = byId[h.dataset.st]; h.hidden = hs.scene !== s.scene; h.classList.toggle('on', h.dataset.st === s.id); });
    st.classList.toggle('torn', torn); st.classList.toggle('atone', atone); st.classList.remove('gateopen');
    st.dataset.f = st.dataset.f || 1;
    $('#tbBar').querySelectorAll('.tbib').forEach(b => { const k = ST.findIndex(x => x.id === b.dataset.st); b.classList.toggle('done', k < si); b.classList.toggle('cur', k === si); });
    $('#tbTitle').textContent = s.id === 'camp' ? 'The Tabernacle Study' : s.name;
    $('#tbSub').textContent = {camp: 'Walk from the gate to the mercy seat.', outside: 'The court of the tabernacle', court: 'The court of the tabernacle', holy: 'The Holy Place', most: 'The Most Holy Place'}[s.scene];
    card(); save();
    // teachers (lampertown.com/teach) get a Present button that opens the lesson for this part of the tent
    const pb = $('#tbPres'); if (pb) { let on = false; try { on = localStorage.getItem('lt-teacher') === '1'; } catch (e) {}
      pb.hidden = !on; pb.href = 'present.html?p=tabernacle#' + ({camp: 'dwell', outside: 'dwell', court: 'court', holy: 'holy', most: 'vail'}[s.scene] || 'dwell') + '/0'; }
    if (!(opts && opts.keepHash)) try { history.replaceState(null, '', '#tabernacle-walk-' + s.id); } catch (e) {}
    animate(true);
  }
  // the camera: moving forward pushes into the place we are walking toward; moving back pulls out of it
  const ORDER = ['camp', 'outside', 'court', 'holy', 'most'];
  const FOC = {camp: [49.7, 74], outside: [50, 63], court: [50, 29], holy: [49, 43]};
  const ZOOM = {gate: 1.05, altar: 1.1, laver: 1.12, door: 1.1, table: 1.08, lampstand: 1.08, incense: 1.12, vail: 1.06, ark: 1.06};
  function sceneMove(a, b) {
    const st = $('#tbst'), A = st.querySelector(`[data-scene="${a}"]`), B = st.querySelector(`[data-scene="${b}"]`), fwd = ORDER.indexOf(b) > ORDER.indexOf(a);
    clearTimeout(tranT);
    st.querySelectorAll('.tbscene').forEach(d => { d.classList.remove('tbleaveF', 'tbenterF', 'tbleaveB', 'tbenterB'); d.style.transformOrigin = ''; d.hidden = d !== A && d !== B; });
    const f = FOC[fwd ? a : b] || [50, 50];
    (fwd ? A : B).style.transformOrigin = `${f[0]}% ${f[1]}%`;
    A.classList.add(fwd ? 'tbleaveF' : 'tbleaveB'); B.classList.add(fwd ? 'tbenterF' : 'tbenterB');
    st.classList.add('moving');
    tranT = setTimeout(() => { A.hidden = true; [A, B].forEach(d => { d.classList.remove('tbleaveF', 'tbenterF', 'tbleaveB', 'tbenterB'); d.style.transformOrigin = ''; }); st.classList.remove('moving'); }, 1250);
  }
  function facts(s) {
    return `<dl class="tbfacts">${s.size ? `<dt>Size</dt><dd>${esc(s.size)}</dd>` : ''}${s.made ? `<dt>Made of</dt><dd>${esc(s.made)}</dd>` : ''}</dl>`;
  }
  function card() {
    const s = ST[si], c = $('#tbCard'), n = ICONS.indexOf(s);
    c.scrollTop = 0; c.classList.toggle('l', s.id === 'table');
    if (s.id === 'vail' && torn) return tornCard();
    if (s.id === 'ark' && atone) return atoneCard();
    const nxt = ST[si + 1];
    c.innerHTML = `<div class="tbhead">${s.icon ? `<img src="${A}icon_${s.icon}.webp" alt="">` : ''}<div><div class="ark">${s.kicker || `Stop ${n + 1} of ${ICONS.length}`}</div><h3>${esc(s.name)}</h3></div></div>
      <p class="arv">“${esc(s.verse[0])}” <cite>${esc(s.verse[1])}</cite></p>
      ${s.intro ? `<p>${esc(s.intro)}</p>` : facts(s)}
      ${s.priest ? `<p><b>The priest’s work:</b> ${esc(s.priest)}</p>` : ''}
      ${s.nt ? `<p class="tbnt"><b>The New Testament says:</b> ${esc(s.nt)}</p>` : ''}
      <p class="arbtns">${si > 0 ? `<button type="button" class="ltbtn sm ghost" id="tbPrev">‹ Back</button>` : ''}
        ${s.id !== 'camp' ? `<button type="button" class="ltbtn sm ghost" id="tbStudy">Study this ›</button>` : ''}
        ${s.id === 'ark' ? `<button type="button" class="ltbtn sm ghost" id="tbInside">Inside the ark ›</button><button type="button" class="ltbtn sm" id="tbAtone">The Day of Atonement ›</button>` : `<button type="button" class="ltbtn sm" id="tbNext">${esc(s.next || (nxt ? 'Next: ' + nxt.name.replace(/^The /, 'the ') : 'Next'))} ›</button>`}</p>
      ${s.id === 'ark' && window.GOSPEL ? GOSPEL.card('tabernacle', 'ark', {small: true}) : ''}`;
    const b = id => c.querySelector('#' + id);
    if (b('tbPrev')) b('tbPrev').onclick = () => go(si - 1);
    if (b('tbStudy')) b('tbStudy').onclick = () => study(s);
    if (b('tbInside')) b('tbInside').onclick = inside;
    if (b('tbAtone')) b('tbAtone').onclick = () => { atone = true; $('#tbst').classList.add('atone'); card(); };
    if (b('tbNext')) b('tbNext').onclick = () => {
      if (s.id === 'gate') { const st = $('#tbst'); st.classList.add('gateopen'); setTimeout(() => go(si + 1), rm() ? 0 : 1100); return; }
      if (s.id === 'vail') return tear();
      go(si + 1);
    };
  }
  function tear() {
    torn = true; const st = $('#tbst'); st.classList.add('torn'); if (!rm()) { st.classList.add('tearing'); setTimeout(() => st.classList.remove('tearing'), 1600); }
    tornCard();
  }
  function tornCard() {
    const c = $('#tbCard');
    c.innerHTML = `<div class="tbhead"><img src="${A}icon_vail.webp" alt=""><div><div class="ark">What changed</div><h3>The veil was torn</h3></div></div>
      <p class="arv">“And, behold, the veil of the temple was rent in twain from the top to the bottom.” <cite>Matthew 27:51</cite></p>
      <p class="arv">“Having therefore, brethren, boldness to enter into the holiest by the blood of Jesus, by a new and living way, which he hath consecrated for us, through the veil, that is to say, his flesh.” <cite>Hebrews 10:19–20</cite></p>
      <p class="tbnote">When Jesus died, it was the veil of the temple in Jerusalem, which had taken the tabernacle’s place, that tore. We show it here on the tabernacle’s vail to teach what it means: the way in is open.</p>
      <p class="arbtns"><button type="button" class="ltbtn sm ghost" id="tbMend">‹ Before</button><button type="button" class="ltbtn sm" id="tbIn">Step inside ›</button></p>`;
    c.querySelector('#tbMend').onclick = () => { torn = false; $('#tbst').classList.remove('torn'); card(); };
    c.querySelector('#tbIn').onclick = () => go(si + 1);
  }
  function atoneCard() {
    const c = $('#tbCard');
    c.innerHTML = `<div class="tbhead"><img src="${A}icon_incense.webp" alt=""><div><div class="ark">Once a year</div><h3>The Day of Atonement</h3></div></div>
      <p class="arv">“And he shall put the incense upon the fire before the LORD, that the cloud of the incense may cover the mercy seat that is upon the testimony, that he die not.” <cite>Leviticus 16:13</cite></p>
      <p>On the tenth day of the seventh month the high priest, in plain linen, came in alone. He sprinkled the blood on the mercy seat and before it seven times, first for himself, then for the people (Leviticus 16:4, 14–15, 29).</p>
      <p class="tbnt"><b>The New Testament says:</b> “But into the second went the high priest alone once every year, not without blood” (Hebrews 9:7). Christ entered “once into the holy place, having obtained eternal redemption for us” (Hebrews 9:12).</p>
      <p class="arbtns"><button type="button" class="ltbtn sm ghost" id="tbAOff">‹ Back to the ark</button><a class="ltbtn sm" href="#tabernacle-year-atonement">Follow the high priest ›</a></p>${window.GOSPEL ? GOSPEL.card('tabernacle', 'ark', {small: true}) : ''}`;
    c.querySelector('#tbAOff').onclick = () => { atone = false; $('#tbst').classList.remove('atone'); card(); };
  }
  function dlg(html) {
    const d = $('#dlg-tab'); d.querySelector('.tbdbody').innerHTML = html;
    d.querySelectorAll('.tbdbody a[href^="#"]').forEach(a => a.addEventListener('click', () => d.close()));
    if (!d.dataset.wired) { d.dataset.wired = 1; d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
    if (!d.open) d.showModal(); d.scrollTop = 0;
  }
  function study(s) {
    dlg(`${s.icon ? `<img class="dlgemb" src="${A}icon_${s.icon}.webp" alt="" style="width:72px;height:72px">` : ''}<h2>${esc(s.name)}</h2>
      <p class="dlgv">“${esc(s.verse[0])}” <cite>${esc(s.verse[1])}</cite></p>
      <table class="tbtab"><tr><th>Size</th><td>${esc(s.size)}</td></tr><tr><th>Made of</th><td>${esc(s.made)}</td></tr><tr><th>Where</th><td>${esc(s.where)}</td></tr></table>
      <h4>The priest’s work</h4><p>${esc(s.priest)}</p>
      ${s.nt ? `<h4>What the New Testament says</h4><p>${esc(s.nt)}</p>` : ''}
      ${s.common ? `<h4>A common reading <span class="tbtag">widely taught, not stated in the text</span></h4><p>${esc(s.common)}</p>` : ''}
      <h4>Around the table</h4><p class="ardask">${esc(s.ask)}</p>
      <p class="tbrefs">Read it: ${esc(s.refs)} (KJV)</p>`);
  }
  function inside() {
    dlg(`<h2>Inside the ark</h2><p class="dlgv">“…the ark of the covenant overlaid round about with gold, wherein was the golden pot that had manna, and Aaron’s rod that budded, and the tables of the covenant.” <cite>Hebrews 9:4</cite></p>
      <div class="tbinside">
        <figure><img src="${A}tables_of_stone.webp" alt="Two flat rectangular tablets of stone"><figcaption><b>The two tables of stone</b> The Ten Commandments, written by the finger of God (Exodus 31:18; Deuteronomy 10:5).</figcaption></figure>
        <figure><img src="${A}pot_of_manna.webp" alt="A golden jar with a lid and flakes of manna"><figcaption><b>The golden pot of manna</b> Kept so later generations could see the bread God gave in the wilderness (Exodus 16:32–34).</figcaption></figure>
        <figure><img src="${A}aarons_rod.webp" alt="A wooden rod with almond blossoms and leaves"><figcaption><b>Aaron’s rod that budded</b> It "brought forth buds, and bloomed blossoms, and yielded almonds" overnight (Numbers 17:8, 10).</figcaption></figure>
      </div>
      <p class="tbnote">By Solomon’s day, “there was nothing in the ark save the two tables of stone” (1 Kings 8:9).</p>`);
  }

  // ---------------- the Blueprint (drawn to scale from the numbers) ----------------
  // World: x = cubits from the west fence (east is +), y = cubits from the north fence (south is +), z = up.
  const S = 11.5, OX = 552, OY = 200, CX = 0.8660254, CY = 0.5;
  const iso = (x, y, z) => [OX + (x - y) * CX * S, OY + (x + y) * CY * S - z * S];
  const pt = p => p.map(n => n.toFixed(1)).join(',');
  const poly = (pts, fill, extra) => `<polygon points="${pts.map(p => pt(iso(...p))).join(' ')}" fill="${fill}" ${extra || ''}/>`;
  function prism(x, y, z, w, d, h, fill, attr, shade) {
    const t = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]];
    const s = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]];
    const e = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]];
    const k = shade === false ? '' : poly(s, '#000', 'fill-opacity=".16"') + poly(e, '#000', 'fill-opacity=".34"');
    return `<g ${attr || ''}>${poly(s, fill)}${poly(e, fill)}${poly(t, fill)}${k}</g>`;
  }
  function vplane(x0, y0, x1, y1, z0, z1, fill, attr, op) {
    return `<g ${attr || ''}>${poly([[x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1]], fill, op ? `fill-opacity="${op}"` : '')}</g>`;
  }
  const PARTS = {
    court: {n: 'The court', c: [100, 50, 5], d: 'Fence of fine twined linen, 5 cubits high, on 60 pillars with brass sockets and silver hooks, tops and fillets.', r: 'Exodus 27:9–18'},
    gate: {n: 'The gate', c: [20, null, 5], d: 'Blue, purple, scarlet and fine twined linen, needlework, on four pillars.', r: 'Exodus 27:16'},
    pillar: {n: 'A court pillar', c: [null, null, 5], d: 'One of 60. Brass sockets, silver hooks, silver fillets and silver-covered tops. Spacing of 5 cubits is worked out.', r: 'Exodus 27:10–17; 38:17'},
    board: {n: 'A board', c: [1.5, null, 10], d: 'One of 48 boards of shittim wood overlaid with gold, standing on two silver sockets. Thickness is not given.', r: 'Exodus 26:15–25, 29'},
    socket: {n: 'A silver socket', c: null, d: 'One of 100, each cast from a talent of silver (about 75 lb): 96 under the boards and 4 under the vail pillars.', r: 'Exodus 26:19–25, 32; 38:27'},
    bar: {n: 'A bar', c: null, d: 'Five bars on each of the three walls, 15 in all, overlaid with gold. The middle bar shoots through the boards from end to end. Shown here in one common arrangement: two half-length bars above, two below and the middle bar.', r: 'Exodus 26:26–29; 36:33'},
    linen: {n: 'The linen curtains (inner covering)', c: [40, 28, null], d: 'Ten curtains of 28 × 4 cubits, with cherubim, joined into one piece 40 × 28 by 50 loops of blue and 50 taches of gold. It hangs to 1 cubit above the ground on the sides (worked out).', r: 'Exodus 26:1–6'},
    goats: {n: 'The goats’ hair curtains', c: [44, 30, null], d: 'Eleven curtains of 30 × 4 cubits, joined by 50 taches of brass; the sixth doubled over the front, half a curtain hanging over the back, and a cubit more on each side to cover it.', r: 'Exodus 26:7–13'},
    rams: {n: 'Rams’ skins dyed red', c: null, d: 'The third covering. Its size is not given; drawn here as a roof layer.', r: 'Exodus 26:14'},
    badger: {n: 'Badgers’ skins (outer covering)', c: null, d: 'The outermost covering. Its size is not given; drawn here as a roof layer. The Hebrew word (taḥash) is uncertain.', r: 'Exodus 26:14'},
    vail: {n: 'The vail', c: [10, null, 10], d: 'Blue, purple, scarlet and fine twined linen with cherubim, on four gold-covered pillars with silver sockets, hung under the taches.', r: 'Exodus 26:31–33'},
    door: {n: 'The door hanging', c: [10, null, 10], d: 'Needlework hanging on five gold-covered pillars with brass sockets.', r: 'Exodus 26:36–37'},
    altar: {n: 'The brazen altar', c: [5, 5, 3], d: 'Shittim wood overlaid with brass, four horns, a brass grate halfway up.', r: 'Exodus 27:1–8'},
    laver: {n: 'The laver', c: null, d: 'Brass, with a brass foot. No size is given; drawn 2 cubits wide (our choice).', r: 'Exodus 30:17–21'},
    table: {n: 'The table of shewbread', c: [2, 1, 1.5], d: 'Overlaid with pure gold, with a crown and a border of a handbreadth. Twelve loaves in two rows.', r: 'Exodus 25:23–30'},
    lampstand: {n: 'The lampstand', c: null, d: 'One talent of pure gold, seven lamps. No size is given; drawn 3 cubits high (our choice).', r: 'Exodus 25:31–40'},
    incense: {n: 'The altar of incense', c: [1, 1, 2], d: 'Overlaid with pure gold, with horns and a crown, before the vail.', r: 'Exodus 30:1–6'},
    ark: {n: 'The ark and the mercy seat', c: [2.5, 1.5, 1.5], d: 'Overlaid with pure gold within and without; the mercy seat of pure gold with two cherubim.', r: 'Exodus 25:10–22'},
    tent: {n: 'The tent', c: [30, 10, 10], d: 'Holy Place 20 × 10 × 10 and Most Holy Place 10 × 10 × 10. Worked out from 20 boards of 1½ cubits on each side and the vail hanging under the taches.', r: 'Exodus 26:15–33'},
    tenon: {n: 'The tenons', c: null, d: 'Two tenons at the foot of every board, set into its two silver sockets. Take the model apart to see them.', r: 'Exodus 26:17, 19'},
    arkin: {n: 'Inside the ark', c: null, d: 'The two tables of the testimony, the golden pot that had manna, and Aaron’s rod that budded. By Solomon’s day only the two tables remained (1 Kings 8:9).', r: 'Exodus 25:16; 16:33–34; Numbers 17:10; Hebrews 9:4'},
    person: {n: 'A man, for scale', c: [null, null, 3.75], d: 'About 5 ft 8 in tall, standing in the court.', r: ''}
  };
  let keepWall = false, cubitIn = 18, bpView = 'court', bpLayers = {badger: 1, rams: 1, goats: 1, linen: 1, hang: 1, fence: 1}, counting = 0;
  const fmt = c => { if (c == null) return '—'; const ft = c * cubitIn / 12, m = c * cubitIn * 0.0254; return `${+c.toFixed(2)} cubits · ${ft.toFixed(ft < 10 ? 1 : 0)} ft · ${m.toFixed(m < 10 ? 2 : 1)} m`; };

  function blueprintSVG() {
    const out = [];
    const G = 'url(#bpGold)', SI = 'url(#bpSilver)', BR = 'url(#bpBronze)', LI = 'url(#bpLinen)', SA = 'url(#bpSand)';
    // ground
    out.push(`<g data-part="court">${poly([[0, 0, 0], [100, 0, 0], [100, 50, 0], [0, 50, 0]], SA)}</g>`);
    // court pillars every 5 cubits around the perimeter: 60 posts
    const posts = [];
    for (let x = 0; x < 100; x += 5) posts.push([x, 0]);
    for (let y = 0; y < 50; y += 5) posts.push([100, y]);
    for (let x = 100; x > 0; x -= 5) posts.push([x, 50]);
    for (let y = 50; y > 0; y -= 5) posts.push([0, y]);
    const items = [];
    const addPanel = (a, b) => {
      const gate = a[0] === 100 && b[0] === 100 && Math.min(a[1], b[1]) >= 15 && Math.max(a[1], b[1]) <= 35;
      items.push({d: (a[0] + b[0] + a[1] + b[1]) / 2 - 0.1, s: vplane(a[0], a[1], b[0], b[1], 0.3, 5, gate ? 'url(#bpNeedle)' : LI, `class="bpfence" data-part="${gate ? 'gate' : 'court'}"`, gate ? 0.92 : 0.6)});
    };
    posts.forEach((p, i) => { const q = posts[(i + 1) % posts.length]; addPanel(p, q); });
    posts.forEach((p, i) => items.push({d: p[0] + p[1], s: `<g class="bpfence">${prism(p[0] - 0.15, p[1] - 0.15, 0, 0.3, 0.3, 4.8, BR, `data-part="pillar" data-c="pillar"`)}${prism(p[0] - 0.18, p[1] - 0.18, 4.8, 0.36, 0.36, 0.25, SI, '', false)}</g>`}));
    // boards (48) and silver sockets (100)
    const T = 0.5;
    for (let i = 0; i < 20; i++) {
      const x = 20 + i * 1.5;
      items.push({d: x + 0.75 + 19.75, s: prism(x, 19.5, 0.35, 1.5, T, 10, G, 'data-part="board" data-c="board"')});
      items.push({d: x + 0.75 + 30.25, s: prism(x, 30, 0.35, 1.5, T, 10, G, 'data-part="board" data-c="board" data-wall="s"')});
      [0.1, 0.8].forEach(o => {
        items.push({d: x + o + 19.7, s: prism(x + o, 19.42, 0, 0.6, T + 0.16, 0.35, SI, 'data-part="socket" data-c="socket"', true)});
        items.push({d: x + o + 30.3, s: prism(x + o, 29.92, 0, 0.6, T + 0.16, 0.35, SI, 'data-part="socket" data-c="socket"', true)});
      });
    }
    const west = [[19.5, 1], [20.5, 1.5], [22, 1.5], [23.5, 1.5], [25, 1.5], [26.5, 1.5], [28, 1.5], [29.5, 1]];
    west.forEach(([y, d]) => {
      items.push({d: 19.75 + y + d / 2, s: prism(19.5, y, 0.35, T, d, 10, G, 'data-part="board" data-c="board"')});
      [0.08, 0.55].forEach(o => items.push({d: 19.6 + y + o * d, s: prism(19.42, y + o * d, 0, T + 0.16, Math.min(0.45, d * 0.4), 0.35, SI, 'data-part="socket" data-c="socket"', true)}));
    });
    // bars on the south wall's outer face (the other walls' bars face away from us)
    const barsS = [[20, 35, 8.2], [35, 50, 8.2], [20, 50, 5, 1], [20, 35, 1.8], [35, 50, 1.8]];
    items.push({d: 81, s: `<g class="bpbars" data-wall="s">${barsS.map(([a, b, z, mid]) => { const p = iso(a, 30.55, z), q = iso(b, 30.55, z); return `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" data-part="bar" data-c="bar" class="bpbar${mid ? ' mid' : ''}"/>`; }).join('')}</g>`});
    // vail (4 pillars, silver sockets) and door (5 pillars, brass sockets)
    [21.25, 23.75, 26.25, 28.75].forEach(y => {
      items.push({d: 30 + y, s: prism(29.85, y - 0.15, 0.35, 0.3, 0.3, 9.6, G, 'data-part="vail"')});
      items.push({d: 30 + y + 0.1, s: prism(29.7, y - 0.3, 0, 0.6, 0.6, 0.35, SI, 'data-part="socket" data-c="socket"', true)});
    });
    items.push({d: 55.5, s: `<g class="bphang">${vplane(30.05, 20, 30.05, 30, 0.35, 9.9, 'url(#bpCherub)', 'data-part="vail"', 0.96)}</g>`});
    [21, 23, 25, 27, 29].forEach(y => {
      items.push({d: 50 + y + 0.2, s: prism(49.85, y - 0.15, 0.35, 0.3, 0.3, 9.6, G, 'data-part="door"')});
      items.push({d: 50 + y + 0.3, s: prism(49.7, y - 0.3, 0, 0.6, 0.6, 0.35, BR, 'data-part="door"', true)});
    });
    items.push({d: 75.6, s: `<g class="bphang">${vplane(50.2, 20, 50.2, 30, 0.35, 9.9, 'url(#bpNeedle)', 'data-part="door"', 0.95)}</g>`});
    // furniture
    items.push({d: 77.5 + 27.5 - 2, s: `<g data-part="altar">${prism(72.5, 22.5, 0, 5, 5, 3, BR)}${[[72.5, 22.5], [77.1, 22.5], [72.5, 27.1], [77.1, 27.1]].map(([x, y]) => prism(x, y, 3, 0.4, 0.4, 0.35, BR, '', false)).join('')}${(() => { const a = iso(72.5, 27.5, 1.5), b = iso(77.5, 27.5, 1.5), c = iso(77.5, 22.5, 1.5); return `<polyline points="${pt(a)} ${pt(b)} ${pt(c)}" class="bpgrate"/>`; })()}<ellipse cx="${iso(75, 25, 3)[0]}" cy="${iso(75, 25, 3)[1]}" rx="${1.6 * S}" ry="${0.9 * S}" class="bpfire"/></g>`});
    const ell = (x, y, z, r, fill, extra) => { const c = iso(x, y, z); return `<ellipse cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" rx="${(1.2247 * r * S).toFixed(1)}" ry="${(0.7071 * r * S).toFixed(1)}" fill="${fill}" ${extra || ''}/>`; };
    items.push({d: 62.5 + 25, s: `<g data-part="laver">${ell(62.5, 25, 0, 0.7, BR)}${(() => { const a = iso(62.5, 25, 0), b = iso(62.5, 25, 1.7); return `<rect x="${(a[0] - 0.25 * S).toFixed(1)}" y="${b[1].toFixed(1)}" width="${(0.5 * S).toFixed(1)}" height="${(a[1] - b[1]).toFixed(1)}" fill="${BR}"/>`; })()}${ell(62.5, 25, 1.7, 1, BR)}${ell(62.5, 25, 2, 1, BR)}${ell(62.5, 25, 2, 0.85, '#8fb7c9')}</g>`});
    items.push({d: 40 + 21.8, s: `<g data-part="table">${[[39.05, 21.35], [40.85, 21.35], [39.05, 22.15], [40.85, 22.15]].map(([x, y]) => prism(x, y, 0.35, 0.12, 0.12, 1.05, G, '', false)).join('')}${prism(39, 21.29, 1.4, 2, 1, 0.12, G)}${ell(39.5, 21.8, 1.52, 0.32, '#c98c48')}${ell(39.5, 21.8, 1.9, 0.32, '#d9a35f')}${ell(40.5, 21.8, 1.52, 0.32, '#c98c48')}${ell(40.5, 21.8, 1.9, 0.32, '#d9a35f')}</g>`});
    items.push({d: 31.5 + 25, s: `<g data-part="incense">${prism(31, 24.5, 0.35, 1, 1, 2, G)}${[[31, 24.5], [31.82, 24.5], [31, 25.32], [31.82, 25.32]].map(([x, y]) => prism(x, y, 2.35, 0.18, 0.18, 0.22, G, '', false)).join('')}</g>`});
    items.push({d: 40 + 28.2, s: (() => {
      const base = iso(40, 28.2, 0.35), top = iso(40, 28.2, 3.35); let s = `<g data-part="lampstand" class="bplamp">${ell(40, 28.2, 0.35, 0.35, G)}<line x1="${base[0]}" y1="${base[1]}" x2="${top[0]}" y2="${top[1]}"/>`;
      [-1.2, -0.8, -0.4, 0.4, 0.8, 1.2].forEach(dy => { const a = iso(40, 28.2, 1.35 + (1.2 - Math.abs(dy)) * 0.6), m = iso(40, 28.2 + dy, 1.7 + (1.2 - Math.abs(dy)) * 0.4), b = iso(40, 28.2 + dy, 3.35); s += `<path d="M${pt(a)} Q${pt([m[0], m[1] + 6])} ${pt(b)}"/>`; });
      [-1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2].forEach(dy => { const b = iso(40, 28.2 + dy, 3.45); s += `<circle cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" r="2.6" class="bpflame"/>`; });
      return s + '</g>';
    })()});
    items.push({d: 25 + 25, s: (() => {
      let s = `<g data-part="ark">`;
      [[24.1], [25.9]].forEach(([y]) => { const a = iso(21.2, y, 0.55), b = iso(28.8, y, 0.55); s += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" class="bpstave"/>`; });
      s += prism(23.75, 24.25, 0.35, 2.5, 1.5, 1.5, G) + prism(23.75, 24.25, 1.85, 2.5, 1.5, 0.12, G);
      [[24.05, 1], [25.95, -1]].forEach(([x, k]) => { const f = iso(x, 25, 1.97), t = iso(x + 0.25 * k, 25, 3.1), w1 = iso(25, 24.3, 3), w2 = iso(25, 25.7, 3); s += `<polygon points="${pt(f)} ${pt(w1)} ${pt(t)} ${pt(w2)}" class="bpcherub"/>`; });
      return s + '</g>';
    })()});
    // the person, for scale
    items.push({d: 112, s: (() => { const f = iso(82, 30, 0), h = 3.75 * S; return `<g data-part="person" class="bpperson"><circle cx="${f[0]}" cy="${(f[1] - h + 3.2).toFixed(1)}" r="3.3"/><path d="M${f[0] - 3.6} ${(f[1] - h + 7).toFixed(1)} h7.2 l1.2 ${(h * 0.48).toFixed(1)} h-2 l-0.6 ${(h * 0.5 - 7).toFixed(1)} h-2.6 l-0.4 -${(h * 0.4).toFixed(1)} l-0.4 ${(h * 0.4).toFixed(1)} h-2.6 l-0.6 -${(h * 0.5 - 7).toFixed(1)} h-2 z"/></g>`; })()});
    // coverings, inside out, each drawn as roof + visible south drape (+ front fold for the goats' hair)
    const cov = (k, off, zLow, fill, south, label) => {
      let s = `<g class="bpcov" data-cov="${k}" data-part="${k}">`;
      s += poly([[19.4 - off, 19.4 - off, 10.4 + off], [50.1 + off, 19.4 - off, 10.4 + off], [50.1 + off, 30.6 + off, 10.4 + off], [19.4 - off, 30.6 + off, 10.4 + off]], fill);
      if (south) s += poly([[19.4 - off, 30.6 + off, zLow], [50.1 + off, 30.6 + off, zLow], [50.1 + off, 30.6 + off, 10.4 + off], [19.4 - off, 30.6 + off, 10.4 + off]], fill) + poly([[19.4 - off, 30.6 + off, zLow], [50.1 + off, 30.6 + off, zLow], [50.1 + off, 30.6 + off, 10.4 + off], [19.4 - off, 30.6 + off, 10.4 + off]], '#000', 'fill-opacity=".16"');
      if (k === 'goats') s += poly([[50.1 + off, 19.4 - off, 9.4], [50.1 + off, 30.6 + off, 9.4], [50.1 + off, 30.6 + off, 10.4 + off], [50.1 + off, 19.4 - off, 10.4 + off]], fill) + poly([[50.1 + off, 19.4 - off, 9.4], [50.1 + off, 30.6 + off, 9.4], [50.1 + off, 30.6 + off, 10.4 + off], [50.1 + off, 19.4 - off, 10.4 + off]], '#000', 'fill-opacity=".3"');
      if (k === 'linen') { for (let i = 0; i < 50; i++) { const t = i / 49 * 28 - 9; const p = t < 0 ? null : t <= 11 ? iso(30, 19.4 + t, 10.45) : iso(30, 30.65, 10.4 - (t - 11) * (9.4 / 9)); if (p) s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.4" class="bptache"/>`; } }
      return s + '</g>';
    };
    items.push({d: 200, s: cov('linen', 0, 1, 'url(#bpCherub)', true)});
    items.push({d: 201, s: cov('goats', 0.25, 0.35, 'url(#bpGoat)', true)});
    items.push({d: 202, s: cov('rams', 0.5, 0, 'url(#bpRams)', false)});
    items.push({d: 203, s: cov('badger', 0.75, 0, 'url(#bpBadger)', false)});
    items.sort((a, b) => a.d - b.d).forEach(i => out.push(i.s));
    return out.join('');
  }
  const TEX = {Gold: 'tex_gold', Silver: 'tex_silver', Bronze: 'tex_bronze', Linen: 'tex_linen', Sand: 'tex_sand', Needle: 'tex_needlework', Cherub: 'tex_cherubim_weave', Goat: 'tex_goats_hair', Rams: 'tex_rams_red', Badger: 'tex_outer_leather'};
  const TSZ = {Gold: 60, Silver: 30, Bronze: 60, Linen: 60, Sand: 120, Needle: 90, Cherub: 46, Goat: 60, Rams: 80, Badger: 80};
  const COUNTS = [
    {k: 'board', n: 'Boards', total: 48, note: '20 on the south, 20 on the north, 6 on the west and 2 corner boards (Exodus 26:18–25).'},
    {k: 'socket', n: 'Silver sockets', total: 100, note: 'Two under every board, 96, and four under the vail’s pillars. Each was a talent of silver (Exodus 38:27).'},
    {k: 'pillar', n: 'Court pillars', total: 60, note: '20 south, 20 north, 10 west, and 3 + 4 + 3 on the east around the gate (Exodus 27:10–16).'},
    {k: 'bar', n: 'Bars', total: 15, note: 'Five on each of three walls (Exodus 26:26–28). The 5 on the south wall face you here; the north and west walls’ bars are on their far sides.'}
  ];
  function buildBlueSVG() {
    const el = $('#tbBlue'); el.dataset.built = 1;
    el.innerHTML = `<div class="bpstage" id="bpStage">
        <svg id="bpSvg" viewBox="0 0 1600 1060" role="img" aria-label="A to-scale drawing of the tabernacle and its court">
          <defs>${Object.entries(TEX).map(([k, f]) => `<pattern id="bp${k}" patternUnits="userSpaceOnUse" width="${TSZ[k]}" height="${TSZ[k]}"><image href="${A}${f}.webp" width="${TSZ[k]}" height="${TSZ[k]}" preserveAspectRatio="none"/></pattern>`).join('')}</defs>
          <g id="bpScene">${blueprintSVG()}</g>
        </svg>
        <div class="bpcount" id="bpCount" hidden><b id="bpNum">0</b><span id="bpWhat"></span></div>
      </div>
      <div class="bpside">
        <div class="bpgroup"><span class="bplab">View</span><button type="button" class="bpchip on" data-view="court">Whole court</button><button type="button" class="bpchip" data-view="tent">The tent up close</button></div>
        <div class="bpgroup"><span class="bplab">Peel the coverings</span>${[['badger', 'Badgers’ skins'], ['rams', 'Rams’ skins'], ['goats', 'Goats’ hair'], ['linen', 'Linen with cherubim'], ['hang', 'Door and vail'], ['fence', 'Court fence']].map(([k, n]) => `<button type="button" class="bpchip on" data-layer="${k}" aria-pressed="true">${n}</button>`).join('')}</div>
        <div class="bpgroup"><span class="bplab">Count it</span>${COUNTS.map(c => `<button type="button" class="bpchip" data-count="${c.k}">${c.n} <i>${c.total}</i></button>`).join('')}</div>
        <div class="bpgroup"><span class="bplab">Cubit</span><button type="button" class="bpchip on" data-cubit="18">18 inches</button><button type="button" class="bpchip" data-cubit="20.6">20.6 inches (royal)</button></div>
        <div class="bpinfo" id="bpInfo"><h4>Tap any part</h4><p>Everything here is drawn to scale from the numbers in Exodus 25–40. Tap a board, a socket, a pillar or any piece of furniture to see its size and its verse. The man in the court is 5 ft 8 in tall.</p><p class="tbnote">Sizes the Bible does not give (board thickness, the laver, the lampstand, the outer skins) are drawn as one common choice and marked so.</p></div>
      </div>`;
    el.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { keepWall = false; bpView = b.dataset.view; el.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x === b)); bpApply(); });
    el.querySelectorAll('[data-layer]').forEach(b => b.onclick = () => { keepWall = false; const k = b.dataset.layer; bpLayers[k] = bpLayers[k] ? 0 : 1; if (['badger', 'rams', 'goats', 'linen'].includes(k) && !bpLayers[k] && bpView === 'court') { bpView = 'tent'; el.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === 'tent')); } b.classList.toggle('on', !!bpLayers[k]); b.setAttribute('aria-pressed', !!bpLayers[k]); bpApply(); });
    el.querySelectorAll('[data-cubit]').forEach(b => b.onclick = () => { cubitIn = +b.dataset.cubit; el.querySelectorAll('[data-cubit]').forEach(x => x.classList.toggle('on', x === b)); const cur = el.querySelector('#bpInfo').dataset.part; if (cur) info(cur); });
    el.querySelectorAll('[data-count]').forEach(b => b.onclick = () => countUp(b.dataset.count, b));
    $('#bpSvg').addEventListener('click', e => { const g = e.target.closest('[data-part]'); if (g) info(g.dataset.part, g); });
    bpApply();
  }

  // ---------------- the Blueprint in 3D ----------------
  let B3 = null, b3Explode = 0, b3Play = 0;
  const B3LAYERS = [['badger', 'Badgers’ skins'], ['rams', 'Rams’ skins dyed red'], ['goats', 'Goats’ hair'], ['linen', 'Linen with cherubim'], ['walls', 'Boards, bars and sockets'], ['hang', 'Door and vail'], ['furniture', 'Furniture'], ['fence', 'Court fence']];
  const b3Op = {badger: 1, rams: 1, goats: 1, linen: 1, walls: 1, hang: 1, furniture: 1, fence: 1};
  const glOK = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } };
  function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function buildBlue() {
    const el = $('#tbBlue'); if (el.dataset.built) { B3 && B3.resume(); return; }
    if (!glOK()) { buildBlueSVG(); return; }
    el.dataset.built = 1;
    el.innerHTML = `<div class="bpstage bp3" id="bpStage">
        <div class="bp3d" id="bp3d"><div class="bp3load" id="bp3load">Raising the tabernacle…</div></div>
        <div class="bp3hint" id="bp3hint">Drag to turn it all the way around · pinch or scroll to zoom · tap any piece</div>
        <div class="bpcount" id="bpCount" hidden><b id="bpNum">0</b><span id="bpWhat"></span></div>
      </div>
      <div class="bpside">
        <div class="bpgroup"><span class="bplab">Look from</span><button type="button" class="bpchip on" data-view="court">The whole court</button><button type="button" class="bpchip" data-view="tent">The tent</button><button type="button" class="bpchip" data-view="inside">Inside the Holy Place</button><button type="button" class="bpchip" data-view="gate">Standing at the gate</button><button type="button" class="bpchip" data-view="top">Straight above</button><button type="button" class="bpchip" id="b3Spin" aria-pressed="false">↻ Spin</button></div>
        <div class="bpgroup"><span class="bplab">Take it apart</span>
          <input type="range" class="b3range big" id="b3Ex" min="0" max="100" value="0" aria-label="Take the tabernacle apart">
          <div class="b3steps"><span>Standing</span><span>Coverings off</span><span>Walls apart</span><span>Every piece</span></div>
          <button type="button" class="bpchip" id="b3Play">Take it apart slowly ›</button></div>
        <div class="bpgroup"><span class="bplab">See through</span>${B3LAYERS.map(([k, n]) => `<label class="b3op"><span>${n}</span><input type="range" class="b3range" min="0" max="100" value="100" data-op="${k}" aria-label="How solid: ${n}"><i data-opv="${k}">100%</i></label>`).join('')}
          <button type="button" class="bpchip" id="b3All">All solid</button><button type="button" class="bpchip" id="b3Ghost">Ghost the tent</button></div>
        <div class="bpgroup"><span class="bplab">Count it</span>${COUNTS.map(c => `<button type="button" class="bpchip" data-count="${c.k}">${c.n} <i>${c.total}</i></button>`).join('')}</div>
        <div class="bpgroup"><span class="bplab">Cubit</span><button type="button" class="bpchip on" data-cubit="18">18 inches</button><button type="button" class="bpchip" data-cubit="20.6">20.6 inches (royal)</button></div>
        <div class="bpinfo" id="bpInfo"><h4>Tap any part</h4><p>Every piece is built to scale from the numbers in Exodus 25–40. Turn it, take it apart, and fade any layer to see what is inside. Tap a board, a socket, a pillar or any piece of furniture for its size and its verse. The man in the court is 5 ft 8 in tall.</p><p class="tbnote">Sizes the Bible does not give (board thickness, the laver, the lampstand, the outer skins) are built as one common choice and marked so.</p></div>
      </div>`;
    const stageEl = $('#bp3d');
    const go3 = () => {
      try { B3 = window.TAB3D.mount(stageEl, {A, onPick: p => { info(p); hint(false); }, onSpin: on => { const b = $('#b3Spin'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }}); }
      catch (e) { el.dataset.built = ''; buildBlueSVG(); return; }
      $('#bp3load').remove(); Object.entries(b3Op).forEach(([k, v]) => B3.setOpacity(k, v)); B3.setExplode(b3Explode);
    };
    if (window.TAB3D) go3(); else loadScript('tab3d.js?v=5').then(go3, () => { el.dataset.built = ''; buildBlueSVG(); });
    const hint = on => { const h = $('#bp3hint'); if (h) h.classList.toggle('gone', !on); };
    setTimeout(() => hint(false), 9000);
    el.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { el.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x === b)); if (b.dataset.view === 'inside') { ['badger', 'rams', 'goats', 'linen'].forEach(k => { if (b3Op[k] < 1) setOp(k, 1); }); } B3 && B3.view(b.dataset.view); });
    $('#b3Spin').onclick = () => { const on = $('#b3Spin').getAttribute('aria-pressed') !== 'true'; B3 && B3.spin(on); $('#b3Spin').classList.toggle('on', on); $('#b3Spin').setAttribute('aria-pressed', on); };
    const ex = $('#b3Ex');
    const setEx = v => { b3Explode = v; ex.value = Math.round(v * 100); ex.style.setProperty('--p', ex.value + '%'); B3 && B3.setExplode(v); $('#b3Play').textContent = v > 0.5 ? 'Put it back together ‹' : 'Take it apart slowly ›'; };
    ex.oninput = () => { cancelAnimationFrame(b3Play); setEx(ex.value / 100); };
    $('#b3Play').onclick = () => {
      cancelAnimationFrame(b3Play); const from = b3Explode, to = b3Explode > 0.5 ? 0 : 1, t0 = performance.now(), dur = rm() ? 1 : 7000 * Math.abs(to - from) + 1;
      const tick = now => { const k = Math.min(1, (now - t0) / dur); setEx(from + (to - from) * k); if (k < 1) b3Play = requestAnimationFrame(tick); };
      b3Play = requestAnimationFrame(tick);
    };
    function setOp(k, v) { b3Op[k] = v; const r = el.querySelector(`[data-op="${k}"]`); r.value = Math.round(v * 100); r.style.setProperty('--p', r.value + '%'); el.querySelector(`[data-opv="${k}"]`).textContent = Math.round(v * 100) + '%'; B3 && B3.setOpacity(k, v); }
    el.querySelectorAll('[data-op]').forEach(r => { r.style.setProperty('--p', '100%'); r.oninput = () => setOp(r.dataset.op, r.value / 100); });
    $('#b3All').onclick = () => B3LAYERS.forEach(([k]) => setOp(k, 1));
    $('#b3Ghost').onclick = () => { ['badger', 'rams', 'goats'].forEach(k => setOp(k, 0)); setOp('linen', 0.25); setOp('walls', 0.3); setOp('hang', 0.5); setOp('furniture', 1); if (B3) { B3.view('tent'); el.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === 'tent')); } };
    el.querySelectorAll('[data-cubit]').forEach(b => b.onclick = () => { cubitIn = +b.dataset.cubit; el.querySelectorAll('[data-cubit]').forEach(x => x.classList.toggle('on', x === b)); const cur = el.querySelector('#bpInfo').dataset.part; if (cur) info(cur); });
    el.querySelectorAll('[data-count]').forEach(b => b.onclick = () => {
      if (!B3) return; const k = b.dataset.count, c = COUNTS.find(x => x.k === k);
      el.querySelectorAll('[data-count]').forEach(x => x.classList.toggle('on', x === b));
      if (k === 'pillar') { setOp('fence', 1); B3.view('court'); }
      else { ['badger', 'rams', 'goats', 'linen'].forEach(l => setOp(l, 0)); setOp('walls', k === 'bar' ? 0.35 : 1); setOp('hang', k === 'socket' ? 0.3 : b3Op.hang); B3.view(k === 'bar' ? 'tent' : 'tent'); }
      el.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === (k === 'pillar' ? 'court' : 'tent')));
      const box = $('#bpCount'), num = $('#bpNum'); box.hidden = false; $('#bpWhat').textContent = c.n.toLowerCase();
      $('#bpInfo').innerHTML = `<h4>${esc(c.n)}: ${c.total}</h4><p>${esc(c.note.replace(' The 5 on the south wall face you here; the north and west walls’ bars are on their far sides.', ' The middle bar of each wall runs through the middle of the boards, so the boards are faded here to show it.'))}</p>`; $('#bpInfo').dataset.part = '';
      B3.count(k, (n) => { num.textContent = n; }, () => { box.hidden = true; b.classList.remove('on'); });
    });
  }
  function bpApply() {
    const svg = $('#bpSvg'); if (!svg) return;
    svg.setAttribute('viewBox', bpView === 'tent' ? '260 230 560 440' : '0 0 1600 1060');
    ['badger', 'rams', 'goats', 'linen'].forEach(k => svg.querySelectorAll(`[data-cov="${k}"]`).forEach(g => g.classList.toggle('off', !bpLayers[k])));
    svg.querySelectorAll('.bphang').forEach(g => g.classList.toggle('off', !bpLayers.hang));
    svg.querySelectorAll('.bpfence').forEach(g => g.classList.toggle('off', !bpLayers.fence));
    svg.classList.toggle('cut', !bpLayers.linen && !keepWall);
  }
  function info(part, g) {
    const p = PARTS[part]; if (!p) return; const el = $('#bpInfo'); el.dataset.part = part;
    const sv = $('#bpSvg'); if (sv) { sv.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); if (g) g.classList.add('sel'); }
    const dims = p.c ? [['Length', p.c[0]], ['Width', p.c[1]], ['Height', p.c[2]]].filter(d => d[1] != null) : [];
    el.innerHTML = `<h4>${esc(p.n)}</h4>${dims.length ? `<table class="tbtab">${dims.map(([n, v]) => `<tr><th>${n}</th><td>${fmt(v)}</td></tr>`).join('')}</table>` : ''}<p>${esc(p.d)}</p>${p.r ? `<p class="tbrefs">${esc(p.r)} (KJV)</p>` : ''}`;
  }
  function countUp(k, btn) {
    const c = COUNTS.find(x => x.k === k), svg = $('#bpSvg'), els = [...svg.querySelectorAll(`[data-c="${k}"]`)];
    clearInterval(counting); svg.querySelectorAll('.hl').forEach(x => x.classList.remove('hl'));
    $('#tbBlue').querySelectorAll('[data-count]').forEach(b => b.classList.toggle('on', b === btn));
    keepWall = k !== 'pillar';
    // open the tent so everything counted can be seen
    if (k !== 'pillar') { ['badger', 'rams', 'goats', 'linen', 'hang'].forEach(l => { bpLayers[l] = 0; const b = $('#tbBlue').querySelector(`[data-layer="${l}"]`); b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); if (bpView !== 'tent') { bpView = 'tent'; $('#tbBlue').querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === 'tent')); } }
    else { bpLayers.fence = 1; const b = $('#tbBlue').querySelector('[data-layer="fence"]'); b.classList.add('on'); if (bpView !== 'court') { bpView = 'court'; $('#tbBlue').querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === 'court')); } }
    bpApply();
    // order: west to east, so the count sweeps across the drawing
    els.sort((a, b) => a.getBBox().x - b.getBBox().x || a.getBBox().y - b.getBBox().y);
    const box = $('#bpCount'), num = $('#bpNum'); box.hidden = false; $('#bpWhat').textContent = c.n.toLowerCase();
    const shown = k === 'bar' ? els.length : els.length; let i = 0;
    $('#bpInfo').innerHTML = `<h4>${esc(c.n)}: ${c.total}</h4><p>${esc(c.note)}</p>`; $('#bpInfo').dataset.part = '';
    const step = () => { if (i < els.length) { els[i].classList.add('hl'); i++; num.textContent = i; } else { clearInterval(counting); num.textContent = c.total; } };
    if (rm()) { els.forEach(e => e.classList.add('hl')); num.textContent = c.total; return; }
    counting = setInterval(step, Math.max(25, Math.min(110, 2600 / shown)));
  }

  // ---------------- A Priest's Year (the exact plan, 28 px per cubit) ----------------
  const PL = {gate: [3060, 900], altar: [2400, 900], altarW: [2210, 900], laver: [1990, 900], door: [1640, 900], lamp: [1320, 948], table: [1320, 852], incense: [1120, 900], vail: [1060, 900], ark: [960, 900], out: [3170, 900]};
  const YEAR = [
    {id: 'rings', n: 'Who could go where', steps: [
      {who: 'An Israelite', ring: 'court', h: 'Into the court, with an offering', t: 'Any Israelite could come through the gate and bring an offering to the altar: "he shall offer it of his own voluntary will at the door of the tabernacle of the congregation before the LORD" (Leviticus 1:3).', path: ['out', 'gate', 'altar']},
      {who: 'A priest', ring: 'holy', h: 'Into the Holy Place, every day', t: 'Only priests went through the door of the tent, to tend the lamps, the bread and the incense: "the priests went always into the first tabernacle, accomplishing the service of God" (Hebrews 9:6).', path: ['gate', 'altar', 'laver', 'door', 'incense']},
      {who: 'The high priest', ring: 'most', h: 'Behind the vail, once a year', t: '"But into the second went the high priest alone once every year, not without blood, which he offered for himself, and for the errors of the people" (Hebrews 9:7).', path: ['gate', 'altar', 'laver', 'door', 'vail', 'ark']},
      {who: 'Through Christ', ring: 'all', h: 'The way is open', t: '"Having therefore, brethren, boldness to enter into the holiest by the blood of Jesus… let us draw near with a true heart in full assurance of faith" (Hebrews 10:19, 22).', path: ['out', 'gate', 'altar', 'laver', 'door', 'vail', 'ark']}]},
    {id: 'daily', n: 'Every day', sprite: 'priest_lamps', steps: [
      {ring: 'court', h: 'Morning: the lamb on the altar', t: '"Two lambs of the first year day by day continually. The one lamb thou shalt offer in the morning; and the other lamb thou shalt offer at even" (Exodus 29:38–39). "The fire shall ever be burning upon the altar; it shall never go out" (Leviticus 6:13).', path: ['gate', 'altar']},
      {ring: 'court', h: 'Washing at the laver', t: 'Before going into the tent, the priest washed his hands and feet, "that they die not" (Exodus 30:19–21).', path: ['altar', 'altarW', 'laver']},
      {ring: 'holy', h: 'Dressing the lamps', t: 'Every morning the priest trimmed the lamps, and every evening he lit them, "from evening to morning before the LORD" (Exodus 27:21; 30:7–8).', path: ['laver', 'door', 'lamp']},
      {ring: 'holy', h: 'Burning the incense', t: '"And Aaron shall burn thereon sweet incense every morning: when he dresseth the lamps, he shall burn incense upon it. And when Aaron lighteth the lamps at even, he shall burn incense upon it" (Exodus 30:7–8).', path: ['lamp', 'incense']}]},
    {id: 'sabbath', n: 'Every sabbath', sprite: 'priest_lamps', steps: [
      {ring: 'holy', h: 'Fresh bread on the table', t: '"Every sabbath he shall set it in order before the LORD continually." The old bread "shall be Aaron’s and his sons’; and they shall eat it in the holy place" (Leviticus 24:8–9).', path: ['laver', 'door', 'table']}]},
    {id: 'atonement', n: 'The Day of Atonement', sprite: 'high_priest_linen', steps: [
      {ring: 'court', h: '1. Washed and dressed in plain linen', t: '"He shall put on the holy linen coat… therefore shall he wash his flesh in water, and so put them on" (Leviticus 16:4). No gold and no colors today.', path: ['laver']},
      {ring: 'court', h: '2. The bullock and the two goats', t: 'A bullock for himself and his house, and two goats for the people, presented "at the door of the tabernacle". Lots chose one for the LORD and one for the scapegoat (Leviticus 16:6–8).', path: ['laver', 'altarW', 'altar']},
      {ring: 'most', h: '3. Incense behind the vail', t: 'With coals from the altar and sweet incense, he went behind the vail, "that the cloud of the incense may cover the mercy seat… that he die not" (Leviticus 16:12–13).', path: ['altar', 'laver', 'door', 'vail', 'ark']},
      {ring: 'most', h: '4. Blood on the mercy seat, seven times', t: 'He sprinkled the bullock’s blood "upon the mercy seat eastward; and before the mercy seat… seven times", then did the same with the goat’s blood for the people (Leviticus 16:14–15).', path: ['ark']},
      {ring: 'court', h: '5. The altar cleansed', t: 'He put the blood on the horns of the altar and sprinkled it seven times, "and cleanse it, and hallow it" (Leviticus 16:18–19).', path: ['ark', 'vail', 'door', 'laver', 'altarW', 'altar']},
      {ring: 'court', h: '6. The scapegoat sent away', t: 'He laid both hands on the live goat’s head and confessed all the people’s sins over it. "The goat shall bear upon him all their iniquities unto a land not inhabited" (Leviticus 16:21–22).', path: ['altar', 'gate', 'out']},
      {ring: 'all', h: 'Once for all', t: '"But Christ being come an high priest of good things to come… by his own blood he entered in once into the holy place, having obtained eternal redemption for us" (Hebrews 9:11–12). "So Christ was once offered to bear the sins of many" (Hebrews 9:28).', path: ['out', 'gate', 'altar', 'laver', 'door', 'vail', 'ark']}]},
    {id: 'garments', n: 'The high priest’s garments'},
    {id: 'march', n: 'Packing up and the march'}
  ];
  let yc = 0, ys = 0;
  function planSVG() {
    const pillars = []; for (let x = 200; x < 3000; x += 140) pillars.push([x, 200]); for (let y = 200; y < 1600; y += 140) pillars.push([3000, y]); for (let x = 3000; x > 200; x -= 140) pillars.push([x, 1600]); for (let y = 1600; y > 200; y -= 140) pillars.push([200, y]);
    return `<svg class="plsvg" viewBox="0 0 3200 1800" aria-hidden="true">
      <rect class="plring r-court" x="200" y="200" width="2800" height="1400"/><rect class="plring r-holy" x="1040" y="760" width="560" height="280"/><rect class="plring r-most" x="760" y="760" width="280" height="280"/>
      <rect x="200" y="200" width="2800" height="1400" class="plfence"/><line x1="3000" y1="620" x2="3000" y2="1180" class="plgate"/>
      ${pillars.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" class="plpost"/>`).join('')}
      <defs><filter id="plBlur" filterUnits="userSpaceOnUse" x="0" y="0" width="3200" height="1800"><feGaussianBlur stdDeviation="14"/></filter>
        <radialGradient id="plOrbG"><stop offset="0" stop-color="#fffbe8"/><stop offset=".25" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".6" stop-color="#f5c050" stop-opacity=".45"/><stop offset="1" stop-color="#f5c050" stop-opacity="0"/></radialGradient>
        <linearGradient id="plLine" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="3000" y2="0"><stop offset="0" stop-color="#e9b949"/><stop offset=".5" stop-color="#fff0b8"/><stop offset="1" stop-color="#e9b949"/></linearGradient></defs>
      <path id="plGlow" class="plglow" d="" filter="url(#plBlur)"/><path id="plPath" class="plpath" d=""/>
      <circle id="plHalo" class="plhalo" r="70" cx="-300" cy="-300"/>
      <g id="plOrb" transform="translate(-300 -300)"><circle r="95" fill="url(#plOrbG)"/><circle r="15" fill="#fffdf2"/></g>
      <text x="3040" y="610" class="pltext">Gate</text><text x="2300" y="1040" class="pltext" text-anchor="middle">Altar</text><text x="1950" y="1010" class="pltext" text-anchor="middle">Laver</text><text x="1320" y="740" class="pltext" text-anchor="middle">Holy Place</text><text x="900" y="740" class="pltext" text-anchor="middle">Most Holy</text>
    </svg>`;
  }
  function buildYear() {
    const el = $('#tbYear'); if (el.dataset.built) return; el.dataset.built = 1;
    el.innerHTML = `<div class="tst" id="ystPlan"><img class="L" src="${A}plan_ground.webp" alt="The court of the tabernacle seen from straight above, drawn to scale" style="left:0;top:0;width:100%;height:100%">${planSVG()}<img class="L ysprite" id="ySprite" alt="" hidden></div>
      <div class="tst" id="ystMarch" hidden><img class="L" src="${A}march.webp" alt="A desert road leading toward the pillar of cloud" style="left:0;top:0;width:100%;height:100%">
        <img class="L" src="${A}wagon_oxen.webp" alt="A Levite wagon pulled by two oxen" style="${box([100, 1200, 1200, 1750])};object-fit:contain">
        <img class="L" src="${A}carried_bundle.webp" alt="Two Levites carrying a wrapped holy piece on a pole" style="${box([980, 1130, 1940, 1706])};object-fit:contain">
        <img class="L" src="${A}carried_ark.webp" alt="Four Levites carrying the ark, wrapped in a cloth of blue" style="${box([1820, 1030, 2910, 1685])};object-fit:contain"></div>
      <div class="tst" id="ystGarb" hidden><div class="ygarb"><img src="${A}high_priest_glory.webp" alt="The high priest in his garments of glory and beauty"><img src="${A}breastplate.webp" alt="The breastplate with twelve stones in four rows"></div></div>
      <div class="ychap" id="yChap">${YEAR.map((c, i) => `<button type="button" data-yc="${i}">${esc(c.n)}</button>`).join('')}</div>
      <div class="tbcard y" id="yCard" aria-live="polite"></div>`;
    el.querySelectorAll('[data-yc]').forEach(b => b.onclick = () => yGo(+b.dataset.yc, 0));
  }
  let trailRaf = 0;
  // a golden trail that draws itself from place to place, carried by a small travelling light
  function trail(keys) {
    const d = pathD(keys), core = $('#plPath'), glow = $('#plGlow'), orb = $('#plOrb'), halo = $('#plHalo');
    cancelAnimationFrame(trailRaf); core.setAttribute('d', d); glow.setAttribute('d', d); halo.classList.remove('on');
    const len = core.getTotalLength ? core.getTotalLength() : 0, end = PL[keys[keys.length - 1]];
    [core, glow].forEach(p => { p.style.strokeDasharray = `${len + 1} ${len + 1}`; p.style.strokeDashoffset = len; });
    const place = t => { const off = len * (1 - t); core.style.strokeDashoffset = off; glow.style.strokeDashoffset = off; const q = len ? core.getPointAtLength(len * t) : {x: end[0], y: end[1]}; orb.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`); };
    const done = () => { halo.setAttribute('cx', end[0]); halo.setAttribute('cy', end[1]); halo.classList.add('on'); };
    if (rm() || !len) { place(1); done(); return; }
    const dur = Math.min(3200, 900 + len * 0.9), t0 = performance.now(), ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    const tick = now => { const x = Math.min(1, (now - t0) / dur); place(ease(x)); if (x < 1) trailRaf = requestAnimationFrame(tick); else done(); };
    place(0); trailRaf = requestAnimationFrame(tick);
  }
  function pathD(keys) { return keys.map((k, i) => `${i ? 'L' : 'M'}${PL[k][0]} ${PL[k][1]}`).join(' '); }
  function yGo(c, s) {
    yc = c; ys = s || 0; const ch = YEAR[c], el = $('#tbYear');
    el.querySelectorAll('[data-yc]').forEach(b => b.classList.toggle('on', +b.dataset.yc === c));
    $('#ystPlan').hidden = !!(ch.id === 'garments' || ch.id === 'march'); $('#ystMarch').hidden = ch.id !== 'march'; $('#ystGarb').hidden = ch.id !== 'garments';
    try { history.replaceState(null, '', '#tabernacle-year-' + ch.id); } catch (e) {}
    const card = $('#yCard');
    if (ch.id === 'garments') {
      card.innerHTML = `<div class="ark">For glory and for beauty</div><h3>The high priest’s garments</h3>
        <p class="arv">“And thou shalt make holy garments for Aaron thy brother for glory and for beauty.” <cite>Exodus 28:2</cite></p>
        <ul class="ylist"><li><b>The ephod</b>: gold, blue, purple, scarlet and fine linen, with an onyx stone on each shoulder engraved with six tribes’ names, “for a memorial” (28:6–12).</li>
        <li><b>The breastplate</b>: a span square, doubled, with twelve stones in four rows, one for each tribe, and the Urim and Thummim, “upon Aaron’s heart” (28:15–30).</li>
        <li><b>The robe</b>: all of blue, with pomegranates and golden bells around the hem, “a golden bell and a pomegranate” (28:31–35).</li>
        <li><b>The mitre</b>: fine linen with a plate of pure gold engraved “HOLINESS TO THE LORD” (28:36–38).</li></ul>
        <p class="tbnote">The stones, top row first: sardius, topaz, carbuncle; emerald, sapphire, diamond; ligure, agate, amethyst; beryl, onyx, jasper (Exodus 28:17–20). The ancient names are not certain, so the colors are one careful choice. He carried all twelve tribes on his shoulders and over his heart every time he went in before God.</p>`;
      return;
    }
    if (ch.id === 'march') {
      card.innerHTML = `<div class="ark">From the book of Numbers, chapters 4, 7 and 10</div><h3>Packing up and the march</h3>
        <p class="arv">“And the Kohathites set forward, bearing the sanctuary: and the other did set up the tabernacle against they came.” <cite>Numbers 10:21</cite></p>
        <ul class="ylist"><li><b>The priests wrapped every holy piece first</b> (Numbers 4:5–14). The ark went under the vail, then badgers’ skins, then “a cloth wholly of blue” on top, the only piece that showed blue on the march.</li>
        <li><b>The Kohathites</b> carried the holy things on their shoulders, never on wagons (Numbers 7:9).</li>
        <li><b>The Gershonites</b> took the curtains and coverings on two wagons; <b>the Merarites</b> took the boards, bars, pillars and sockets on four (Numbers 7:7–8).</li>
        <li>The Gershonites and Merarites went ahead, so the tent was standing again by the time the Kohathites arrived with the holy things (Numbers 10:17, 21).</li></ul>`;
      return;
    }
    const st = ch.steps[ys], plan = $('#ystPlan');
    plan.dataset.ring = st.ring;
    trail(st.path);
    const sp = $('#ySprite'); if (ch.sprite) { sp.src = A + ch.sprite + '.webp'; sp.hidden = false; } else sp.hidden = true;
    card.innerHTML = `<div class="ark">${esc(ch.n)}${ch.steps.length > 1 ? ` · ${ys + 1} of ${ch.steps.length}` : ''}</div><h3>${esc(st.who ? st.who + ': ' + st.h : st.h)}</h3><p>${esc(st.t)}</p>
      <p class="arbtns">${ys > 0 ? '<button type="button" class="ltbtn sm ghost" id="yPrev">‹ Back</button>' : ''}${ys < ch.steps.length - 1 ? '<button type="button" class="ltbtn sm" id="yNext">Next ›</button>' : (c < YEAR.length - 1 ? `<button type="button" class="ltbtn sm" id="yNextC">${esc(YEAR[c + 1].n)} ›</button>` : '')}</p>${st.ring === 'all' && window.GOSPEL ? GOSPEL.card('tabernacle', 'year', {small: true}) : ''}`;
    if ($('#yPrev')) $('#yPrev').onclick = () => yGo(c, ys - 1);
    if ($('#yNext')) $('#yNext').onclick = () => yGo(c, ys + 1);
    if ($('#yNextC')) $('#yNextC').onclick = () => yGo(c + 1, 0);
  }

  // ---------------- show / hide ----------------
  function setMode(m) {
    mode = m;
    $('#tb').querySelectorAll('[data-mode]').forEach(b => { b.classList.toggle('on', b.dataset.mode === m); b.setAttribute('aria-selected', b.dataset.mode === m); });
    $('#tbWalk').hidden = m !== 'walk'; $('#tbBlue').hidden = m !== 'blueprint'; $('#tbYear').hidden = m !== 'year';
    if (m !== 'walk') animate(false);
    if (m !== 'blueprint' && B3) B3.pause();
  }
  function show(sub) {
    build(); document.body.classList.add('tab-on'); $('#tb').hidden = false;
    sub = sub || '';
    if (sub.startsWith('blueprint')) { setMode('blueprint'); buildBlue(); document.title = 'The Blueprint · The Tabernacle Study · Lampertown'; try { history.replaceState(null, '', '#tabernacle-blueprint'); } catch (e) {} return; }
    if (sub.startsWith('year')) { setMode('year'); buildYear(); const k = sub.slice(5); const c = Math.max(0, YEAR.findIndex(y => y.id === k)); yGo(c, 0); document.title = 'A Priest’s Year · The Tabernacle Study · Lampertown'; return; }
    setMode('walk'); document.title = 'The Tabernacle Study · Lampertown';
    const k = sub.startsWith('walk-') ? sub.slice(5) : ''; const i = ST.findIndex(s => s.id === k);
    go(i >= 0 ? i : load());
  }
  function hide() { document.body.classList.remove('tab-on'); const t = $('#tb'); if (t) t.hidden = true; animate(false); clearInterval(counting); if (B3) B3.pause(); }
  window.TAB = {show, hide};
  // the Walk's and the Year's data, for the presenter stage (tabernacle/present-stage.html)
  window.TAB_DATA = {ST, SCENES, BX, YEAR, PL, W, H};
})();
