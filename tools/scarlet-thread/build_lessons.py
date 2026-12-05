import json, re, sys
sys.path.insert(0, 'tools/scarlet-thread')
from lessons_spec import L
kjv = json.load(open('tools/scarlet-thread/en_kjv.json', encoding='utf-8-sig')); IDX = {b['name']: i for i, b in enumerate(kjv)}
s = open('site/scarlet-thread/knots.js').read()
K = json.loads(s[s.index('window.KNOTS = ') + 15:s.rindex(']') + 1]); order = {k['id']: i for i, k in enumerate(K)}
def verse(ref):
    m = re.match(r'^(.+?) (\d+):(\d+)$', ref); t = kjv[IDX[m.group(1)]]['chapters'][int(m.group(2)) - 1][int(m.group(3)) - 1]
    t = re.sub(r'\s*…:.*$', '', t); t = re.sub(r'\s+([,;:.?!)])', r'\1', t).strip()
    return t, ref.replace('Psalms ', 'Psalm ')
out = []
for l in L:
    l = dict(l); t, r = verse(l['verse']); l['verse'] = {'t': t, 'r': r}
    for k in l['knots']: assert k['id'] in order, k['id']
    ORD = {'kings': ['G40', 'S23', 'S28', 'S30', 'S31']}
    if l['id'] in ORD: l['knots'] = sorted(l['knots'], key=lambda k: ORD[l['id']].index(k['id']))
    for f in ('big', 'hook', 'why', 'home', 'pray', 'live'): assert l.get(f), (l['id'], f)
    assert 2 <= len(l['obj']) <= 4 and len(l['check']) >= 2
    out.append(l)
js = ('// The Scarlet Thread lesson series for presenter mode. Built by tools/scarlet-thread/build_lessons.py from lessons_spec.py.\n'
      'window.ST_LESSONS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
open('site/scarlet-thread/lessons.js', 'w').write(js)
print(len(out), 'lessons,', sum(len(l['knots']) for l in out), 'knots,', len(js) // 1024, 'KB')
