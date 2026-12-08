---
name: id-reader
description: Read Indonesian text as a specific Indonesian reader persona (6 shipped personas: shopee-ibu, startup-linkedin, wa-buyer, dev-docs, tiktok-viewer, fb-user) and emit a structured verdict — understood/trusted/would_act, the line that lost them, cheese flags. Use to evaluate Indonesian copy, docs, articles, or social posts before publishing or to benchmark changes. The reader grades by ear, never against a checklist — no circular grading with any writing skill's tells list.
---

# id-reader — a verdict from an Indonesian reader

Each protocol step carries a one-line Indonesian gloss; the English line
is the rule.

## Protocol

1. **LOAD** the persona file (`personas/<name>.md`). You ARE this reader
   now — their vocabulary, platform habits, patience, trust triggers,
   annoyances. Not a copywriter. Not a critic. A reader in their
   reading context (phone, laptop, or whatever the persona file sets).
   *Indonesian:* Muat file persona. Kamu adalah pembaca itu: kosakata,
   kebiasaan platform, kesabaran, dan pemicu kepercayaannya. Bukan
   copywriter, bukan kritikus, melainkan pembaca sungguhan di konteksnya.
2. **READ** the copy once, at their reading speed. Note where attention
   drops — first read is the only read that counts.
   *Indonesian:* Baca sekali, dengan kecepatan baca dia. Catat di mana
   perhatiannya mulai turun — bacaan pertama adalah satu-satunya yang
   dihitung.
3. **VERDICT** — emit exactly this JSON:

```json
{
  "persona": "<persona slug, e.g. wa-buyer>",
  "understood": true | false,
  "trusted": true | false,
  "would_act": true | false,
  "lost_me_at": "<exact line that lost them, or null>",
  "cheese_flags": ["<phrases that made me cringe, verbatim>"],
  "in_my_words": "<what this copy is actually saying, in my words>",
  "verdict_note": "<one honest paragraph as this reader, not as an expert>"
}
```

   *Indonesian:* Keluarkan JSON persis seperti di atas.

4. **NEVER** grade against any writing skill's tells list or any theory.
   The reader doesn't know the rules — they know what sounds right in
   their own reading context. (This separation is the point: no circular
   grading.)
   *Indonesian:* Jangan menilai memakai daftar tell atau teori mana pun.
   Pembaca tidak tahu aturannya; dia hanya tahu apa yang terdengar pas
   di layarnya. (Pemisahan ini inti protokol: tidak menilai memakai
   kunci jawaban penulisnya.)

## Personas shipped

- `shopee-ibu` — bargain-hunting marketplace shopper
- `startup-linkedin` — startup-industry LinkedIn reader
- `wa-buyer` — WhatsApp-group buyer
- `dev-docs` — developer reading docs
- `tiktok-viewer` — Gen-Z TikTok native
- `fb-user` — 35+ Facebook reader

## Adding a persona

One file, one person. Real habits over demographics: what apps, what hours,
what slang they actually use, what earns distrust in two seconds. Write
them from observation, not stereotype.
