'use strict';
/* Loop 11 — per-output map from a skill-arm file to its finished text.
   Each skill run laid its output out differently, so the start and end of
   the text are named per file: [start line pattern, end line pattern, dropStartHeading].
   Everything outside (intake, ledgers, tells passes, change lists, tag
   blocks, word counts) is process and never reaches a judge. */
module.exports = {
  'copy-1': [/^## Finished copy/, /^## Process notes/, true],
  'copy-2': [/^## Copy final/, /^## 5\. Tag/, true],
  'copy-3': [/^## Finished copy/, /^## Intake/, true],
  'copy-4': [/^## Final copy/, /^```|^---$/, true],
  'copy-5': [/^## 3\. Final copy/, /^## 4\./, true],
  'humanize-1': [/^## Hasil \(cleaned text\)/, /^## Proses/, true],
  'humanize-2': [/^## 4\. Cleaned text/, /^## 5\./, true],
  'humanize-3': [/^## Hasil \(teks/, /^## Proses/, true],
  'humanize-4': [/^## Rewritten text/, /^## Change list/, true],
  'humanize-5': [/^## 5\. Result/, /^## Flags/, true],
  'longform-1': [/^## Hasil akhir/, /^---$|^## Catatan|^```|^type:/, true],
  'longform-2': [/^# /, /^---$|^## Catatan proses/, false],
  'longform-3': [/^# /, /^---$|^## Catatan proses/, false],
  'longform-4': [/^# Nama besar/, /^```|^type:|^Piece word count/, false],
  'longform-5': [/^# /, /^---$|^## Catatan proses/, false],
  'social-1': [/^## Script video/, /^## Pemeriksaan tells/, true],
  'social-2': [/^## Hasil akhir/, /^## Catatan proses/, true],
  'social-3': [/AFTER TITLE/, /^---$|^## Catatan proses/, false],
  'social-4': [/^## Hasil akhir/, /^\(±170 kata/, true],
  'social-5': [/^## Post/, /^\(Jumlah kata post/, true],
  'translate-1': [/^## 3\. Hasil terjemahan/, /^## Notes/, true],
  'translate-2': [/^## Translation/, /^## TELLS/, true],
  'translate-3': [/^## Terjemahan/, /^Notes \/ flags/, true],
  'translate-4': [/^## Terjemahan/, /^\*\*Notes \/ flags/, true],
  'translate-5': [/^## Step 3/, /^## Step 4/, true],
};
