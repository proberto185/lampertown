"""Builds site/catalog.json: everything in Lampertown a teacher's notes can link to.

Run from the repo root after adding or changing stories:
    python3 tools/build-catalog.py
(needs Python with Playwright: pip install playwright && playwright install chromium)

It reads the presenter hookups (LTP adapters) in each story page, so every step's link opens the presenter at that
exact step, and it reads the map's own data (roots.js, the Library and Miracles pins, timeline.js) for stories and people.

Each entry: k kind (lesson | step | story | person | place), t title, s where it sits (story / lesson), x short text,
r Scripture references [[book, c1, v1, c2, v2], ...], u link to present it or see it, o link to open it normally,
n names to look for in notes (people and places), p the story's name.
"""
import json, os, subprocess, sys, time, socket
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')
PORT = 8799

JS = r"""
async () => {
  const ad = window.LTP.adapter, R = window.BibleRefs;
  const refs = t => R.find(String(t || '')).map(x => [x.b, x.c1, x.v1, x.c2, x.v2]);
  const out = [];
  for (const L of ad.lessons()) {
    const st = ad.steps(L.id) || [], all = [];
    st.forEach((s, i) => { const r = refs(s.ref); all.push(...r);
      out.push({k: 'step', t: s.title, s: L.title, x: String(s.cap || '').slice(0, 220), r, u: `present.html?p=${PIECE}#${encodeURIComponent(L.id)}/${i}`}); });
    out.push({k: 'lesson', t: L.title, s: '', x: String(L.sub || '').slice(0, 220), r: [...refs(L.sub), ...all].slice(0, 40), u: `present.html?p=${PIECE}#${encodeURIComponent(L.id)}/0`, o: OPEN});
  }
  return out;
}
"""

PIECES = [  # presenter key, page, name, where it opens normally
    ('creation', 'creation/index.html', 'Creation', 'creation/index.html'),
    ('fall', 'fall/index.html', 'The Fall', 'fall/index.html'),
    ('nativity', 'nativity/index.html', 'The Christmas Story', 'nativity/index.html'),
    ('christmas', 'christmas/index.html', 'The Christmas Study', 'christmas/index.html'),
    ('exodus', 'exodus/index.html', 'The Exodus', 'exodus/index.html'),
    ('paul', 'pauls-journeys/index.html', "Paul's Journeys", 'pauls-journeys/index.html'),
    ('passion', 'passion-week/index.html', 'Passion Week', 'passion-week/index.html'),
    ('parables', 'parable-village/index.html', 'Parable Village', 'parable-village/index.html'),
    ('library', 'library/present-stage.html', 'The Library', 'library/index.html'),
    ('well', 'well/index.html', 'The Well', 'well/index.html'),
    ('churches', 'churches/index.html', 'The Seven Churches', 'churches/index.html'),
    ('tabernacle', 'tabernacle/present-stage.html', 'The Tabernacle', 'index.html#tabernacle'),
    ('vine', 'vine/present-stage.html', 'The Vine Study', 'index.html#vine'),
    ('ark', 'noahs-ark/present-stage.html', "Noah's Ark and the Flood", 'noahs-ark/index.html'),
    ('david', 'david-goliath/present-stage.html', 'David and Goliath', 'david-goliath/index.html'),
    ('covenants', 'covenants/present-stage.html', 'The Covenants Study', 'covenants/index.html'),
    ('prophets', 'prophets/present-stage.html', 'The Prophets', 'prophets/index.html'),
    ('joseph', 'joseph/present-stage.html', 'Joseph: From the Pit to the Palace', 'joseph/index.html'),
]

