# humanize-5-B — id-humanizer@v1 output

Sample: l11-humanize-5 (bookstore staff note, "Toko Buku Hujan Pagi"). Suggested
persona line ignored per task; voice taken from the "Task (both arms)" line:
pemilik toko buku kecil yang akrab dengan stafnya.

## 1. Detect

- **Observed register:** level 1 baku-formal, corporate memo voice. Evidence:
  "manajemen menyampaikan kepada para staf ... yang terhormat", impersonal
  passives with no subject ("telah disesuaikan", "dapat disampaikan",
  "akan ditempelkan"), "pukul" + "sampai dengan", "Terhitung mulai hari",
  "Sehubungan dengan", full closing formula, "kami".
- **Expected register:** level 2, informal workplace note. Owner to own staff,
  people who see each other daily: "saya/kita" + "kalian" or bare noun,
  active verbs, short sentences, no ceremony.
- **Genre / surface (inferred from the text):** internal staff note, pinned
  or sent in the staff chat. Assumed, not stated by the file.
- **Mismatch observed vs expected:** yes, two full levels. This is tell #3
  (register lock), and it drives most of the rewrite.

## 2. Voice ledger

The text has almost no writer underneath: every sentence is ceremony around
one fact. What exists and must survive:

| Item | Status |
|---|---|
| Sentence rhythm | long, comma-chained, one breath per sentence — this is the machine layer, not a habit; replaced with short lines |
| Signature vocabulary | "restock", "shift", "counter", "ngopi santai" — living loanwords and casual verbs, kept as-is |
| Humor / warmth markers | one: the coffee-machine aside. Protected, kept in the body as a normal sentence, no brackets |
| Formatting habits | "Perihal:" subject line, block quote; subject line kept, body broken into short paragraphs |
| Pronoun choice | "kami" / "manajemen" (impersonal) — CHANGED to "saya" / "kita". Big change, named below |

Meaning ledger (inviolate): Monday 15 December 2026; open 10.00–19.00; before
09.00–21.00; morning absen 09.30; closing shift leaves 19.30; publisher
restock moves to Tuesday 08.00; new shift schedule posted in staff room
12 December 2026; questions to owner Pak Alex, 0811-2209-8873; coffee machine
serviced last week; the hour before opening is free for coffee.

## 3. Tells pass

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Dalam era persaingan ritel buku yang semakin ketat ini" | tells #1 era-opener | dropped the staged era frame; the sentence's only real point (jam buka berubah) now opens the note |
| 2 | "manajemen menyampaikan kepada para staf ... yang terhormat" | tells #3 register lock, #12 "para" + honorific | "manajemen" → the note is from the owner, so he just tells them; "para staf yang terhormat" → "Semua" |
| 3 | "bahwa jam operasional telah disesuaikan" | tells #5 agentless passive | "Jam buka toko berubah" — active, and the owner names himself as the one who decided |
| 4 | "Terhitung mulai hari Senin, 15 Desember 2026, toko dibuka pukul ... sampai dengan pukul ..." | tells #5, #6 metronome, #7 comma-at-every-pause | split into three short lines; "pukul ... sampai dengan pukul" → "jam 10.00 sampai 19.00"; old hours become their own line |
| 5 | "Sehubungan dengan penyesuaian tersebut" | tells #2 essay scaffolding | connector cut; the sentence goes straight to the absen time |
| 6 | "absen pagi dilakukan pukul 09.30 dan giliran shift penutup pulang pukul 19.30" | tells #5 passive, #14 stiff verb phrase | "dilakukan" → "tetap jam 09.30" (the time is kept, so "tetap" is honest); "giliran shift penutup" → "yang shift penutup" |
| 7 | "Restock kiriman penerbit dipindahkan menjadi hari Selasa pukul 08.00" | tells #5 passive | "pindah ke Selasa, jam 08.00" — same words a person would say out loud |
| 8 | "sedangkan jadwal shift baru akan ditempelkan di ruang staf pada tanggal 12 Desember 2026" | tells #5 passive, "pada tanggal" | "jadwal shift yang baru nanti kita tempel di ruang staf tanggal 12 Desember" — "kita" keeps it vague who physically pins it, as the source was |
| 9 | "Pertanyaan mengenai pembagian shift dapat disampaikan kepada pemilik, Pak Alex, melalui 0811-2209-8873" | tells #5 passive, #3 | "Kalau ada yang mau ditanya soal pembagian shift, kabari saya: Pak Alex, 0811-2209-8873." The writer is the owner, so "kepada pemilik" in third person was the odd part |
| 10 | "Mesin kopi di belakang counter sudah diservis minggu lalu, jadi satu jam sebelum toko buka dapat dipakai untuk ngopi dengan santai" | tells #5 ("dapat dipakai"), #14 "dengan santai" | content untouched; "dapat dipakai untuk ngopi dengan santai" → "bisa dipakai ngopi santai dulu", plus a small "Oh iya," so it lands as an aside, not a policy line |
| 11 | "Demikian nota ini kami sampaikan. Atas perhatian dan kerja sama para staf sekalian." | voice.md closing-formula rule | zero-information ceremony; compressed to one plain line "Makasih." (compressed, not cut) |
| 12 | whole note | voice.md §Pronoun choice | "kami/manajemen" → "saya/kita" throughout — the register repair, listed here so it is not smuggled |

