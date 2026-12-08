# l11-translate-4 — arm B — id-translate@v1 run

## Step 1: INTAKE

| Item | Value |
|---|---|
| Source | "What's new" in-app release note, Gerakin 4.2 (fictional Indonesian fitness app) |
| Surface | In-app release note (bulleted, short closing paragraph) |
| Audience | Existing Gerakin users who update the app; general consumers, mixed age |
| Source register | Casual but professional (contractions, "don't panic", idiom, no slang) |
| Target register | **2 semi-formal santai**, informative flavour: consistent *kamu*, plain verbs, no marketing verbs, no emoji, no slang (not level 3/4: this is a product surface, not a chat) |

Reasoning: the mapping table sends "professional docs" to level 2. The source has a few casual touches ("has your back", "don't panic"), which I keep as light colloquial Indonesian (*nggak*, *kabar baik*) but without dropping into *gaul*. The sample file's "Suggested persona" line was ignored as instructed.

Assumptions I made (nothing in the sample answers them):

- The app's UI language is **unknown**. Per structures.md #21 and ledger.md #2, I kept the source form of the menu path and flagged it (see Notes / flags).
- No contact channel is named in the source ("let us know"), so none was invented.

## Step 2: LEDGER (extracted before drafting)

| # | Type | Line | Note |
|---|---|---|---|
| 1 | Name/version | Gerakin, version 4.2 | verbatim |
| 2 | Claim | Streak stays alive if you move at least 20 minutes a day | "at least" = minimum, keep the hedge direction |
| 3 | Claim (change) | One missed day a week no longer wipes the streak out | "no longer" = a change from before; "a week" quantifier |
| 4 | Claim | Every Monday you get a free "rest day" | weekly quantifier; "free" |
| 5 | Claim (change) | Heart-rate zones are now personal | "now" |
| 6 | Claim | Zones adapt after every run | "every" |
| 7 | UI path + action | Check **Profile → Training zones** after your next session | bold kept; language unverified |
| 8 | Claim (launch) | Audio coaching in Indonesian is live for the 5K plan | scope: 5K plan only |
| 9 | Claim | Pace cues every 400 meters | number + unit |
| 10 | Bug (past) | Watch sync used to choke on long interval sets | past state, "long" qualifier |
| 11 | Fix claim | That is fixed; syncing now takes under 5 seconds | "under" = strict bound, not "about" |
| 12 | Rollout hedge | Update rolls out gradually over 2 weeks | hedge: not everyone gets it at once |
| 13 | Reassurance | Missing pieces in the meantime is normal | must not strengthen into "everything works" |
| 14 | Conditional | If the issue persists after updating, log out and back in once | conditional + "once" |
| 15 | Request | Then let us know | sequence: after the re-login |

Links: none. Disclosures: none. Terms of art: streak, rest day, 5K, heart-rate zones, interval sets, pace.

## Step 3 + 4: REWRITE, TELLS pass, PARITY re-walk

Tells pass over the draft:

| Tell | Result |
|---|---|
| #2 essay scaffolding | none; opens on the feature list |
| #3 register lock | checked: *kamu* throughout, no *Anda*, no *Kak* |
| #4 pronoun mismatch | none |
| #5 agent-bearing passive | none; the fix is stated as "sudah kami perbaiki" (brand as agent, active) |
| #6 metronome rhythm | sentence lengths varied inside each bullet |
| #7 comma at every pause | no |
| #8 semicolon | source semicolon ("that's fixed, and…") dropped, replaced by a full stop |
| #9 punctuation | no "!" or "…" added: the source has none, adding them would change tone |
| #10 calqued metaphors | "wipes it out" → *menghapus*; "has your back" → *aman*; "choke on" → *macet*; "landed" → *sampai*; "rolls out" → *dirilis bertahap* |
| #11 word-for-word | bullets restructured (see structures note) |
| #12 "para" | none |
| #13 UI register flattening | n/a (no buttons) |
| #14 soulless | kept "Kabar baiknya" as the one conversational beat |
| #15 chat punctuation | no dashes |
| #16 vague offer | n/a (no offer) |

Structures applied: #1 (drafted from ledger, bullets re-cut), #7 (first bullet split into two sentences), #8 (subject drop: "Cek … setelah sesi berikutnya"), #16 (source semicolon dropped for the casual register), #18 (no comma before "dan" without a clause boundary), #19 (no italics on stay-English words: casual register, markdown UI surface), #21 (UI path kept in source form, flagged).

Parity re-walk against the final draft: 15/15 lines present at the same strength. Line 11: "under 5 seconds" rendered as *kurang dari 5 detik* (strict bound kept). Line 12: "gradually" kept as *bertahap*. Line 13: "normal" kept as *wajar*. Line 14: "once" kept as *sekali*.

---

## Terjemahan

## Yang baru di Gerakin 4.2

- **Streak:** cukup bergerak 20 menit sehari, streak-mu tetap hidup. Dan kalau ketinggalan sehari dalam seminggu, streak-mu nggak langsung terhapus. Caranya, setiap Senin kamu dapat "rest day" gratis.
- Zona detak jantung sekarang personal: zona ini menyesuaikan diri setelah setiap lari. Cek **Profile → Training zones** setelah sesi berikutnya.
- Coaching suara berbahasa Indonesia sudah bisa dipakai di program 5K, lengkap dengan aba-aba tempo setiap 400 meter.
- Sinkronisasi jam tangan dulu suka macet kalau ketemu sesi interval yang panjang. Itu sudah kami perbaiki. Sinkronisasi sekarang selesai kurang dari 5 detik.

Update ini kami rilis bertahap dalam 2 minggu, jadi kalau ada yang belum sampai, itu wajar. Kalau masalahnya masih muncul setelah update, coba log out lalu log in sekali. Setelah itu kabari kami, ya.

**Notes / flags:**

- **UI path (Profile → Training zones):** bahasa antarmuka aplikasi tidak bisa saya verifikasi. Saya mempertahankan bentuk sumber sesuai aturan. Kalau UI Gerakin berbahasa Indonesia, ganti ke nama menu yang persis sama dengan yang tampil di aplikasi (misalnya "Profil → Zona latihan") sebelum terbit.
- **"At least 20 minutes":** draf menulis "cukup bergerak 20 menit sehari", yang artinya 20 menit itu batas minimum. Kalau tim produk ingin batasnya lebih tegas, pakai "bergerak minimal 20 menit sehari".
- **"If the issue persists":** sumber tidak menyebut masalah yang mana (sinkronisasi jam tangan? fitur yang belum muncul?). Saya terjemahkan apa adanya tanpa menebak; sebaiknya penulis sumber yang memperjelas.
- **"Let us know":** sumber tidak menyebut saluran kontak (email, menu bantuan di aplikasi). Tidak saya tambahkan.
- **Istilah yang tetap Inggris:** *streak*, *rest day*, *5K*, *log out / log in*, plus nama menu. Ini pilihan gaya aplikasi konsumen; tidak dimiringkan karena registernya santai.

```
register: 2 semi-formal santai (from casual-professional) · surface: in-app release note ·
structures changed: first bullet split in two and reordered around the Monday rest day; source semicolon replaced by a full stop; "has your back" / "wipes it out" / "choke on" / "landed" / "rolls out" re-expressed as plain Indonesian verbs; passive fix turned active ("sudah kami perbaiki"); UI path kept in source form ·
ledger: 15/15 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```
