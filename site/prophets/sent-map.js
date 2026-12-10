/* The Prophets: "Sent to" map. Where each prophet lived and where God sent him, on the Lampertown world map.
   World units match the site's map: x = (lon - 10) * 40, y = (43 - lat) * 40, map 1600 x 760.
   SentMap(box, {root, onPick}) builds the map in box and returns {era(w), focus(id), clear()}.
   Places marked ~ are approximate; Scripture names them but their exact sites are debated. */
(() => {
const PL = {
 jerusalem:['Jerusalem',35.235,31.778], ramah:['Ramah',35.23,31.85], shiloh:['Shiloh',35.29,32.055], bethel:['Bethel',35.22,31.93],
 gilgal:['Gilgal',35.48,31.86], gibeah:['Gibeah',35.20,31.82], tirzah:['Tirzah',35.37,32.29], samaria:['Samaria',35.19,32.28],
 tishbe:['Tishbe ~',35.70,32.38,'up'], zarephath:['Zarephath',35.30,33.46], carmel:['Mount Carmel',35.05,32.73], horeb:['Horeb ~',33.97,28.54],
 abelmeholah:['Abel-meholah ~',35.52,32.33], jericho:['Jericho',35.44,31.87], shunem:['Shunem',35.33,32.61], damascus:['Damascus',36.29,33.51],
 gathhepher:['Gath-hepher',35.33,32.74], joppa:['Joppa',34.75,32.05], nineveh:['Nineveh',43.15,36.36], tarshish:['toward Tarshish',-6,37],
 tekoa:['Tekoa',35.21,31.63], moresheth:['Moresheth ~',34.89,31.62], mareshah:['Mareshah',34.90,31.58], eziongeber:['Ezion-geber',34.98,29.55],
 anathoth:['Anathoth',35.27,31.81], egypt:['Egypt',31.25,30.0], tahpanhes:['Tahpanhes',32.07,30.86], kirjath:['Kirjath-jearim',35.10,31.80],
 gibeon:['Gibeon',35.18,31.85], babylon:['Babylon',44.42,32.54], chebar:['River Chebar ~',45.20,32.10], shushan:['Shushan',48.25,32.19],
 edom:['Edom',35.50,30.45], pethor:['Pethor ~',38.02,36.80], moab:['Plains of Moab',35.62,31.85], gerar:['Gerar ~',34.47,31.38],
 palm:['Palm of Deborah ~',35.22,31.89], kedesh:['Kedesh-naphtali',35.53,33.11], bethabara:['Bethabara ~',35.55,31.84], aenon:['Aenon ~',35.53,32.42],
 antioch:['Antioch',36.16,36.20], seleucia:['Seleucia',35.93,36.12], salamis:['Salamis',33.90,35.18], paphos:['Paphos',32.41,34.76],
 caesarea:['Caesarea',34.89,32.50], patmos:['Patmos',26.55,37.31], ephesus:['Ephesus',27.34,37.94], smyrna:['Smyrna',27.14,38.42],
 pergamos:['Pergamos',27.18,39.12], thyatira:['Thyatira',27.84,38.92], sardis:['Sardis',28.04,38.49], philadelphia:['Philadelphia',28.52,38.35], laodicea:['Laodicea',29.11,37.84]
};
/* pins: places, the first is home or where he served; legs: [from, to, 'dash' for a flight or a family's journey]; n: the note */
const S = {
 enoch:{n:'Scripture gives no place for Enoch.'},
 abraham:{pins:['gerar'],n:'Abraham sojourned in Gerar, where God called him a prophet to King Abimelech (Genesis 20:1, 7).'},
 moses:{pins:['horeb','egypt'],legs:[['horeb','egypt']],n:'Sent from the burning bush at Horeb, the mountain of God, to Pharaoh in Egypt (Exodus 3:1, 10). Horeb’s exact site is debated.'},
 aaron:{pins:['egypt','horeb'],legs:[['egypt','horeb']],n:'Sent into the wilderness to meet Moses at the mount of God, then he spoke for Moses before Pharaoh (Exodus 4:27–30; 7:1–2).'},
 miriam:{n:'She sang on the shore of the Red Sea; Scripture does not mark the exact place of the crossing.'},
 eldad_medad:{n:'They prophesied in the camp in the wilderness (Numbers 11:26); the camp’s site is not known.'},
 balaam:{pins:['pethor','moab'],legs:[['pethor','moab']],n:'Balak sent for him at Pethor "by the river" and brought him to the plains of Moab to curse Israel (Numbers 22:1, 5).'},
 deborah:{pins:['palm','kedesh'],legs:[['palm','kedesh']],n:'She judged under the palm tree between Ramah and Bethel, and sent for Barak at Kedesh-naphtali (Judges 4:5–6).'},
 u_gideon:{n:'Scripture does not say where this prophet spoke (Judges 6:8).'},
 u_eli:{pins:['shiloh'],n:'Eli served at the house of the LORD in Shiloh (1 Samuel 1:3; 2:27).'},
 samuel:{pins:['ramah','bethel','gilgal','shiloh'],legs:[['ramah','bethel'],['ramah','gilgal'],['ramah','shiloh','dash']],n:'He grew up at Shiloh; his home was Ramah, and year by year he went in circuit to Bethel, Gilgal and Mizpeh (1 Samuel 3:21; 7:16–17).'},
 c_samuel:{pins:['gibeah'],n:'Saul met them coming down from the high place at "the hill of God" (1 Samuel 10:5, 10).'},
 gad:{pins:['jerusalem'],n:'David’s seer, with him in the hold and later at Jerusalem (1 Samuel 22:5; 2 Samuel 24:18).'},
 david:{pins:['jerusalem'],n:'King in Jerusalem (2 Samuel 5:5).'},
 nathan:{pins:['jerusalem'],n:'At David’s court in Jerusalem (2 Samuel 7:2–4).'},
 heman:{pins:['jerusalem'],n:'Among the singers in the house of the LORD (1 Chronicles 25:6).'},
 asaph:{pins:['jerusalem'],n:'Before the ark in Jerusalem (1 Chronicles 16:1, 5).'},
 jeduthun:{pins:['jerusalem'],n:'Among the singers in the house of the LORD (1 Chronicles 25:6).'},
 ahijah:{pins:['shiloh','jerusalem'],legs:[['shiloh','jerusalem']],n:'Ahijah the Shilonite met Jeroboam on the way out of Jerusalem (1 Kings 11:29); later he lived at Shiloh (1 Kings 14:4).'},
 iddo:{pins:['jerusalem'],n:'He recorded the acts of Solomon, Rehoboam and Abijah (2 Chronicles 9:29; 12:15; 13:22).'},
 shemaiah:{pins:['jerusalem'],n:'He spoke to Rehoboam at Jerusalem before the army marched (1 Kings 12:21–22).'},
 man_of_god_judah:{pins:['jerusalem','bethel'],legs:[['jerusalem','bethel']],n:'He came "out of Judah" to Jeroboam’s altar at Bethel (1 Kings 13:1). His town is not named.'},
 old_prophet_bethel:{pins:['bethel'],n:'An old prophet who lived in Bethel (1 Kings 13:11).'},
 azariah_oded:{pins:['jerusalem'],n:'He went out to meet Asa as he returned from battle (2 Chronicles 15:2).'},
 hanani:{pins:['jerusalem'],n:'He came to Asa, king of Judah (2 Chronicles 16:7).'},
 jehu_hanani:{pins:['jerusalem','tirzah'],legs:[['jerusalem','tirzah']],n:'He spoke against Baasha, whose capital was Tirzah, and later rebuked Jehoshaphat in Jerusalem (1 Kings 15:33; 16:1; 2 Chronicles 19:2).'},
 elijah:{pins:['tishbe','samaria','zarephath','carmel','horeb'],legs:[['tishbe','samaria'],['samaria','zarephath'],['zarephath','carmel'],['carmel','horeb','dash']],n:'Elijah the Tishbite, of Gilead, stood before Ahab; God sent him to Zarephath, called down fire on Carmel, then he fled to Horeb (1 Kings 17:1, 9; 18:19–20; 19:3, 8).'},
 baal_prophets:{pins:['carmel'],n:'Gathered by Ahab to Mount Carmel (1 Kings 18:19–20).'},
 u_ahab:{pins:['samaria'],n:'Ben-hadad besieged Samaria (1 Kings 20:1, 13).'},
 micaiah:{pins:['samaria'],n:'Brought before the two kings at the gate of Samaria (1 Kings 22:10).'},
 zedekiah_c:{pins:['samaria'],n:'Among Ahab’s prophets at the gate of Samaria (1 Kings 22:10–11).'},
 jahaziel:{pins:['jerusalem'],n:'In the congregation in the house of the LORD (2 Chronicles 20:5, 14).'},
 eliezer_d:{pins:['mareshah','jerusalem','eziongeber'],legs:[['mareshah','jerusalem'],['jerusalem','eziongeber']],n:'Eliezer of Mareshah prophesied against the ships Jehoshaphat built at Ezion-geber (2 Chronicles 20:36–37).'},
 elisha:{pins:['abelmeholah','jericho','bethel','shunem','samaria','damascus'],legs:[['abelmeholah','jericho'],['jericho','bethel'],['bethel','shunem'],['shunem','samaria'],['samaria','damascus']],n:'From Abel-meholah; he healed the waters of Jericho, passed Bethel, stayed at Shunem, lived in Samaria and went to Damascus (1 Kings 19:16; 2 Kings 2:18–23; 4:8; 6:32; 8:7).'},
 c_elisha:{pins:['bethel','jericho','gilgal'],legs:[['bethel','jericho'],['jericho','gilgal']],n:'Companies of prophets at Bethel, Jericho and Gilgal (2 Kings 2:3, 5; 4:38).'},
 zechariah_j:{pins:['jerusalem'],n:'Stoned "in the court of the house of the LORD" (2 Chronicles 24:21).'},
 u_amaziah:{pins:['jerusalem'],n:'He came to Amaziah, king of Judah (2 Chronicles 25:7).'},
 jonah:{pins:['gathhepher','joppa','tarshish','nineveh'],legs:[['gathhepher','joppa'],['joppa','tarshish','dash'],['gathhepher','nineveh']],n:'From Gath-hepher. Sent to Nineveh, he went down to Joppa and fled toward Tarshish; then God sent him a second time (2 Kings 14:25; Jonah 1:3; 3:1–3).'},
 joel:{pins:['jerusalem'],n:'"Blow ye the trumpet in Zion" (Joel 2:1). The book names no town for him.'},
 amos:{pins:['tekoa','bethel'],legs:[['tekoa','bethel']],n:'A herdman of Tekoa in Judah, sent north to Israel; Amaziah the priest confronted him at Bethel (Amos 1:1; 7:10–13).'},
 hosea:{pins:['samaria'],n:'He spoke to Israel (Ephraim) and its capital, Samaria (Hosea 1:1; 7:1). Scripture does not name his town.'},
 isaiah:{pins:['jerusalem'],n:'He counselled the kings in Jerusalem (Isaiah 1:1; 7:3; 37:21).'},
 u_isaiah_wife:{pins:['jerusalem'],n:'With Isaiah in Jerusalem (Isaiah 8:3).'},
 micah:{pins:['moresheth','samaria','jerusalem'],legs:[['moresheth','samaria'],['moresheth','jerusalem']],n:'Micah the Morasthite saw "concerning Samaria and Jerusalem" (Micah 1:1).'},
 oded:{pins:['samaria','jericho'],legs:[['samaria','jericho']],n:'He met the army at Samaria; the captives were carried back to Jericho (2 Chronicles 28:9, 15).'},
 nahum:{pins:['nineveh'],n:'His message was against Nineveh (Nahum 1:1). His town, Elkosh, is not known.'},
 zephaniah:{pins:['jerusalem'],n:'He warned Jerusalem in Josiah’s days (Zephaniah 1:1, 4).'},
 jeremiah:{pins:['anathoth','jerusalem','tahpanhes'],legs:[['anathoth','jerusalem'],['jerusalem','tahpanhes','dash']],n:'A priest of Anathoth who prophesied in Jerusalem; after the fall he was taken down to Tahpanhes in Egypt (Jeremiah 1:1; 43:6–7).'},
 habakkuk:{pins:['jerusalem'],n:'"The LORD is in his holy temple" (Habakkuk 2:20). The book names no town for him.'},
 huldah:{pins:['jerusalem'],n:'"She dwelt in Jerusalem in the college" (2 Kings 22:14).'},
 urijah:{pins:['kirjath','jerusalem','egypt'],legs:[['kirjath','jerusalem'],['jerusalem','egypt','dash']],n:'Of Kirjath-jearim; he fled to Egypt and was brought back to Jerusalem to die (Jeremiah 26:20–23).'},
 hananiah:{pins:['gibeon','jerusalem'],legs:[['gibeon','jerusalem']],n:'Hananiah of Gibeon spoke in the house of the LORD in Jerusalem (Jeremiah 28:1).'},
 ahab_zedekiah_m:{pins:['babylon'],n:'Among the captives in Babylon (Jeremiah 29:20–22).'},
 shemaiah_n:{pins:['babylon','jerusalem'],legs:[['babylon','jerusalem','dash']],n:'From Babylon he sent letters to the priests in Jerusalem (Jeremiah 29:24–25).'},
 obadiah:{pins:['edom'],n:'"Thus saith the Lord GOD concerning Edom" (Obadiah 1:1).'},
 daniel:{pins:['jerusalem','babylon','shushan'],legs:[['jerusalem','babylon'],['babylon','shushan','dash']],n:'Carried from Jerusalem to Babylon; he saw a vision at Shushan in the province of Elam (Daniel 1:1–6; 8:2).'},
 ezekiel:{pins:['jerusalem','chebar'],legs:[['jerusalem','chebar']],n:'Carried away with King Jehoiachin; he saw visions of God by the river Chebar in the land of the Chaldeans (Ezekiel 1:1–3; 2 Kings 24:15).'},
 haggai:{pins:['jerusalem'],n:'He prophesied "unto the Jews that were in Judah and Jerusalem" (Ezra 5:1).'},
 zechariah:{pins:['babylon','jerusalem'],legs:[['babylon','jerusalem','dash']],n:'His family, the house of Iddo, came up from Babylon with Zerubbabel; he prophesied in Jerusalem (Nehemiah 12:1, 4, 16; Ezra 5:1).'},
 shemaiah_d:{pins:['jerusalem'],n:'He tried to lure Nehemiah into the temple (Nehemiah 6:10).'},
 noadiah:{pins:['jerusalem'],n:'She opposed Nehemiah’s rebuilding of Jerusalem’s wall (Nehemiah 6:14).'},
 malachi:{pins:['jerusalem'],n:'He spoke to the priests at the altar of the LORD (Malachi 1:6–7).'},
 zacharias:{pins:['jerusalem'],n:'He served in the temple; his home was "a city of Juda" in the hill country (Luke 1:9, 39).'},
 anna:{pins:['jerusalem'],n:'She "departed not from the temple" (Luke 2:37).'},
 john_baptist:{pins:['bethabara','aenon'],n:'He baptized at Bethabara beyond Jordan, and at Aenon near Salim (John 1:28; 3:23).'},
 agabus:{pins:['jerusalem','antioch','caesarea'],legs:[['jerusalem','antioch'],['jerusalem','caesarea']],n:'He came from Jerusalem to Antioch, and later from Judaea to Paul at Caesarea (Acts 11:27–28; 21:10).'},
 antioch:{pins:['antioch','seleucia','salamis'],legs:[['antioch','seleucia'],['seleucia','salamis']],n:'From Antioch the Spirit sent Barnabas and Saul out by Seleucia to Cyprus (Acts 13:1–5).'},
 barjesus:{pins:['paphos'],n:'At Paphos on Cyprus (Acts 13:6).'},
 judas_silas:{pins:['jerusalem','antioch'],legs:[['jerusalem','antioch']],n:'Sent from Jerusalem to Antioch with the council’s letter (Acts 15:22, 30).'},
 philips_daughters:{pins:['caesarea'],n:'In Philip’s house at Caesarea (Acts 21:8–9).'},
 john_patmos:{pins:['patmos','ephesus','smyrna','pergamos','thyatira','sardis','philadelphia','laodicea'],legs:[['patmos','ephesus'],['patmos','smyrna'],['patmos','pergamos'],['patmos','thyatira'],['patmos','sardis'],['patmos','philadelphia'],['patmos','laodicea']],n:'On the isle of Patmos he was told to write to the seven churches in Asia (Revelation 1:9, 11).'}
};
const XY = k => { const p = PL[k]; return [(p[1] - 10) * 40, (43 - p[2]) * 40]; };
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function SentMap(box, o) {
 o = o || {}; const root = o.root || '../', W = window.WATCH || [], by = {}; W.forEach(p => by[p.id] = p);
 box.classList.add('smap');
 box.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" aria-label="Map of where the prophets lived and were sent">
  <defs><radialGradient id="smg"><stop offset="0" stop-color="#fff1b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc85a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a20" stop-opacity="0"/></radialGradient>
  <marker id="sma" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f2c063"/></marker></defs>
  <image href="${root}map/world.webp" x="0" y="0" width="1600" height="760" preserveAspectRatio="none"/>
  <image href="${root}map/land.webp" x="960" y="376" width="104" height="128" preserveAspectRatio="none"/>
  <g class="lg"></g><g class="mk"></g></svg>
  <div class="smz"><button type="button" data-z=".7" aria-label="Zoom in">+</button><button type="button" data-z="1.43" aria-label="Zoom out">−</button></div>`;
 const svg = box.querySelector('svg'), gL = box.querySelector('.lg'), gM = box.querySelector('.mk');
 let cam = {x: 1010, y: 440, w: 900}, tgt = {...cam};
 const asp = () => box.clientWidth / Math.max(1, box.clientHeight);
 const clamp = c => { const a = asp(); c.w = Math.max(8, Math.min(c.w, 1600, 760 * a)); const hw = c.w / 2, hh = c.w / a / 2; c.x = Math.max(hw, Math.min(1600 - hw, c.x)); c.y = Math.max(hh, Math.min(760 - hh, c.y)); return c; };
 const fit = (pts, minW) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  const a = asp(); return clamp({x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: Math.max((x1 - x0) * 1.5, (y1 - y0) * 1.6 * a, minW || 40)}); };
 let lastK = 0, raf = 0;
 function frame() {
  const e = reduce() ? 1 : .12; cam.x += (tgt.x - cam.x) * e; cam.y += (tgt.y - cam.y) * e; cam.w = Math.exp(Math.log(cam.w) + (Math.log(tgt.w) - Math.log(cam.w)) * e);
  const h = cam.w / asp(); svg.setAttribute('viewBox', `${cam.x - cam.w / 2} ${cam.y - h / 2} ${cam.w} ${h}`);
  const k = cam.w / Math.max(1, box.clientWidth);
  if (Math.abs(k - lastK) > 1e-7) { lastK = k; svg.querySelectorAll('[data-x]').forEach(n => n.setAttribute('transform', `translate(${n.dataset.x},${n.dataset.y}) scale(${k})`)); svg.style.setProperty('--k', k); gL.querySelectorAll('path').forEach(p => p.setAttribute('stroke-width', (p.dataset.w || 2.6) * k)); }
  raf = requestAnimationFrame(frame);
 }
 frame();
 const look = (v, now) => { tgt = clamp({...v}); if (now) cam = {...tgt}; };
 /* drag and wheel */
 let drag = null;
 box.addEventListener('pointerdown', e => { if (e.target.closest('button,.pick')) return; drag = {x: e.clientX, y: e.clientY, cx: tgt.x, cy: tgt.y}; box.setPointerCapture(e.pointerId); box.classList.add('drag'); });
 box.addEventListener('pointermove', e => { if (!drag) return; const k = cam.w / box.clientWidth; tgt.x = drag.cx - (e.clientX - drag.x) * k; tgt.y = drag.cy - (e.clientY - drag.y) * k; clamp(tgt); cam.x = tgt.x; cam.y = tgt.y; });
 const end = () => { drag = null; box.classList.remove('drag'); };
 box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
 box.addEventListener('wheel', e => { if (!o.wheel) return; e.preventDefault(); tgt.w *= e.deltaY > 0 ? 1.25 : .8; clamp(tgt); }, {passive: false});
 box.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { tgt.w *= +b.dataset.z; clamp(tgt); });
 addEventListener('resize', () => { clamp(tgt); lastK = 0; });

 const at = (xy, inner, cls, attrs) => `<g data-x="${xy[0].toFixed(2)}" data-y="${xy[1].toFixed(2)}" class="${cls || ''}" ${attrs || ''}>${inner}</g>`;
 const lamp = (big, kind) => `${big ? '<circle r="22" fill="url(#smg)" class="pulse"/>' : ''}<circle r="${big ? 7 : 6}" fill="${kind === 'f' ? '#8d9299' : '#f2c063'}" stroke="#2a1a0b" stroke-width="1.6"/>`;
 const pin = () => `<circle r="4.5" fill="#fff6dc" stroke="#7a4a12" stroke-width="2"/>`;
 const lab = (t, dx, dy, anc, cls) => `<text x="${dx}" y="${dy}" text-anchor="${anc || 'start'}" class="${cls || ''}">${esc(t)}</text>`;
 const curve = (a, b) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, bend = Math.min(L * .18, 60);
  return `M${a[0]} ${a[1]} Q${mx - dy / L * bend} ${my + dx / L * bend} ${b[0]} ${b[1]}`; };
 const edge = b => [Math.max(10, Math.min(1590, b[0])), Math.max(10, Math.min(750, b[1]))];

 function clear() { gL.innerHTML = ''; gM.innerHTML = ''; lastK = 0; }
 /* one prophet: home lamp, places, arrows */
 function focus(id) {
  clear(); const p = by[id], s = S[id] || {}; if (!p) return s;
  const pins = s.pins || [];
  if (!pins.length) { look({x: 1010, y: 440, w: 900}); return s; }
  gL.innerHTML = (s.legs || []).map(([a, b, d]) => { let B = XY(b); if (b === 'tarshish') B = edge(B);
   return `<path d="${curve(XY(a), B)}" fill="none" stroke="#f2c063" data-w="${o.lw||2.6}" stroke-linecap="round" ${d ? 'stroke-dasharray="1 6"' : ''} marker-end="url(#sma)" opacity=".95"/>`; }).join('');
  const seen = new Set();
  gM.innerHTML = pins.map((k, i) => { if (seen.has(k)) return ''; seen.add(k); let xy = XY(k); if (k === 'tarshish') xy = edge(xy);
   const left = xy[0] > 1500 || (k === 'tarshish');
   const up = PL[k][3] === 'up';
   return at(xy, (i === 0 ? lamp(true, p.k) : pin()) + lab(PL[k][0], up ? 0 : left ? -10 : 10, up ? -12 : 4, up ? 'middle' : left ? 'end' : 'start', i === 0 ? 'home' : ''), 'pt'); }).join('');
  const pts = pins.map(k => k === 'tarshish' ? edge(XY(k)) : XY(k));
  look(fit(pts, pins.length === 1 ? 60 : 40));
  return s;
 }
 /* one era: a lamp at each place (places within a few miles share one lamp), with a count */
 function era(w) {
  clear(); const list = W.filter(p => p.w === w), cl = [];
  const homes = list.map(p => S[p.id]).filter(s => s && s.pins && s.pins.length).map(s => XY(s.pins[0]));
  const thr = homes.length ? Math.max(14, 34 * fit(homes, 80).w / Math.max(1, box.clientWidth)) : 14; /* about 34 screen pixels */
  list.forEach(p => { const s = S[p.id]; if (!s || !s.pins || !s.pins.length) return; const k = s.pins[0], xy = XY(k);
   let c = cl.find(c => Math.hypot(c.xy[0] - xy[0], c.xy[1] - xy[1]) < thr);
   if (!c) cl.push(c = {xy, places: {}, ps: []});
   c.places[k] = (c.places[k] || 0) + 1; c.ps.push(p); });
  const mx = cl.length ? cl.reduce((a, c) => a + c.xy[0], 0) / cl.length : 0;
  gM.innerHTML = cl.map(c => { const top = Object.entries(c.places).sort((a, b) => b[1] - a[1])[0][0], many = Object.keys(c.places).length > 1;
   const ks = Object.keys(c.places), spread = Math.max(...ks.map(k => Math.hypot(XY(k)[0] - c.xy[0], XY(k)[1] - c.xy[1])));
   const place = many && spread > 20 ? 'Israel and Judah' : PL[top][0].replace(/ ~$/, '') + (many ? ' area' : '');
   const one = c.ps[0].n, t = c.ps.length > 1 ? `${place}: ${c.ps.length} prophets` : (one.length > 26 ? one.slice(0, 24) + '…' : one);
   const left = cl.length > 1 && c.xy[0] > mx + 40;
   return at(c.xy, lamp(false, c.ps.every(p => p.k === 'f') ? 'f' : 't') + (c.ps.length > 1 ? `<text class="n" y="3.5" text-anchor="middle">${c.ps.length}</text>` : '') + lab(t, left ? -10 : 10, 4, left ? 'end' : 'start') + `<rect class="pick" x="-14" y="-14" width="28" height="28" fill="transparent" data-ids="${c.ps.map(p => p.id).join(',')}"/>`, 'pt'); }).join('');
  gM.querySelectorAll('.pick').forEach(r => r.addEventListener('click', () => o.onPick && o.onPick(r.dataset.ids.split(','))));
  if (cl.length) look(fit(cl.map(c => c.xy), 80)); else look({x: 1010, y: 440, w: 900});
  return cl;
 }
 return {focus, era, clear, data: S, places: PL};
}
window.SentMap = SentMap; window.SENT = S;
})();