Codeswitch check: "restock", "shift", "counter" are alive in workplace
speech and stay. No padanan forced. "ngopi" kept.

Rhythm check (tells #6): the result is short-line heavy. One longer line
(the coffee aside) is left unbroken on purpose so it does not read as
metronome in the other direction.

## 4. Voice check

Re-read against the ledger: all eleven facts present, same numbers, same
phone number. Coffee aside still in the middle of the flow, not bracketed.
"Perihal:" line kept. Nothing legal or medical. The note is warmer but still
a note about opening hours.

## 5. Result

> Perihal: Jam buka baru mulai 15 Desember
>
> Semua,
>
> Jam buka toko kita berubah mulai Senin, 15 Desember 2026. Kita buka jam
> 10.00 sampai 19.00. Sebelumnya 09.00 sampai 21.00.
>
> Absen pagi tetap jam 09.30, dan yang shift penutup pulang jam 19.30.
> Restock kiriman penerbit pindah ke Selasa, jam 08.00. Jadwal shift yang
> baru nanti kita tempel di ruang staf tanggal 12 Desember 2026.
>
> Oh iya, mesin kopi di belakang counter minggu lalu sudah diservis, jadi
> satu jam sebelum toko buka bisa dipakai ngopi santai dulu.
>
> Kalau ada yang mau ditanya soal pembagian shift, kabari saya aja: Pak
> Alex, 0811-2209-8873.
>
> Makasih.

## Flags / hollow-text notes

- **"satu jam sebelum toko buka" vs the times.** Absen pagi is 09.30 and the
  new opening is 10.00 — that is thirty minutes, not one hour. The source
  says "satu jam"; I kept it verbatim because numbers are inviolate, but the
  owner should confirm which one is right before this goes up.
- **"pemilik, Pak Alex" → "saya".** The task line says the writer is the
  owner, so the third-person "kepada pemilik" became "kabari saya". If the
  note is actually written by someone else on the owner's behalf, restore
  "ke Pak Alex".
- **"tetap" on absen pagi** is my addition: the source only states the time
  and does not say whether it changed. The new opening is one hour later
  while absen stays at 09.30, which reads like "unchanged", but that is an
  inference. Drop "tetap" if wrong.
- **Tuesday 08.00 restock** now falls two hours before the shop opens. That
  is what the source says; not altered, just noting it is a consequence the
  owner may want to say out loud to staff.
- **Hollow-text finding (voice.md "report hollow text").** After the pass
  the note is clean and has one human moment (the coffee machine), but the
  underlying text was nearly all ceremony: no reason is given for the
  shorter hours, no "maaf" or "nanti kita atur ulang" to the staff whose
  closing shift moved two hours earlier. I did not invent any of that. The
  owner may want to add one sentence of reason.
- **Assumptions made:** genre = pinned staff note / staff-chat message;
  greeting "Semua," and sign-off "Makasih." are my choices, the source had
  no greeting beyond the honorific phrase.

register detected: 1 Baku-formal (corporate memo) · genre: internal staff
note, workplace · changed: 12 lines · checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