MAP_JS = r"""
() => {
  const R = window.BibleRefs, refs = t => R.find(String(t || '')).map(x => [x.b, x.c1, x.v1, x.c2, x.v2]);
  const out = [], LIVES = window.LIVES, name = {};
  LIVES.forEach(l => name[l[0]] = l[1]);
  const L = window.LINKS || {};
  // map stories
  for (const s of window.STORIES) {
    out.push({k: 'story', t: s.title, s: s.place, x: String(s.sum || '').slice(0, 220), r: refs(s.ref + ' ' + (s.range || '')),
      u: 'index.html#story-' + s.id, o: s.built && L[s.link] ? L[s.link] + (s.hash || '') : '', who: (s.people || []).map(p => name[p]).filter(Boolean)});
  }
  // people on the timeline
  for (const l of LIVES) {
    const nm = String(l[1]).replace(/\s*\(.*\)$/, '');
    out.push({k: 'person', t: l[1], s: '', x: l[8] || '', r: refs(l[7]), u: 'index.html#life-' + l[0], n: [nm]});
  }
  // places named in the stories: one entry per place that has stories
  const places = {};
  for (const s of window.STORIES) {
    const p = String(s.place || '').split(/[,(]| to | and | near /)[0].trim();
    if (!p || /unknown|^the /i.test(p) || p.length < 3) continue;
    (places[p] = places[p] || []).push(s.title);
  }
  for (const [p, ts] of Object.entries(places)) out.push({k: 'place', t: p, s: '', x: ts.slice(0, 6).join(' · '), r: [], u: 'index.html#story-' + window.STORIES.find(s => String(s.place).startsWith(p)).id, n: [p]});
  // the Miracles of Jesus (their own presenter)
  for (const m of window.MIRACLES) {
    out.push({k: 'lesson', t: m.title, s: '', x: (m.place || '') + (m.refs ? ' · ' + m.refs : ''), r: refs(m.refs), u: 'life-of-jesus/present.html#m-' + m.id, o: 'life-of-jesus/index.html#m-' + m.id, p: 'The Miracles of Jesus'});
  }
  // the Armor of God
  const A = window.ARMOR_DATA;
  out.push({k: 'lesson', t: 'The Armor of God', s: '', x: 'Put on the whole armour of God, then stand on the wall against the fiery darts.', r: refs('Ephesians 6:10-18'), u: 'armor-present.html#intro', o: 'index.html#armor', p: 'The Armor of God'});
  for (const id of [...A.ORDER, 'prayer']) { const pc = A.PC[id];
    out.push({k: 'step', t: pc.name, s: 'The Armor of God', x: pc.verse, r: refs([pc.ref, ...(pc.roots || []).map(r => r[0]), pc.who && pc.who.ref].join('; ')), u: 'armor-present.html#' + id, p: 'The Armor of God'}); }
  A.DARTS.forEach((d, i) => out.push({k: 'step', t: 'Dart: “' + d.lie + '”', s: 'The Armor of God', x: d.v, r: refs(d.r), u: 'armor-present.html#dart-' + i + '-a', p: 'The Armor of God'}));
  return out;
}
"""


def main():
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try: socket.create_connection(('localhost', PORT), 0.2).close(); break
            except OSError: time.sleep(0.1)
        base = f'http://localhost:{PORT}/'
        items = []
        with sync_playwright() as p:
            br = p.chromium.launch()
            pg = br.new_page()
            for key, url, name, open_url in PIECES:
                pg.goto(base + url + '?present')
                pg.wait_for_function('window.LTP && window.LTP.adapter', timeout=20000)
                pg.add_script_tag(url=base + 'bible-refs.js')
                got = pg.evaluate(JS.replace('${PIECE}', key).replace('OPEN', json.dumps(open_url)))
                for g in got: g['p'] = name
                items += got
                print(f'{name}: {len(got)}')
            pg.goto(base + 'teach.html')
            for f in ['bible-refs.js', 'roots.js', 'library_stories.js', 'miracle_pins.js', 'timeline.js', 'life-of-jesus/miracles.js', 'armor_data.js']:
                pg.add_script_tag(url=base + f)
            got = pg.evaluate(MAP_JS)
            for g in got: g.setdefault('p', {'story': 'The map', 'person': 'People', 'place': 'Places'}.get(g['k'], ''))
            items += got
            print(f'map, people, places, miracles, armor: {len(got)}')
            br.close()
        for g in items:  # keep the file small
            for k in list(g):
                if g[k] in ('', [], None): del g[k]
        out = os.path.join(ROOT, 'catalog.json')
        with open(out, 'w') as f:
            json.dump({'built': time.strftime('%Y-%m-%d'), 'items': items}, f, ensure_ascii=False, separators=(',', ':'))
        print(f'{len(items)} entries, {os.path.getsize(out) // 1024} KB -> site/catalog.json')
    finally:
        srv.terminate()


if __name__ == '__main__':
    main()
