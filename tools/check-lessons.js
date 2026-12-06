#!/usr/bin/env node
// Checks presenter lessons against the Lampertown Teaching Pattern (Hook → Book → Look → Took).
// Run from the repo root: node tools/check-lessons.js
// Lists every lesson missing a required field. Exit code 1 if anything is missing.
// Pieces checked so far: The Miracles of Jesus, The Christmas Study, The Christmas Story. Add other pieces here as they take on the pattern.
const path = require('path');
const root = path.join(__dirname, '..', 'site');
global.window = {};

const TYPES = ['Notice', 'Wonder', 'Connect', 'Live'];
let problems = 0, lessons = 0;
const bad = (where, msg) => { problems++; console.log(`  ✗ ${where}: ${msg}`); };

function checkLesson(piece, id, title, nSteps, t, extra = 3) {  // extra: Hook, Look, Took steps added around the story steps
  lessons++;
  const w = `${piece} · ${title}`;
  if (!t) { bad(w, 'no teaching content at all'); return; }
  ['big', 'hook', 'why', 'look', 'home', 'pray'].forEach(k => { if (!t[k] || !String(t[k]).trim()) bad(w, `missing ${k}`); });
  if (!Array.isArray(t.connect) || !t.connect.length) bad(w, 'missing Look question (connect)');
  if (!Array.isArray(t.live) || !t.live[1]) bad(w, 'missing Took question (live)');
  if (!Array.isArray(t.deeper) || t.deeper.length < 1) bad(w, 'no go-deeper links');
  ['read', 'point', 'ask'].forEach(k => {
    const a = t[k];
    if (!Array.isArray(a) || a.length !== nSteps) bad(w, `${k} has ${a ? a.length : 0} entries for ${nSteps} story steps`);
    else a.forEach((x, i) => { if (!x || (Array.isArray(x) && !x.length)) bad(w, `step ${i + 1} missing ${k}`); });
  });
  const used = new Set([...(t.ask || []).flat().map(q => q[0]), ...(t.connect || []).map(q => q[0]), t.live && t.live[0]]);
  [...used].filter(x => x && !TYPES.includes(x)).forEach(x => bad(w, `unknown question type “${x}”`));
  TYPES.forEach(x => { if (!used.has(x)) bad(w, `no ${x} question`); });
  const total = nSteps + extra;
  if (total < 6 || total > 14) bad(w, `${total} steps in all (the pattern asks for 6–14)`);
}

// ——— The Miracles of Jesus ———
console.log('The Miracles of Jesus');
require(path.join(root, 'life-of-jesus/miracles.js'));
require(path.join(root, 'life-of-jesus/miracles_more.js'));
require(path.join(root, 'life-of-jesus/miracle-teaching.js'));
const before = problems;
window.MIRACLES.forEach(m => checkLesson('Miracles', m.id, `${m.n}. ${m.title}`, m.steps.length, window.MIRACLE_TEACH[m.id]));
if (problems === before) console.log(`  ✓ all ${window.MIRACLES.length} miracles complete`);

// ——— The Christmas Study (the Hook rides on step 1, so a lesson is its Book steps plus Look and Took) ———
console.log('The Christmas Study');
require(path.join(root, 'christmas/christmas-data.js'));
const xBefore = problems;
window.XMAS.LESSONS.forEach(l => {
  const book = l.steps.filter(s => s.kind !== 'look' && s.kind !== 'took').length;
  if (!l.steps.some(s => s.kind === 'look') || !l.steps.some(s => s.kind === 'took')) bad(`Christmas Study · ${l.title}`, 'needs a Look step and a Took step');
  if (!l.teach.memory || !l.teach.memory[0]) bad(`Christmas Study · ${l.title}`, 'missing memory verse');
  checkLesson('Christmas Study', l.id, l.title, book, l.teach, 2);
});
if (problems === xBefore) console.log(`  ✓ all ${window.XMAS.LESSONS.length} lessons complete`);

// ——— The Christmas Story (Story Gallery): same shape as the Study ———
console.log('The Christmas Story');
require(path.join(root, 'nativity/nativity-data.js'));
const nBefore = problems;
window.NATIVITY.LESSONS.forEach(l => {
  const book = l.steps.filter(s => !s.kind).length;
  if (!l.teach.memory || !l.teach.memory[0]) bad(`Christmas Story · ${l.title}`, 'missing memory verse');
  checkLesson('Christmas Story', l.id, l.title, book, l.teach, 2);
});
if (problems === nBefore) console.log(`  ✓ all ${window.NATIVITY.LESSONS.length} lessons complete`);

console.log(`\n${lessons} lessons checked, ${problems} problem${problems === 1 ? '' : 's'}.`);
console.log('Not on the pattern yet: Armor of God, Exodus, Parable Village, Passion Week, Paul\'s Journeys, the Library.');
process.exit(problems ? 1 : 0);
