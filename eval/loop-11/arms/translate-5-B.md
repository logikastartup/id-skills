# translate-5-B — id-translate@v1 output

## Step 1 — INTAKE

| Item | Decision |
|---|---|
| Surface | Email macro (canned reply), triggered on escalation of an order-sync failure in the TokoLancar store tool |
| Audience | Merchants (sellers) using TokoLancar; the reader's sync is broken, so they are at least mildly worried |
| Source register | Professional, calm business support email ("Professional, calm English") |
| Target register | **2 — semi-formal santai, informative/transactional lane**: consistent *Anda*, brand speaks as *kami*, no marketing verbs, no emoji, no *Kak* |
| Why not 1 / 3 | Level 1 (baku-formal) would read cold for a product support reply; level 3 (*Kak/kamu*) belongs to marketplace chat, not an escalation email from a SaaS-style tool |
| Persona line in the sample | Ignored, as instructed by the task; register decided from the source |

Register decision stated, not defaulted: professional support email → level 2.

## Step 2 — LEDGER (extracted before drafting)

| # | Line | Type |
|---|---|---|
| 1 | Case number **#48213** — verbatim | number/name |
| 2 | Claim: the case **has been** escalated (done, not promised) to "our senior support team" | claim, plain |
| 3 | Claim: that team "look[s] into integration failures like yours" — habitual, "like yours" included | claim, plain |
| 4 | Claim: "one of them picks it up within **1 business day**" — a person, not the team in the abstract; "within", not "after" | claim + number/unit |
| 5 | "While we dig deeper" — investigation is ongoing, not finished | status claim |
| 6 | Quantifier: "**three** things help us move faster" — exactly three, and they help *speed things up*, not *fix* it | quantifier + strength |
| 7 | Instruction 1: keep the store connected in **Settings → Integrations** | UI path |
| 8 | Claim: disconnecting **resets the queue** (stated flat) | claim, plain |
| 9 | Claim: disconnecting **can** wipe the logs we need — possibility, not certainty | hedge |
| 10 | Instruction 2: note **when** the last order came through and **roughly** how many are missing — "roughly" is part of the instruction | hedge |
| 11 | Instruction 3: hold off on retrying the sync **more than once or twice** — up to one or two retries is fine | quantifier |
| 12 | Claim: hammering it **can** put the store into a **30-minute** cooldown — possibility | hedge + number/unit |
| 13 | Hedge: escalations "**may** take a little longer **on Mondays**" — possibility, small extra, Monday-specific | hedge |
| 14 | Conditional: **if the issue persists past that** — reply to this email and **a human, not a bot**, will take over | condition + disclosure |
| 15 | Template placeholder **[Merchant name]** — kept as a bracket because the source is a reusable macro | form |
| 16 | Salutation / sign-off shape: no sign-off in the source, none added | form (nothing added) |
| 17 | Terms of art: *case*, *order-sync*, *logs*, *sync*, *cooldown*, *queue* | terms of art |

Truth-check on universals: the source has no "all/every/always". "Three things" is a closed list and the target keeps it at three.

Open decision on line 7 (UI path): the sample describes TokoLancar as a fictional Indonesian e-commerce tool but gives no evidence of its UI language. Per structures.md #21 the unverified case is: keep the source form and flag it.

## Step 3 — REWRITE (translation)

---

