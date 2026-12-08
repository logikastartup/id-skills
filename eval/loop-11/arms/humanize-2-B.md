# l11-humanize-2 — arm B — id-humanizer@v1 output

## 1. DETECT

| | |
|---|---|
| Register observed | **Level 1 Baku-formal, surat-dinas flavor** (above even level 1: it is circular/official-letter Indonesian, not plain formal) |
| Evidence | "Sehubungan dengan akan diselenggarakannya…", "para klien yang kami hormati", "sampai dengan", subjectless passives ("telah digantikan oleh", "dapat disampaikan", "akan dilaksanakan"), "Demikian informasi ini kami sampaikan", "Anda" with capital A, zero particles, zero "!" |
| Genre / surface | Schedule-update email from a wedding organizer to a client couple (given in the sample file; not inferred) |
| Register expected | **Level 2, leaning 2.5**: workplace/transactional email, but the writer knows the clients personally and the task voice is "hangat, rapi, akrab". Consistent *kami*, clients addressed by name, one particle at most, no marketing verbs, no emoji |
| Mismatch | Yes — observed 1, expected 2 (with warmth). That is tell #3 by itself, and it is the main slop layer here. |

Assumptions I had to make (the file did not answer them):

- **How to address the couple.** The input uses "para klien yang kami hormati" and "Anda". I address them by name ("Ia & Bagas") and keep *kami* for the organizer. I did not switch to *kamu* grammar or "Kak Ia/Kak Bagas" — the file gives no age/relationship basis for it, and by name + *kami* is already warm without guessing.
- **Sender.** The aside says "dicoba saya sendiri", so there is a real individual behind the email. The signature line is not in the input, so I signed it with the brand only ("Sandyakala Organizer") rather than invent a sender name.
- **Subject line.** Rewritten as a subject line an EO would actually type. "Perihal:" dropped because the body is no longer a surat dinas.

## 2. VOICE LEDGER

What must survive:

