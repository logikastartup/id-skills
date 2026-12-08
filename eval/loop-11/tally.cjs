'use strict';
// Loop 11 — tally verdicts against the recorded order.
// Usage (from this folder): node tally.cjs [glm|gemini]
// The PICK is read with a pattern rather than a strict JSON parse: one
// GLM verdict file (longform-3) has a brace mismatch and does not parse.
const fs = require('fs');
const which = process.argv[2] || 'glm';
const dir = which === 'gemini' ? 'gemini' : 'verdicts';
const o = JSON.parse(fs.readFileSync('order.json', 'utf8'));
const t = {}, rows = [];
for (const k of Object.keys(o)) {
  const f = `${dir}/${k}.json`;
  if (!fs.existsSync(f)) { rows.push(k + ' MISSING'); continue; }
  const raw = fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '');
  const picks = [...raw.matchAll(/"PICK"\s*:\s*"VERSION\s*([12])/gi)].map((m) => m[1]);
  if (!picks.length) { rows.push(k + ' NO PICK'); continue; }
  let strict = true; try { JSON.parse(raw); } catch (e) { strict = false; }
  const pa = picks[0] === '1' ? o[k].v1 : (o[k].v1 === 'A' ? 'B' : 'A');
  const win = pa === 'B', s = k.replace(/-\d$/, '');
  t[s] = (t[s] || 0) + (win ? 1 : 0);
  rows.push(`${k.padEnd(13)} V1=Arm${o[k].v1} PICK=V${picks[0]} ${win ? 'WIN ' : 'LOSS'}${strict ? '' : ' (file not strict JSON)'}`);
}
const total = Object.values(t).reduce((a, b) => a + b, 0);
console.log(JSON.stringify(t), 'TOTAL', total, '/25');
console.log(rows.join('\n'));
