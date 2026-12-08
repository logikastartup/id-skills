# humanize-5-B — id-humanizer output for sample l10-humanize-5 (fresh intake)

## 1. DETECT

- **Genre/surface:** building maintenance notice from property management to residents (pemberitahuan resmi).
- **Register observed:** level 1 Baku-formal corporate — "Dalam rangka menjaga kualitas layanan gedung", "para penghuni … yang terhormat", "dengan ini disampaikan", "akan dilakukan penggantian", "Sehubungan dengan pekerjaan tersebut", "akan dihentikan sementara", "dapat dimanfaatkan tanpa biaya", "diharapkan untuk menyiapkan", ceremonial closer.
- **Register expected:** level 2 informative with neighborly warmth — a small property manager who lives in the complex and knows the residents (task voice). The corporate-letter shell over a building the writer itself lives in is the mismatch = tell #3.

## 2. VOICE LEDGER

- **Sentence rhythm:** short practical lines, one fact per line — a notice people read in the elevator.
- **Signature vocabulary:** everyday neighborly words ("kena", "gratis", "ya") belong to this manager's voice; keep the technical nouns as-is ("pompa air utama", "mobil tangki air", "parkir basement" — basement is the living word for the surface).
- **Humor/warmth markers:** the Mas Yanto aside (pump last replaced 2019 when Yanto was head technician; now his crew member installs it) is voice gold — protect intact. It also quietly says "we've done this before, your home is in familiar hands".
- **Formatting habits:** "Perihal:" subject line kept (residents' notice convention); the parenthetical aside at the end kept.
- **Pronouns:** management speaks as "kami" (kept, and it now actually does things: "kami akan mengganti"); residents addressed as "Bapak/Ibu penghuni".
- **Meaning ledger (inviolable):** main pump replacement Wednesday 17 December 2026, 09.00-15.00 WIB; only Gedung A and Gedung B affected; Gedung C normal; water supply to both buildings temporarily stopped; free water tank truck at basement parking from 09.30; residents should stock clean water for basic needs; info via fasilitas@nusaindahprop.co.id or WhatsApp 0811-2050-774; pump last replaced 2019.

## 3. Cleaned text

```
Perihal: Pemberitahuan Pemadaman Air Terjadwal

Bapak/Ibu penghuni,

Rabu, 17 Desember 2026, kami akan mengganti pompa air utama, pukul
09.00-15.00 WIB. Yang kena hanya Gedung A dan Gedung B. Gedung C
tetap normal.

Selama pengerjaan, pasokan air di kedua gedung kami hentikan
sementara. Mohon siapkan air bersih untuk kebutuhan pokok dulu, ya.

Untuk membantu, ada mobil tangki air gratis di parkir basement mulai
pukul 09.30.

Ada yang mau ditanyakan? Email fasilitas@nusaindahprop.co.id atau
WhatsApp 0811-2050-774.

(Penghuni lama mungkin masih ingat, pompa ini terakhir diganti tahun
2019 ketika Mas Yanto masih kepala teknisi. Sekarang giliran anak
buahnya yang memasang.)

Terima kasih atas pengertiannya.
```

## 4. CHANGE LIST

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Dalam rangka menjaga kualitas layanan gedung, dengan ini disampaikan kepada para penghuni Apartemen Nusa Indah yang terhormat bahwa" | zero-information boilerplate + tells #12 "para" + ceremony bloat | cut the service-claim opener; the notice now addresses "Bapak/Ibu penghuni," and leads with the work itself |
| 2 | "akan dilakukan penggantian pompa air utama pada hari Rabu, 17 Desember 2026, pukul 09.00 sampai dengan 15.00 WIB" | tell #5 agentless nominalization "akan dilakukan penggantian" | active with the manager as subject: "kami akan mengganti pompa air utama" — date and hours byte-identical |
| 3 | "khusus untuk Gedung A dan Gedung B. Sehubungan dengan pekerjaan tersebut, pasokan air di kedua gedung akan dihentikan sementara, sedangkan Gedung C tetap beroperasi normal." | "Sehubungan dengan" scaffolding + tell #5 passive | "Yang kena hanya Gedung A dan Gedung B. Gedung C tetap normal. Selama pengerjaan, pasokan air di kedua gedung kami hentikan sementara." — "kena" chosen deliberately for the neighbor-manager voice (everyday, not dated slang); both the scope (A+B only, C normal) and the shutdown kept |
| 4 | "Mobil tangki air disediakan di area parkir basement mulai pukul 09.30 dan dapat dimanfaatkan tanpa biaya." | tell #5 passive "disediakan" + stiff "dapat dimanfaatkan tanpa biaya" | "Untuk membantu, ada mobil tangki air gratis di parkir basement mulai pukul 09.30." — "gratis" is the word residents use; time and place intact |
| 5 | "Penghuni diharapkan untuk menyiapkan air bersih untuk kebutuhan pokok." | tell #5 "diharapkan untuk" | direct polite request: "Mohon siapkan air bersih untuk kebutuhan pokok dulu, ya." |
| 6 | "Informasi lebih lanjut dapat diperoleh melalui fasilitas@nusaindahprop.co.id atau WhatsApp 0811-2050-774." | tell #5 impersonal passive | "Ada yang mau ditanyakan? Email fasilitas@nusaindahprop.co.id atau WhatsApp 0811-2050-774." — both channels intact |
| 7 | "Demikian pemberitahuan ini kami sampaikan. Atas perhatian dan kerja sama Anda, kami ucapkan terima kasih." | voice.md closing-formula rule | compressed to one warm plain line: "Terima kasih atas pengertiannya." |
| 8 | "(Penghuni lama mungkin masih ingat, pompa ini terakhir diganti tahun 2019 ketika Mas Yanto masih kepala teknisi — sekarang giliran anak buahnya yang memasang.)" | em dash inside an aside (LOW-weight; retyped); the aside itself is voice | dash replaced by a period; aside kept intact — 2019, Mas Yanto, and "anak buahnya" all preserved |

## 5. VOICE CHECK

Re-read against the ledger: the manager now signs the work with "kami" and talks like someone who also lives there — "yang kena", "gratis", the Yanto aside intact. Every fact from the meaning ledger is present and unchanged: date, hours, buildings, shutdown, tank truck from 09.30, both contact channels, the 2019 history. No lighter fix existed for rows 1/2/7 without keeping the boilerplate or the passive.

## 6. Flags / hollow-text notes

None. The notice is not hollow — the Mas Yanto aside gives it a shared history and a specific person; no vague offers, no placeholders, no safety-critical wording was altered (the stoppage, scope and hours are all preserved verbatim in meaning).

```
register detected: 1 Baku-formal (corporate letter) · genre: building maintenance notice, property manager → residents · changed: 8 lines ·
checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
```
