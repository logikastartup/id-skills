'use strict';
/* Loop 10 — build blind judge packets from the retained arms.
   Usage (from the id-skills folder):  node eval/loop-10/assemble.cjs
   - strips process notes / tag blocks from the skill arms (text only)
   - randomizes VERSION 1/2 per sample, records the order in order.json
   - writes packets/<skill>-<n>.md for the fresh judges
   Idempotent: re-running keeps an existing order.json. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname);
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const between = (text, startRe, endRe) => {
  const lines = text.split('\n');
  const s = lines.findIndex((l) => startRe.test(l));
  if (s < 0) throw new Error('start not found ' + startRe);
  let e = lines.length;
  for (let i = s + 1; i < lines.length; i++) if (endRe.test(lines[i])) { e = i; break; }
  return lines.slice(s + 1, e).join('\n').trim() + '\n';
};
const fenced = (text, afterRe) => {
  const lines = text.split('\n');
  let from = 0;
  if (afterRe) { from = lines.findIndex((l) => afterRe.test(l)); if (from < 0) throw new Error('after not found ' + afterRe); }
  const open = lines.findIndex((l, i) => i > from && /^```/.test(l));
  const close = lines.findIndex((l, i) => i > open && /^```$/.test(l));
  return lines.slice(open + 1, close).join('\n').trim() + '\n';
};

function strip(skill, n) {
  const t = read(`arms/${skill}-${n}-B.md`);
  switch (skill) {
    case 'copy': return between(t, /^## Final copy/, /^(register:|⚠️)/);
    case 'social': return between(t, /^## Hasil/, /^---$/);
    case 'humanize': return fenced(t, /^## 3\. Cleaned text/);
    case 'translate': return between(t, /^## Terjemahan \(ID\)/, /^## Notes \/ flags/);
    case 'longform': return between(t, /^---$/, /^```/);
    default: throw new Error(skill);
  }
}

const skills = ['copy', 'translate', 'humanize', 'longform', 'social'];
const key = (sk, n) => `${sk === 'humanize' ? 'humanizer' : sk}-${n}`;
const samples = [];
for (const s of skills) for (let n = 1; n <= 5; n++) {
  const meta = read(`samples/l10-${s}-${n}.md`).match(/\*\*Suggested persona:\*\*\s*(?:\(general[^)]*\)\s*)?([a-z-]+)/);
  if (!meta) throw new Error('persona not found ' + s + '-' + n);
  samples.push({ skill: s, n, persona: meta[1], A: read(`arms/${s}-${n}-A.md`).trim() + '\n', B: strip(s, n) });
}

const orderPath = path.join(ROOT, 'order.json');
const order = fs.existsSync(orderPath) ? JSON.parse(fs.readFileSync(orderPath, 'utf8')) : {};
for (const s of samples) {
  const k = key(s.skill, s.n);
  if (!order[k]) order[k] = { v1: crypto.randomInt(2) ? 'A' : 'B', coin: 'crypto.randomInt(2)' };
}
fs.writeFileSync(orderPath, JSON.stringify(order, null, 2) + '\n');

fs.mkdirSync(path.join(ROOT, 'packets'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'stripped'), { recursive: true });
for (const s of samples) {
  const k = key(s.skill, s.n);
  const v1 = order[k].v1, v2 = v1 === 'A' ? 'B' : 'A';
  fs.writeFileSync(path.join(ROOT, 'stripped', `${k}.md`), s.B);
  fs.writeFileSync(path.join(ROOT, 'packets', `${k}.md`),
    `# ${k}\n\n## VERSION 1\n\n${s[v1]}\n## VERSION 2\n\n${s[v2]}`);
  console.log(k.padEnd(14), s.persona.padEnd(16), 'V1=' + v1, 'V2=' + v2, 'A', s.A.split(/\s+/).length + 'w', 'B', s.B.split(/\s+/).length + 'w');
}
