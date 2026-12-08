'use strict';
/* Loop 10 — build the retained record + results table from the verdict files.
   Usage (from the id-skills folder):  node eval/loop-10/build-record.cjs
   Writes eval/verdicts/loop10-arms.md (every arm verbatim + every verdict
   JSON + the order used) and eval/verdicts/loop10-results.md (table). */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname);
const OUT = path.join(ROOT, '..', 'verdicts');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n').trim();
const order = JSON.parse(fs.readFileSync(path.join(ROOT, 'order.json'), 'utf8'));
const key = (sk, n) => `${sk === 'humanize' ? 'humanizer' : sk}-${n}`;
const skills = ['copy', 'translate', 'humanize', 'longform', 'social'];
const rows = [];
const tally = {};
const pickLines = [];

let md = `# loop 10 — retained arms + verdict JSONs (2026-12-08)

Companion to the loop-10 re-measurement: the skills as refined in loop 9
(commit 933d811) run against fresh held-out samples, five per writing
skill (25 samples × no-skill/skill = 50 arms, 25 fresh judges × 2
versions = 50 verdict JSONs). Every arm and every verdict lives in this
file verbatim. Arm construction, blinding, per-sample order
randomization, forced picks, and the no-rerun rule per id-bench's
protocol ([\`../run.md\`](../run.md), [\`../id-bench/references/protocol.md\`](../../id-bench/references/protocol.md)).
Results table: [\`loop10-results.md\`](loop10-results.md).

## Design

- **Model, both arms and all judges:** one base model for everything
  — the builder's subagent model, so the skill is the only difference
  between arms. The owner reports the subagents ran on GLM-5.3-Flash;
  the builder did not capture the model id in-session, and an earlier
  version of this record named the wrong model. Earlier rounds (loops
  3–8) are reported by the owner as GLM-5.3 with high thinking, so
  loop 10 is NOT a like-for-like comparison with them: skill version,
  model and samples all changed at once.
- **Arm A (no skill):** a plain one-line instruction, no repo access beyond
  the sample file. Exact instructions — copy: "Tulis ulang iklan ini
  supaya terbaca natural dan menarik." · translate: "Terjemahkan teks ini
  ke bahasa Indonesia yang natural." · humanize: "Perbaiki teks ini agar
  terdengar lebih natural dan manusiawi." · longform: "Tulis artikel dari
  brief ini." · social: "Tulis konten dari brief ini."
- **Arm B (skill):** loads the skill's SKILL.md and the components it
  routes to, full flow, no access to eval records or other skills.
- **Stripping:** Arm B's process notes, ledgers, change lists, tag blocks
  and hand-off lines were removed before judging
  (\`loop-10/stripped/\`); judges saw text only.
- **Judges:** one fresh agent per SAMPLE, given only its persona file, the
  packet \`loop-10/packets/<sample>.md\` (VERSION 1 / VERSION 2), and the
  8-field \`id-reader\` JSON schema. Bench question: "Which version would
  you actually act on?" Forced PICK.
- **Order:** randomized per sample by \`crypto.randomInt\` when the packets
  were built, before any judge ran, and recorded in
  \`loop-10/order.json\` (reproduced per sample below).
- **Reproduce:** \`node eval/loop-10/assemble.cjs\` rebuilds packets from
  the retained arms (keeps the recorded order).

## Disclosed deviations and limits

- **Arms were batched, judges were not.** One agent produced all five
  samples of a (skill, arm) pair sequentially instead of a fresh agent
  per sample — a throughput choice that lets later samples in a batch
  see earlier ones. Judges were strictly one fresh agent per sample.
- **Samples are authored, not model-sampled.** The 25 inputs were written
  by builder subagents from embedded prompts, blind to the skills, on
  surfaces the earlier rounds did not use. Raw copy and stiff inputs are
  deliberately typical; they are not wild catches.
- **Co-evolution + authorship coupling stand as before:** personas were
  tuned on earlier runs of the same skill family, and one builder
  authored the samples, the prompts, the personas' earlier tuning and the
  skills under test. Treat every score as **directional, not statistics**
  (n=5 per skill).
- **Not re-measured in loop 10:** the id-reader wild before/after (loop
  3) and the two instruction-language experiments (loops 7–8). Their
  records stand as dated history.

`;

