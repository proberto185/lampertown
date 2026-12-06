// Builds site/admin-geo.json (map shapes for the admin portal). Run in a folder with: npm i d3-geo world-atlas us-atlas topojson-client topojson-simplify i18n-iso-countries
// site/vendor-d3-geo.js is esbuild's bundle of: export {geoEqualEarth, geoAlbersUsa} from 'd3-geo' (--format=iife --global-name=LTGeo)
import fs from 'node:fs';
import {geoEqualEarth, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import countries from 'i18n-iso-countries';
import {presimplify, simplify} from 'topojson-simplify';
const world = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
let us = JSON.parse(fs.readFileSync('node_modules/us-atlas/states-albers-10m.json'));
us = simplify(presimplify(us), 1.5);
const W = 960, H = 470;
const feats = feature(world, world.objects.countries).features.filter(f => f.id !== '010' && f.properties.name !== 'Antarctica'); // no Antarctica
const proj = geoEqualEarth().fitSize([W, H], {type: 'FeatureCollection', features: feats});
const p = geoPath(proj).digits(1);
const out = {world: {w: W, h: H, scale: proj.scale(), translate: proj.translate(), countries: feats.map(f => ({id: countries.numericToAlpha2(f.id) || ({Kosovo: 'XK'})[f.properties.name] || '', n: f.properties.name, d: p(f)})).filter(c => c.d)},
  us: {w: 975, h: 610, states: feature(us, us.objects.states).features.map(f => ({n: f.properties.name, d: geoPath().digits(1)(f)}))}};
const s = JSON.stringify(out);
fs.writeFileSync('/home/claude/lampertown/site/admin-geo.json', s);
console.log('geo bytes', s.length, out.world.countries.length, out.us.states.length, out.world.countries.filter(c=>!c.id).map(c=>c.n));