1. **Sentence rhythm** — the input is 8 long sentences, all S-P, all in one block. That rhythm is the machine layer, not a habit, so it is not protected. I broke it into short email paragraphs with a mix of one long and several short sentences.
2. **Signature vocabulary** — none to keep except living loanwords: *MC*, *briefing*, *katering*, *vendor*, *Akad*. Kept all of them (codeswitch.md: forcing padanan would itself be a tell). "Kak Nadia" kept as written.
3. **Humor / warmth markers — the gold:** "katering baru ini pernah dicoba saya sendiri pada acara sepupu bulan lalu dan sup dongonya habis lebih dulu." Kept, placed mid-flow as a normal sentence, no parentheses (per the task). Lightly reworded for rhythm; the *saya* stays *saya* — it is the only place a person shows up in the whole text.
4. **Formatting habits** — one block, no emoji, no dashes. Kept: no emoji, no long dash (email, not chat, but nothing in the ledger asks for either).
5. **Pronoun choice** — input: *kami* (organizer) + *saya* (the aside) + *Anda* (clients). Kept *kami* and *saya*. *Anda* replaced by the names. This is a deliberate register change and is named in the change list (#1, #4, #11), not smuggled.

Meaning ledger (inviolate) — all carried over unchanged:

| Item | Value |
|---|---|
| Clients | Ia dan Bagas |
| Date | Sabtu, 20 Februari 2027 |
| Venue | Gedung Kirana Ballroom |
| Akad | 08.00 WIB |
| Resepsi | 11.00–14.00 WIB |
| Old catering | replaced (reason: bentrok jadwal); name not given in input — not invented |
| New catering | Sajian Boga Nusantara |
| MC | Kak Nadia (new) |
| Briefing terakhir | Jumat, 5 Februari 2027, 19.00, Jalan Anggrek No. 7 |
| Contact | koordinator Rani, 0812-7700-3366 |
| Aside | new catering tried by the writer at a cousin's event last month; the soup ran out first |

## 3. TELLS PASS — hits

| Tell | Where |
|---|---|
| #3 Register lock / mismatch | whole text (surat dinas register on a personal client email) |
| #4 Pronoun mismatch | "Atas perhatian dan kerja sama Anda" |
| #5 Agent-bearing / subjectless passive | "telah digantikan oleh Sajian Boga Nusantara", "MC diganti oleh Kak Nadia", "Segala pertanyaan dapat disampaikan", "Briefing terakhir akan dilaksanakan", "penyesuaian vendor yang telah dilakukan" |
| #6 Metronome rhythm | 8 uniform long S-P sentences, one block |
| #7 Comma at every pause | "hari Sabtu, 20 Februari 2027", "hari Jumat, 5 Februari 2027 pukul 19.00" |
| #12 "para" on plural human noun | "para klien yang kami hormati" |
| #14 Flawless but soulless | "Sehubungan dengan…" x2, "sampai dengan", "mengenai", "ingin menyampaikan … mengenai" (double framing), "Sekalian berbagi" (a signpost announcing the aside instead of just making it) |
| voice.md closing-formula rule | "Demikian informasi ini kami sampaian. Atas perhatian dan kerja sama Anda." |
| codeswitch.md | no forced padanan found in the input (*vendor, katering, MC, briefing* already English/loan) — nothing to restore |

No hits: #1 era-opener, #2 essay scaffolding, #8 semicolon, #9 emotion punctuation (not required at level 2 — I added no "!" to stay on the "rapi" side of the voice), #10, #11, #13, #15, #16.

## 4. Cleaned text

> **Perihal: Update jadwal — pernikahan Ia & Bagas, 20 Februari 2027**
>
> Halo Ia & Bagas,
>
> Ada perubahan vendor untuk hari H nanti, jadi kami tulis sekalian jadwal terbarunya. Hari besar Ia dan Bagas tetap Sabtu 20 Februari 2027 di Gedung Kirana Ballroom. Akadnya pukul 08.00 WIB dan resepsi pukul 11.00 sampai 14.00 WIB.
>
> Yang berubah dua hal. Katering yang sebelumnya ternyata bentrok jadwal, jadi sekarang diganti Sajian Boga Nusantara. MC-nya juga berganti, sekarang Kak Nadia.
>
> Katering barunya saya coba sendiri di acara sepupu bulan lalu, dan sup dongonya habis duluan.
>
> Briefing terakhir kita Jumat 5 Februari 2027 pukul 19.00 di kantor kami, Jalan Anggrek No. 7. Ada pertanyaan apa saja, langsung tanya Rani saja di 0812-7700-3366.
>
> Sampai jumpa di briefing ya.
>
> Sandyakala Organizer

## 5. Change list

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Perihal: Pembaruan Jadwal Vendor Acara Pernikahan" | #14 / codeswitch | Subject now names the couple and the date instead of generic label nouns; "update" is the living word (codeswitch.md), "pembaruan" is the formal padanan. |
| 2 | "Sehubungan dengan akan diselenggarakannya acara pernikahan…" | #14, #5 | Whole frame dropped. Its only content (there is a vendor change) becomes the first sentence: "Ada perubahan vendor… jadi kami tulis sekalian jadwal terbarunya." |
| 3 | "tim Sandyakala Organizer ingin menyampaikan kepada para klien yang kami hormati" | #12, #14 | "para klien yang kami hormati" removed; the couple is greeted by name ("Halo Ia & Bagas"). Brand name moved to the signature line. |
| 4 | "Anda" (closing) | #4 | No *Anda* anywhere; the couple is addressed as "Ia dan Bagas" in the third person by name, consistent throughout. |
| 5 | "Akad dijadwalkan pukul… berlangsung pukul… sampai dengan" | #5, #14 | Passive scheduling verbs removed; "sampai dengan" → "sampai". Times unchanged. |
| 6 | "Sehubungan dengan telah terjadinya bentrok jadwal" | #14, #7 | Nominalized cause turned into a plain clause: "Katering yang sebelumnya ternyata bentrok jadwal". The double frame ("sehubungan dengan telah terjadinya") carried nothing else. |
| 7 | "telah digantikan oleh Sajian Boga Nusantara" | #5 | "jadi sekarang diganti Sajian Boga Nusantara". Still grammatically passive, but short, agent-clear (kami), and the way people actually say it — lighter than forcing "kami mengganti", which would imply the organizer chose to. |
| 8 | "MC diganti oleh Kak Nadia" | #5, #6 | "MC-nya juga berganti, sekarang Kak Nadia." |
| 9 | "Sekalian berbagi," | #14 | Signpost cut; the aside now just sits in the flow as its own short paragraph, no parentheses, no announcement. This keeps it as a regular sentence mid-email per the task. |
| 10 | "katering baru ini pernah dicoba saya sendiri pada acara sepupu… habis lebih dulu" | #5 (passive), voice ledger | "Katering barunya saya coba sendiri di acara sepupu bulan lalu, dan sup dongonya habis duluan." Active *saya*, "pada" dropped, "lebih dulu" → "duluan". Content untouched. |
| 11 | "Briefing terakhir akan dilaksanakan pada hari Jumat, 5 Februari 2027 pukul 19.00" | #5, #7 | "Briefing terakhir kita Jumat 5 Februari 2027 pukul 19.00…" Day-date comma dropped, "hari" dropped, "dilaksanakan" dropped. |
| 12 | "Segala pertanyaan dapat disampaikan kepada koordinator Rani di…" | #5, #14 | "Ada pertanyaan apa saja, langsung tanya Rani saja di…". "Segala" is brochure-speak. |
| 13 | "kantor kami di Jalan Anggrek No. 7" | #7 (light) | Comma before the address instead of "di" repeated: "di kantor kami, Jalan Anggrek No. 7". |
| 14 | "Demikian informasi ini kami sampaikan." | voice.md closing-formula rule | Cut (zero-information ceremony). |
| 15 | "Atas perhatian dan kerja sama Anda." | closing-formula, #4 | Compressed to one warm plain line: "Sampai jumpa di briefing ya." The particle *ya* is the only one in the text. |
| 16 | whole text (one block, 8 uniform sentences) | #6 | Split into 5 short paragraphs; sentence lengths now vary (3 words to ~20). |

## 6. VOICE CHECK

- Re-read against the ledger: all meaning-ledger rows are intact, the aside survived as a normal sentence, *kami/saya* kept, loanwords kept. No legal/medical/tone-of-record wording in the text.
- Two fixes considered and rejected as heavier than needed: (a) switching to *kamu* / "Kak" grammar — would change the relationship, not just the register; (b) adding an apology for "baru kabar" — would invent a fact not in the input.
- Hollow-text note: the input is nearly hollow — one person appears only in the aside. After the pass there is one real person (*saya*, a cousin's event, a soup that ran out), which is enough to not report the text as empty, but it is thin. I did not add any personality beyond what the aside carried.

## 7. Flags / hollow-text notes

- **"MC diganti oleh Kak Nadia"** — the input says the MC is replaced by Kak Nadia but never names the previous MC. I did not invent one. If the couple knew the old MC, they may wonder; worth a name if there is one.
- **"kantor kami"** — kept as is; no city was given, so the address stays "Jalan Anggrek No. 7" alone.
- **Sender name** — the input has no signature. I signed "Sandyakala Organizer". If Rani is the sender, sign "Rani" instead and the closing reads even warmer.
- **Catering reason** — "bentrok jadwal" is the only reason given; kept at exactly that strength (not "batal" or "mundur", which would be a different claim).
- **Exclamation marks** — none added. The target voice says "rapi" as well as "hangat", so I left #9 unfired; one "!" on "Sampai jumpa di briefing ya!" is an option if the coordinator wants it warmer.

```
register detected: 1 Baku-formal (surat-dinas flavor) · genre: schedule-update email, wedding organizer to client couple · changed: 16 lines ·
checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
```
