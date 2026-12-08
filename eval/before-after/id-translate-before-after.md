# id-translate — before / after

The claim: **3/5 across two rounds** (loop 5: 1/2 — the loss became
the UI-path rule below; loop 7: 2/3, the new loss is the same rule's
known per-reader cost). Sample translate-1: a "Getting started" docs
section, EN → ID, same model both arms.

**Latest result: 5/5 by both judges in loop 11 (2026-12-08)**, up from 4/5 in loop 10 — that run is in the
last section of this page. The sections above it are the earlier rounds,
kept as history.

## Before (no skill)

Clean grammar, correct numbers — and one corrupted instruction:

> Kunci API Anda ada di menu **Pengaturan → Kunci**. Cukup setel sekali:

The source said **Settings → Keys** — the actual menu in the app's
English UI. The blind judge (dev-docs) lost the thread exactly there:
*"You do not translate UI labels; that is the one string I need to
click, and now I'm opening the English page to check what the menu is
really called, which by definition means I'm not following this guide
on its own."* Also caught: "lakukan autentikasi", Anda register,
"setel" for an env var — *"It's just visibly a translation, and it
changed an instruction."*

## After (with id-translate)

Register mapped first (semi-formal santai, kamu — developer docs),
parity ledger 7/7 lines verified, UI path kept clickable:

> *API key* kamu ada di **Settings → Keys**. Cukup set sekali:

Same judge: *"This one never tripped the 'ini terjemahan' wire…
keeping job/upgrade/checkout in English is exactly how we talk… I'd
follow this end to end and forward it to my team without checking the
English page."*

## The loss (kept — it is the finding)

translate-2 (merchant email) went the other way: the skill arm kept
**Settings → Delivery** in English, but the judge's app (fb-user, 48)
is Indonesian-localized: *"di aplikasi saya tulisannya Pengaturan,
jadi saya bingung ini menu yang mana…"* She picked the no-skill arm.

Same rule, opposite directions: **UI paths must match the app's actual
UI language** — which differs per reader. Encoded as structures.md #21
+ a ledger rule. The A/B stands as run; re-measuring needs new samples (no-rerun rule). Loop 7 added three samples (changelog docs,
merchant payout email, logistics blog): 2/3 skill picks — the
payout-email loss was this same rule in its trade-off form (the skill
kept "Help Center" English per the unverified-UI rule; the merchant
reader's app and preference are Indonesian — "Pusat Bantuan" won her).

n=5 across two rounds · directional. Full arms + JSONs both rounds:
[`translate-ab.md`](../verdicts/translate-ab.md) ·
[`loop7-arms.md`](../verdicts/loop7-arms.md) · inputs:
[`translate-1.md`](../samples/translate-1.md)–[`translate-5.md`](../samples/translate-5.md)

## Loop 10 — re-measured on fresh samples (2026-12-08)

**4/5.** Five new sources (a pricing FAQ, a fintech onboarding email,
API quickstart docs, a returns article, a release announcement).

The win, translate-3 (API quickstart). **Without:**
Pembayaran sandbox pertama Anda terdiri dari tiga langkah. — the
dev-docs judge: VERSION 1 buka dengan 'Anda' ala surat bank dan menerjemahkan 'source of truth' jadi 'sumber kebenaran' — tanda terjemahan yang langsung mematikan kepercayaan.
**With:** Tiga langkah untuk charge sandbox pertama. —
VERSION 2 baca seperti ditulis dev Indonesia asli — register santai konsisten, 'source of truth' dan 'regenerate' dibiarkan Inggris, tanpa 'Anda'.

The loss, translate-2 (onboarding email): the skill arm warmed the
register to *kamu* and still left the template placeholder in English —
Halo [First name], The fb-user judge: VERSION 2's warm 'kamu' tone is undercut by the English '[First name]' placeholder, which to a scam-wary Facebook reader smells like a mass template.
Finding, open: placeholders are UI strings too and follow the text's
language. Not yet encoded in the skill.
Full arms, verdicts and the order used: [`loop10-arms.md`](../verdicts/loop10-arms.md) · table: [`loop10-results.md`](../verdicts/loop10-results.md).

## Loop 11 — re-measured again, two judges (2026-12-08)

**5/5 by both judges.** The loop-10 loss (a "Halo [First name]," left in
English) did not repeat. translate-1 (a security email): the GLM judge
wrote that the no-skill arm "masih banyak Inggrisnya dan sapaan saja
belum diterjemahkan, jadi saya curiga dan tidak berani ikuti"; the skill
arm had "Halo [Nama depan]" and "autentikasi dua faktor".
[`loop11-results.md`](../verdicts/loop11-results.md) · [`loop11-arms.md`](../verdicts/loop11-arms.md).
