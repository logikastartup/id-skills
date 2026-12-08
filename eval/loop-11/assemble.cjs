'use strict';
/* Loop 11 — build blind judge packets from the retained arms.
   Usage (from the id-skills folder):  node eval/loop-11/assemble.cjs
   - extracts the finished text from each skill-arm output (process notes,
     ledgers, change lists, tag blocks are dropped — judges see text only)
   - randomizes VERSION 1/2 per sample, records the order in order.json
   - writes packets/<sample>.md for the fresh judges
   Idempotent: re-running keeps an existing order.json and skips samples
   whose arms are not both on disk yet. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const have = (p) => fs.existsSync(path.join(ROOT, p));

const TABLE = require('./strip-table.cjs');
function strip(skill, n) {
  const k = `${skill}-${n}`;
  if (!TABLE[k]) throw new Error('no strip rule for ' + k);
  const [S, E, dropHeading] = TABLE[k];
  const lines = read(`arms/${skill}-${n}-B.md`).split('\n');
  let start;
  if (S instanceof RegExp) start = lines.findIndex((l) => S.test(l));
  else if (S.source === 'AFTER ## Process notes') start = lines.findIndex((l, i) => i > lines.findIndex((x) => /^## Process notes/.test(x)) && /^## /.test(l));
  if (S.source === 'AFTER TITLE') start = lines.findIndex((l, i) => i > lines.findIndex((x) => /^# /.test(x)) && l.trim() !== '');
  if (start < 0) throw new Error('text start not found ' + k);
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) if (E.test(lines[i])) { end = i; break; }
  let out = lines.slice(dropHeading ? start + 1 : start, end).join('\n').trim();
  out = out.replace(/^-{3,}\n|\n-{3,}$/g, '').replace(/\n-{3,}\n/g, '\n\n').trim();
  if (!out) throw new Error('empty text ' + k);
  return out + '\n';
}

const skills = ['copy', 'translate', 'humanize', 'longform', 'social'];
const key = (sk, n) => `${sk === 'humanize' ? 'humanizer' : sk}-${n}`;
const samples = [];
for (const s of skills) for (let n = 1; n <= 5; n++) {
  if (!have(`arms/${s}-${n}-A.md`) || !have(`arms/${s}-${n}-B.md`)) continue;
  const meta = read(`samples/l11-${s}-${n}.md`).match(/\*\*Suggested persona:\*\*\s*(?:\(general[^)]*\)\s*)?([a-z-]+)/);
  if (!meta) throw new Error('persona not found ' + s + '-' + n);
  samples.push({ skill: s, n, k: key(s, n), persona: meta[1], A: read(`arms/${s}-${n}-A.md`).trim() + '\n', B: strip(s, n) });
}

const orderPath = path.join(ROOT, 'order.json');
const order = have('order.json') ? JSON.parse(fs.readFileSync(orderPath, 'utf8')) : {};
for (const s of samples) if (!order[s.k]) order[s.k] = { v1: crypto.randomInt(2) ? 'A' : 'B', coin: crypto.randomInt(2) };
fs.writeFileSync(orderPath, JSON.stringify(order, null, 2) + '\n');

fs.mkdirSync(path.join(ROOT, 'packets'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'stripped'), { recursive: true });
for (const s of samples) {
  const v1 = order[s.k].v1, v2 = v1 === 'A' ? 'B' : 'A';
  fs.writeFileSync(path.join(ROOT, 'stripped', `${s.k}.md`), s.B);
  fs.writeFileSync(path.join(ROOT, 'packets', `${s.k}.md`), `# ${s.k}\n\n## VERSION 1\n\n${s[v1]}\n## VERSION 2\n\n${s[v2]}`);
  console.log(s.k.padEnd(14), s.persona.padEnd(16), 'V1=' + v1, 'V2=' + v2, 'A', s.A.split(/\s+/).length + 'w', 'B', s.B.split(/\s+/).length + 'w');
}