Subjek: Case [#48213] Anda kini ditangani tim senior kami

Halo [Merchant name],

Terima kasih sudah menunggu. Case sinkronisasi pesanan Anda sudah kami eskalasikan ke tim support senior kami. Mereka memang tiap hari menangani kegagalan integrasi seperti yang Anda alami, dan case Anda akan mulai dikerjakan oleh salah satu dari mereka dalam 1 hari kerja.

Selagi kami memeriksa lebih dalam, ada tiga hal yang bisa membantu mempercepat:

1. Biarkan toko tetap terhubung di **Settings → Integrations**. Sekali diputus, antreannya di-reset dan log yang kami butuhkan bisa ikut terhapus.
2. Catat kapan pesanan terakhir berhasil masuk, dan kira-kira berapa pesanan yang belum masuk.
3. Tahan dulu keinginan menjalankan sinkronisasi ulang lebih dari satu atau dua kali. Terlalu sering dijalankan, toko Anda bisa masuk ke masa tunggu (*cooldown*) 30 menit.

Eskalasi kadang butuh waktu sedikit lebih lama pada hari Senin. Kalau setelah itu masalahnya masih terjadi, balas email ini dan manusia—bukan bot—yang akan mengambil alih percakapannya.

---

## Step 4 — TELLS + PARITY

**Tells pass**

| Tell | Hit? | What I did |
|---|---|---|
| #1 generic opener | No | Opens on the business (case number), as the source does |
| #2 essay scaffolding | No | No "berikut ini adalah" / "dengan demikian" |
| #3 register lock | Checked | Level 2 *Anda/kami* throughout; no slip into *kamu* or *Kak* |
| #4 pronoun mismatch | No | Consistent *Anda*; brand as *kami* |
| #5 agent-bearing passive | One hit, kept deliberately | "dikerjakan oleh salah satu dari mereka" — the agent matters here (a person picks it up within the deadline), so the *oleh* carries information rather than hiding the writer. Flagged as a judgement call. |
| #6 metronome rhythm | Checked | Short opener, longer explanatory sentence, three list items of differing length, two closing sentences |
| #7 comma at every pause | Minor risk | Reduced commas; let some clauses run |
| #8 semicolons | No | None |
| #9 zero "!" / "…" | Not a hit | Calm register; source has none either |
| #10 calqued metaphors | Fixed in draft | "dig deeper" → "memeriksa lebih dalam" (plain verb, not "menyelami"); "hammering it" → "terlalu sering dijalankan"; "pick it up" → "mulai dikerjakan"; "came through" → "berhasil masuk"; "hold off" → "tahan dulu"; "take over" → "mengambil alih" |
| #11 word-for-word order | Rewritten | The "human, not a bot" aside kept as an unspaced em-dash insertion per EYD III.F |
| #12 "para" | No | None |
| #13 UI register flattening | No | Imperatives are specific ("Biarkan…", "Catat…") |
| #14 soulless / stiff verb | Watched | "Tahan dulu keinginan…" is a little formal; kept because it is the natural ID way to say "hold off" without inventing a warning the source does not make |
| #15 punctuation register mismatch in chat | No | Email surface, not chat; formal unspaced dash is appropriate |
| #16 unspecified offer | No | Nothing is called special; no numbers invented |

No tell reaches the rewrite threshold. The one agent-bearing passive is listed above with its reason.

**Ledger re-walk against the draft**

| # | Present? | Note |
|---|---|---|
| 1 | Yes | #48213 verbatim in the subject |
| 2 | Yes | "sudah kami eskalasikan" — completed action |
| 3 | Yes, with one wording note | "tiap hari menangani" renders the habitual "look into" — "tiap hari" is an idiom of habit in ID, not a frequency claim; see flags |
| 4 | Yes | "salah satu dari mereka dalam 1 hari kerja" — person + unit kept; "dalam" = within |
| 5 | Yes | "Selagi kami memeriksa lebih dalam" |
| 6 | Yes | "ada tiga hal yang bisa membantu mempercepat" — "bisa" added as a politeness softener; the source's "help" is already a plain claim that they do help. See flags: this is a slight softening. |
| 7 | Yes, flagged | Kept English; TokoLancar UI language unverified |
| 8 | Yes | "antreannya di-reset" — flat, no hedge |
| 9 | Yes | "bisa ikut terhapus" — possibility kept |
| 10 | Yes | "kapan pesanan terakhir berhasil masuk, dan kira-kira berapa pesanan yang belum masuk" — "roughly" kept |
| 11 | Yes | "lebih dari satu atau dua kali" |
| 12 | Yes | "bisa masuk ke masa tunggu (cooldown) 30 menit" — possibility + duration |
| 13 | Yes | "kadang butuh waktu sedikit lebih lama pada hari Senin" — "kadang" = *may*; see flags on hedge weight |
| 14 | Yes | "Kalau setelah itu masalahnya masih terjadi … manusia—bukan bot—yang akan mengambil alih percakapannya" |
| 15 | Yes | `[Merchant name]` kept as a template variable |
| 16 | Yes | No sign-off added |
| 17 | Yes | See terms table below |

Ledger: 17/17 lines verified, with 3 wording judgements flagged below rather than hidden.

**Stay-English decisions**

| Term | Choice | Reason |
|---|---|---|
| case | English | "kasus" reads like a police report in a support macro; Indonesian support desks say *case* |
| order-sync / sync | *sinkronisasi* (absorbed, widely used) | Not in the codeswitch table, so judged by usage: *sinkronisasi* is the living word, not a stiff padanan |
| order | *pesanan* | The standard Indonesian e-commerce word; *order* would be the chat-register choice |
| logs | *log* | Unadapted, unitalicized inside a list item; platform vocabulary |
| queue | *antrean* | Native and common in Indonesian UI copy |
| cooldown | *masa tunggu* + *(cooldown)* gloss | No settled Indonesian term; the gloss keeps the probe term visible without forcing an untranslated word on a non-technical merchant |
| reset | *di-reset* | Everyday Indonesian usage |
| integration | *integrasi* | Absorbed loanword |
| support | *support* | Kept in the team name; *dukungan* would be misleading here |

## Step 5 — DELIVER

The translation is the block under Step 3.

Notes / flags:

- **UI path unverified.** "Settings → Integrations" is kept in English because the sample does not say whether TokoLancar's interface is Indonesian-localized. If the product UI is in Indonesian, the path must become "Pengaturan → Integrasi" to match what the merchant actually sees on screen. Confirm against the live app before sending the macro.
- **Hedge weight on "may take a little longer on Mondays".** Rendered as "kadang butuh waktu sedikit lebih lama pada hari Senin". "Kadang" (sometimes) is the closest natural ID rendering of a hedged *may* here; a literal "mungkin" would read as though the writer doubts their own schedule. A native reader should confirm this carries the same weight and does not read as a firmer "sometimes" than the source intends.
- **Slight softening on line 6.** The source says three things "help us move faster" (a plain statement). The target says "bisa membantu mempercepat" (can help). The softener is habitual politeness in Indonesian instructions, but it is technically a small reduction in strength, so it is recorded rather than passed over.
- **Habitual rendering on line 3.** "Mereka memang tiap hari menangani…" uses "tiap hari" as an idiom of routine. If a reader takes it as a literal frequency claim, "memang biasa menangani" is the safer variant; the native pass should decide.
- **"Past that" is ambiguous in the source.** "If the issue persists past that" most plausibly means *beyond the Monday delay*, and the target reads it that way ("Kalau setelah itu…"). It could also mean *beyond the 1-business-day pickup*. Not resolved by the source; no extra specificity was invented.
- **Agent-bearing passive kept once** ("dikerjakan oleh salah satu dari mereka") because who acts is part of the claim (a named individual within the team, within a deadline).
- **Placeholders are intentional.** `[Merchant name]` stays because the source is a reusable macro, which is the one case where a bracket may ship.
- **"Thank you for your patience"** became "Terima kasih sudah menunggu" — plainer and more common in Indonesian support mail than a literal "atas kesabaran Anda".

```
register: 2 semi-formal santai, informative/transactional lane (Anda/kami) (from professional, calm business support email) · surface: email macro (canned escalation reply) ·
structures changed: phrasal verbs re-rendered as plain verbs (pick up / dig deeper / came through / hold off / hammering / take over); "human, not a bot" kept as an unspaced EYD em-dash insertion; long source sentences split; imperative list kept; one agent-bearing passive retained for the "one of them" claim ·
ledger: 17/17 lines verified (3 wording judgements flagged in Notes) · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```
