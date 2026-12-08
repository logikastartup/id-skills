'use strict';
/* Loop 11 — build the retained record + results table from the verdict files.
   Usage (from the id-skills folder):  node eval/loop-11/build-record.cjs
   Writes eval/verdicts/loop11-arms.md (every arm verbatim + every verdict
   file from both judges + the order used) and eval/verdicts/loop11-results.md.
   Verdict files are read for their PICK with a pattern and printed raw:
   a few files are not strict JSON (noted in the results file). */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, '..', 'verdicts');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n').trim();
const order = JSON.parse(fs.readFileSync(path.join(ROOT, 'order.json'), 'utf8'));
const skills = ['copy', 'translate', 'humanize', 'longform', 'social'];
const name = { copy: 'id-copy', translate: 'id-translate', humanize: 'id-humanizer', longform: 'id-longform', social: 'id-social' };

const pick = (k, judge) => {
  const raw = read(`${judge === 'gemini' ? 'gemini' : 'verdicts'}/${k}.json`);
  const m = raw.match(/"PICK"\s*:\s*"VERSION\s*([12])/i);
  if (!m) throw new Error(`no PICK in ${judge}/${k}.json`);
  let strict = true; try { JSON.parse(raw); } catch (e) { strict = false; }
  return { raw, v: m[1], strict };
};
const winOf = (k, p) => (p === '1' ? order[k].v1 : order[k].v1 === 'A' ? 'B' : 'A') === 'B';
const fence = (t) => '`'.repeat(Math.max(3, ...[...t.matchAll(/`+/g)].map((x) => x.length + 1)));
const rows = skills.flatMap((sk) => [1, 2, 3, 4, 5].map((n) => {
  const k = `${sk === 'humanize' ? 'humanizer' : sk}-${n}`;
  const g = pick(k, 'glm'), e = pick(k, 'gemini');
  const persona = (g.raw.match(/"persona"\s*:\s*"([^"]+)"/) || [])[1] || '';
  return { sk, n, k, persona, gw: winOf(k, g.v), ew: winOf(k, e.v), gv: g.v, ev: e.v, g, e };
}));

let md = `# loop 11 — retained arms + verdicts from two judges (2026-12-08)

The skills as they stand after loop 9 (commit 933d811), run again on 25
fresh held-out samples, five per writing skill. Two judges scored every
sample blind: GLM-5.4 (low thinking) and Gemini (fast mode). Every arm
and every verdict file lives in this file verbatim. Blinding, per-sample
order, forced picks and the no-rerun rule per id-bench's protocol
([\`../run.md\`](../run.md), [\`../id-bench/references/protocol.md\`](../../id-bench/references/protocol.md)).
Results table: [\`loop11-results.md\`](loop11-results.md).

## Design

- **Writers and judge 1:** GLM-5.4 with low thinking, pinned in a
  project-level agent definition, one fresh agent per arm and per
  judging sample. Earlier rounds used other models (loops 3–8: GLM-5.3
  high thinking, owner-reported; loop 10: GLM-5.3-Flash, owner-reported),
  so scores across rounds are not like-for-like.
- **Judge 2:** Gemini in the browser, "fast" mode, one fresh temporary
  chat per sample. The page does not show the model version; the builder
  selected the everyday/fast mode in the picker before the round and did
  not re-check it on every sample.
- **Samples:** written fresh for this round from prompts that carry no
  rule hints (no banned words, no "avoid" lists), by agents blind to the
  skills. Authored, not model-sampled — treat scores as directional.
- **Arm A (no skill):** a plain one-line instruction, no repo access beyond
  the sample file. Exact instructions — copy: "Tulis ulang iklan ini
  supaya terbaca natural dan menarik." · translate: "Terjemahkan teks ini
  ke bahasa Indonesia yang natural." · humanize: "Perbaiki teks ini agar
  terdengar lebih natural dan manusiawi." · longform: "Tulis artikel dari
  brief ini." · social: "Tulis konten dari brief ini."
- **Arm B (skill):** loads the skill's SKILL.md and the components it
  routes to, full flow, no access to eval records or other skills.
- **Stripping:** Arm B's process notes, ledgers, change lists, tag blocks
  and hand-off lines were removed before judging (\`loop-11/stripped/\`).
- **Judges:** one fresh judge per sample and per judge model, given only
  the persona file, the packet \`loop-11/packets/<sample>.md\` (VERSION 1 /
  VERSION 2) and the 8-field \`id-reader\` JSON schema. Bench question:
  "Which version would you actually act on?" Forced PICK.
- **Order:** randomized per sample by \`crypto.randomInt\` when the packets
  were built, before any judge ran, recorded in \`loop-11/order.json\` and
  reproduced per sample below.
- **Reproduce:** \`node eval/loop-11/assemble.cjs\` rebuilds packets from
  the retained arms (keeps the recorded order).

## Disclosed deviations and limits

- **The two judges are not independent of the writers' family in one
  way:** judge 1 is the same model as the writers. Judge 2 is a different
  vendor's model and was added for that reason.
- **Five GLM verdict files** (copy-1, copy-5, humanizer-2, translate-2,
  longform-1) were saved by the builder from the judge's reply text, not
  written by the judge agent itself. Wording is verbatim; the builder
  only wrapped it in the file.
- **Four verdict files are not strict JSON** (one GLM, three Gemini). The
  PICK line is unambiguous in each; they are marked in the results file
  and printed raw below.
- **Gemini attempts discarded, not reruns of a seen verdict:** four
  chats were thrown away before a verdict was read (two carried text from
  a previous chat, one was sent a wrong clipboard text, one was read
  while still streaming and re-read from the saved chat). No sample was
  judged twice to pick a better answer.
- **Gemini chats touched the owner's account:** the judge ran in the
  owner's logged-in Gemini. Temporary-chat mode was on for the samples
  from copy-3 onward; a few earlier chats were saved in the owner's Gemini
  history and were not deleted.
- **Arm text kept as produced, including flaws:** the skill arm of
  longform-5 contains edit notes in the body ("(hapus kalimat di atas,
  catatan ada di bawah)"), and the no-skill arm of humanizer-3 adds a
  sentence that is not in the source. Both were judged as-is.
- **n=5 per skill.** A one-sample swing is 20 points on a skill row.
  Read the agreement column, not just the totals.

`;
for (const r of rows) {
  const v1 = order[r.k].v1, v2 = v1 === 'A' ? 'B' : 'A';
  const A = read(`arms/${r.sk}-${r.n}-A.md`), B = read(`arms/${r.sk}-${r.n}-B.md`);
  md += `## ${r.k} (judge persona ${r.persona} · V1=Arm${v1} V2=Arm${v2} · GLM: V${r.gv} = ${r.gw ? 'skill' : 'no-skill'} · Gemini: V${r.ev} = ${r.ew ? 'skill' : 'no-skill'})

### Arm A (no skill)

${fence(A)}text
${A}
${fence(A)}

### Arm B (skill${r.gw && r.ew ? '' : ' — lost on at least one judge'}) — full output incl. process notes (stripped for judging)

${fence(B)}text
${B}
${fence(B)}

### Verdict — judge 1, GLM-5.4 low${r.g.strict ? '' : ' (not strict JSON; raw)'}

${fence(r.g.raw)}json
${r.g.raw}
${fence(r.g.raw)}

### Verdict — judge 2, Gemini fast${r.e.strict ? '' : ' (not strict JSON; raw)'}

${fence(r.e.raw)}json
${r.e.raw}
${fence(r.e.raw)}

`;
}
fs.writeFileSync(path.join(OUT, 'loop11-arms.md'), md);

const cnt = (f) => rows.filter(f).length;
const both = cnt((r) => r.gw && r.ew), neither = cnt((r) => !r.gw && !r.ew), split = rows.filter((r) => r.gw !== r.ew);
const lostBoth = rows.filter((r) => !r.gw && !r.ew).map((r) => r.k);
let res = `# loop 11 — results (2026-12-08)

The post-loop-9 skills on 25 fresh held-out samples, scored blind by two
judges. Same model both arms, fresh judges, per-sample randomized order,
forced picks, no reruns. **Skill arm: ${cnt((r) => r.gw)}/25 by GLM-5.4 low,
${cnt((r) => r.ew)}/25 by Gemini fast, ${both}/25 picked by both.** Directional,
not statistics (n=5 per skill). Arms, verdicts and the order used:
[\`loop11-arms.md\`](loop11-arms.md).

| Skill | GLM-5.4 low | Gemini fast | Both judges pick the skill arm | Lost on both judges |
|---|---|---|---|---|
`;
for (const sk of skills) {
  const s = rows.filter((r) => r.sk === sk);
  res += `| ${name[sk]} | ${s.filter((r) => r.gw).length}/5 | ${s.filter((r) => r.ew).length}/5 | ${s.filter((r) => r.gw && r.ew).length}/5 | ${s.filter((r) => !r.gw && !r.ew).map((r) => r.k).join(', ') || '—'} |\n`;
}
res += `| **All** | **${cnt((r) => r.gw)}/25** | **${cnt((r) => r.ew)}/25** | **${both}/25** | ${lostBoth.join(', ')} |

Agreement: the two judges picked the same arm on ${rows.length - split.length}/25 samples. They split on
${split.map((r) => `${r.k} (${r.gw ? 'GLM: skill, Gemini: no-skill' : 'GLM: no-skill, Gemini: skill'})`).join('; ')}.

## Per-sample picks

| Sample | Judge persona | V1 | V2 | GLM pick | Gemini pick | Winner |
|---|---|---|---|---|---|---|
`;
for (const r of rows) {
  const w = r.gw && r.ew ? 'skill' : !r.gw && !r.ew ? 'no-skill' : 'split';
  const note = (x) => `V${x}${x === '1' ? '' : ''}`;
  res += `| ${r.k} | ${r.persona} | Arm ${order[r.k].v1} | Arm ${order[r.k].v1 === 'A' ? 'B' : 'A'} | ${note(r.gv)} = ${r.gw ? 'skill' : 'no-skill'}${r.g.strict ? '' : ' (not strict JSON)'} | ${note(r.ev)} = ${r.ew ? 'skill' : 'no-skill'}${r.e.strict ? '' : ' (not strict JSON)'} | ${w} |\n`;
}
fs.writeFileSync(path.join(OUT, 'loop11-results.md'), res);
console.log(res);
