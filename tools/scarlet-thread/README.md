# The Scarlet Thread Study: knot data

`site/scarlet-thread/knots.js` is generated, not hand-edited.

1. Edit the knots in `knots_spec.py` (references, Ussher years, art, links).
2. Download a public-domain KJV JSON to `tools/scarlet-thread/en_kjv.json`
   (we used https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json).
3. From the repo root: `python3 tools/scarlet-thread/build_knots.py`

The script quotes every verse straight from the KJV text, so nothing is typed by hand.
