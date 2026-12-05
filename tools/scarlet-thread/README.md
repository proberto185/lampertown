# The Scarlet Thread Study: knot data

`site/scarlet-thread/knots.js` is generated, not hand-edited.

1. Edit the knots in `knots_spec.py` (references, Ussher years, art, links).
2. Download a public-domain KJV JSON to `tools/scarlet-thread/en_kjv.json`
   (we used https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json).
3. From the repo root: `python3 tools/scarlet-thread/build_knots.py`

The script quotes every verse straight from the KJV text, so nothing is typed by hand.

## Presenter lessons

`site/scarlet-thread/lessons.js` (8 lessons, 5 promises each) is generated from `lessons_spec.py`:
`python3 tools/scarlet-thread/build_lessons.py` (run build_knots.py first if knots changed).

Each lesson in presenter mode (`present.html?p=scarlet`) runs 14 steps:
Engage (the rainbow, then the camera travels along the scarlet thread to today's lit knots) →
Instruct (each promise: a promise step, then a kept step where the thread races and the time bar fills) →
Apply (today's arcs in time order, landing on the cross; the last lesson ends at the finale) →
Assess (memory verse card; quick-check questions and answers in the teacher view).
