import json, re, sys
sys.path.insert(0, 'tools/scarlet-thread')
from knots_spec import S, G, W, CAUTION

kjv = json.load(open('tools/scarlet-thread/en_kjv.json', encoding='utf-8-sig'))
NAMES = [b['name'] for b in kjv]
ALIAS = {'Psalms': 'Psalms', 'Song of Solomon': 'Song of Solomon'}
IDX = {n: i for i, n in enumerate(NAMES)}

def verse(ref):
    m = re.match(r'^(.+?) (\d+):(\d+)(?:[-–](\d+))?$', ref)
    if not m: raise SystemExit('bad ref ' + ref)
    book, c, v1, v2 = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4)
    if book not in IDX: raise SystemExit('unknown book ' + book + ' in ' + ref)
    ch = kjv[IDX[book]]['chapters'][c - 1]
    v2 = int(v2) if v2 else v1
    t = ' '.join(ch[v - 1] for v in range(v1, v2 + 1))
    show = ref.replace('Psalms ', 'Psalm ').replace('-', '–')
    t = re.sub(r'\s*…:.*$', '', t)
    t = re.sub(r'\s+([,;:.?!)])', r'\1', t); t = re.sub(r'\s{2,}', ' ', t)
    t = t.strip(); t = re.sub(r'[,;:]$', '…', t)
    return t, show

CH = [len(b['chapters']) for b in kjv]; TOT = sum(CH); START = [sum(CH[:i]) for i in range(66)]
def bpos(ref):
    m = re.match(r'^(.+?) (\d+):', ref); b = IDX[m.group(1)]
    return round((START[b] + int(m.group(2)) - 0.5) / TOT, 5)

def yr(y):
    if y is None: return ''
    return f'{-y} BC' if y < 0 else f'AD {y}'

def waited(k, ym, yk):
    if k in W: return W[k]
    n = yk - ym
    if ym < 0 < yk: n -= 1
    if n <= 0: return 'Kept that same year'
    if n == 1: return 'Kept about a year later'
    return f'Kept about {n:,} years later'

EX = {
 'exodus': ('../exodus/index.html', 'Walk through the Exodus'),
 'passion': ('../passion-week/index.html', 'Follow Passion Week'),
 'miracles': ('../life-of-jesus/index.html', 'See the miracles of Jesus'),
 'parables': ('../parable-village/index.html', 'Visit Parable Village'),
 'paul': ("../pauls-journeys/index.html", "Follow Paul's journeys"),
 'library': ('../library/index.html', 'Open the Library'),
 'tabernacle': ('../index.html#tabernacle', 'Walk through the Tabernacle'),
 'wayhome': ('../way-home/index.html', 'Walk The Way Home'),
}
HEROES = ['eden','moriah','judah','passover','covenant','veil','serpent','rahab','david','lamb','king','white']
ECHO = {
 'eden': 'Garden to garden: where the light fell in Eden, the risen Jesus stands.',
 'moriah': 'The same ridge: Isaac carried the wood; Jesus carried the cross.',
 'judah': 'A newborn of Judah in lamplight, and the King of the Jews in Bethlehem.',
 'passover': 'The doorposts and lintel become the wood of the cross.',
 'covenant': 'Moses lifts the basin over the people; Jesus lifts the cup.',
 'veil': 'The veil that kept the way shut is torn from top to bottom.',
 'serpent': 'Lifted up on the same hill: look and live.',
 'rahab': 'Every wall fell except the one with the scarlet cord.',
 'david': 'A messenger brings the word: Nathan to David, Gabriel to Mary.',
 'lamb': 'Silent before the one seated: the lamb before the shearer, Jesus before Pilate.',
 'king': 'The same road, empty and then full: your King comes.',
 'white': 'Rows of scarlet become rows of robes made white.',
}

out = []
for kind, rows in (('s', S), ('g', G)):
    for r in rows:
        k, title, made, kept, mq, kq, ym, yk, art, ex, grp = r
        mt, ms = verse(mq); kt, ks = verse(kq)
        o = {'id': k, 'k': kind, 't': title, 'made': made, 'kept': kept, 'mq': ms, 'mt': mt, 'kq': ks, 'kt': kt,
             'ym': ym, 'yk': yk, 'ymL': yr(ym), 'ykL': yr(yk), 'w': waited(k, ym, yk) if (ym is not None and yk is not None) or k in W else '',
             'grp': grp, 'ex': EX[ex][0], 'exL': EX[ex][1]}
        if art.startswith('H:'):
            h = art[2:]; o['hero'] = h; o['seal'] = HEROES.index(h) + 1; o['echo'] = ECHO[h]
            o['a'] = f'img/{h}_promise.webp'; o['b'] = f'img/{h}_kept.webp'
        elif art.startswith('I:'): o['img'] = f'img/{art[2:]}.webp'
        elif art.startswith('X:'): o['img'] = '../' + art[2:]
        if k in CAUTION: o['note'] = CAUTION[k]
        o['mp'] = bpos(mq); o['kp'] = bpos(kq)
        out.append(o)

assert len(out) == 180, len(out)
assert len({o['id'] for o in out}) == 180
def sortkey(o):
    y = o['ym'] if o['ym'] is not None else o['yk']
    return (y, 0 if o['k'] == 'g' else 1, int(o['id'][1:]))
out.sort(key=sortkey)
js = ('window.BOOKS = ' + json.dumps([[b['name'], len(b['chapters'])] for b in kjv]) + ';\n'
      '// The Scarlet Thread Study: all 180 knots, in the order the promises were made.\n'
      '// Built by tools/build_knots.py from the knot list (KJV text taken from a public-domain KJV, not typed by hand).\n'
      '// k: "s" = scarlet knot (about Christ), "g" = gold knot (God keeps His word). ym/yk = year made/kept (negative = BC).\n'
      'window.KNOTS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
open('site/scarlet-thread/knots.js', 'w').write(js)
print(len(out), 'knots,', len(js) // 1024, 'KB')
import os
for o in out:
    for f in [o.get('img'), o.get('a'), o.get('b')]:
        if f and not os.path.exists(os.path.join('site/scarlet-thread', f)): print('MISSING', o['id'], f)