for (const sk of skills) {
  for (let n = 1; n <= 5; n++) {
    const k = key(sk, n);
    const v = JSON.parse(read(`verdicts/${k}.json`).replace(/^```[a-z]*\n|```$/g, ''));
    const v1 = order[k].v1, v2 = v1 === 'A' ? 'B' : 'A';
    const pickArm = v.PICK.match(/VERSION\s*([12])/)[1] === '1' ? v1 : v2;
    const win = pickArm === 'B';
    const persona = v['VERSION 1'].persona || '';
    const sample = read(`samples/l10-${sk}-${n}.md`).match(/\*\*Surface:\*\*\s*([^·\n]+)/);
    const A = read(`arms/${sk}-${n}-A.md`), B = read(`arms/${sk}-${n}-B.md`);
    const fence = (t) => '`'.repeat(Math.max(3, ...[...t.matchAll(/`+/g)].map((m) => m.length + 1)));
    const pickNo = v.PICK.match(/VERSION\s*([12])/)[1];
    md += `## ${k} (${(sample ? sample[1].trim() : sk)} · judge ${persona} · V1=Arm${v1} V2=Arm${v2} · PICK: V${pickNo} = ${win ? 'skill' : 'no-skill'})
\n### Arm A (no skill)\n\n${fence(A)}text\n${A}\n${fence(A)}\n\n### Arm B (${win ? sk : 'skill — LOST'}) — full output incl. process notes (stripped for judging)\n\n${fence(B)}text\n${B}\n${fence(B)}\n\n### Verdicts\n\nV1: ${JSON.stringify(v['VERSION 1'])}\n\nV2: ${JSON.stringify(v['VERSION 2'])}\n\nPICK: ${v.PICK} — ${v.reason}\n\n`;
    tally[sk] = (tally[sk] || 0) + (win ? 1 : 0);
    rows.push({ k, sk, n, persona, win, v1, v2, pickNo: v.PICK.match(/VERSION\s*([12])/)[1], reason: v.reason });
  }
}
fs.writeFileSync(path.join(OUT, 'loop10-arms.md'), md.replace(/\n{4,}/g, '\n\n\n'));

const total = Object.values(tally).reduce((a, b) => a + b, 0);
const name = { copy: 'id-copy', translate: 'id-translate', humanize: 'id-humanizer', longform: 'id-longform', social: 'id-social' };
let res = `# loop 10 — results (2026-12-08)

The loop-9 skills, re-measured on 25 fresh held-out samples. Same model
both arms, fresh blind persona judges, per-sample randomized order,
forced picks, no reruns. **Skill arm: ${total}/25** — directional, not
statistics (n=5 per skill). Arms, verdicts and the order used:
[\`loop10-arms.md\`](loop10-arms.md).

| Skill | Skill-arm picks | Samples the skill arm lost |
|---|---|---|
`;
for (const sk of skills) {
  const lost = rows.filter((r) => r.sk === sk && !r.win).map((r) => r.k);
  res += `| ${name[sk]} | ${tally[sk]}/5 | ${lost.length ? lost.join(', ') : '—'} |\n`;
}
res += `| **All** | **${total}/25** | ${rows.filter((r) => !r.win).map((r) => r.k).join(', ')} |

## Per-sample picks

| Sample | Judge persona | V1 | V2 | PICK | Winner |
|---|---|---|---|---|---|
`;
for (const r of rows) res += `| ${r.k} | ${r.persona} | Arm ${r.v1} | Arm ${r.v2} | V${r.pickNo} | ${r.win ? 'skill' : 'no-skill'} |\n`;
fs.writeFileSync(path.join(OUT, 'loop10-results.md'), res);
console.log(res);
