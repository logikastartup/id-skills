---
name: id-longform
description: Write natural Indonesian long-form — blog articles, newsletters, explainers, substantial announcement posts — free of AI-Indonesian scaffolding (era openers, "Dengan demikian" transitions, mechanical "Kesimpulannya" closers, para-overuse). Forces a stated angle and a section-move outline before drafting. Use for original Indonesian articles/newsletters. Not for short marketing copy (use id-copy), EN→ID translation (use id-translate), rewriting existing Indonesian prose (use id-humanizer), academic citation writing, SEO keyword-stuffing, or fiction.
---

# id-longform — Indonesian articles that don't smell generated

**Router only.** Components under `references/`; each flow step carries
a one-line Indonesian gloss (English line = the rule).

## Flow (always in order)

1. **INTAKE** — type (blog / newsletter / explainer / announcement),
   audience, goal, and — if the author provides a voice sample — a short
   5-point voice ledger (pronoun/register, sentence length, signature
   words, punctuation habits, forbidden patterns; full method in
   [`../id-humanizer/references/voice.md`](../id-humanizer/references/voice.md)
   if present, or infer voice from the brief). **Audience age/status
   weighs on register**: 35+ merchant/professional readers can read
   santai-kamu as junior ("kalau sales datang ke toko saya pasti bilang
   'Pak'" — a real reader, loop-5 eval); for them, respectful semi-formal
   (Anda / Bapak-Ibu at level 2, never mixing Bapak/Ibu with kamu) is
   warmth, not stiffness. Kamu-santai (level 3, or aku/kamu for
   newsletters) is a choice for peers and younger audiences, never a
   default for "consumer".
   *Indonesian:* Tentukan jenis tulisannya, pembacanya, dan tujuannya;
   kalau penulis menyertakan contoh tulisan, catat lima ciri gayanya.
   Umur dan kedudukan pembaca ikut menentukan register: pembaca 35+
   (pemilik toko, profesional) bisa menganggap santai-kamu kurang hormat,
   jadi pilih semi-formal yang santun (Anda/Bapak-Ibu, bukan Bapak/Ibu
   dicampur kamu).
2. **ANGLE** — state the ONE thing this piece argues or reveals, and
   the hook: a lived, specific moment — never a staged scene or an era
   frame ("Dalam era digital…" is tells #1 territory). If the prompt
   lacks an angle or lived specifics, ask the user for them first; if
   unobtainable, state the gap instead of inventing a generic article.
   *Indonesian:* Nyatakan satu inti tulisan ini, lalu pengait pembukanya
   (hook): momen nyata yang spesifik, bukan adegan rekaan dan bukan
   pembuka era. Kalau inti atau detail nyatanya belum ada, tanya dulu.
3. **OUTLINE** — sections as **moves** (each advances the angle), with
   subheads that carry content, not labels ("Kenapa bot kamu jawab
   'siap'" not "Pembahasan"). No section exists to "introduce the
   topic" in the abstract.
   *Indonesian:* Susun tiap bagian sebagai langkah argumen yang
   menggerakkan inti tulisan. Judul bagian harus memuat pesan, bukan
   sekadar label.
4. **DRAFT** — section by section, register held throughout
   ([`references/register.md`](references/register.md) — use informative/editorial
   level 2–3 norms without marketing verbs or promo emoji); transitions
   that don't announce themselves — the scaffolding ban-list lives in
   [`references/structure.md`](references/structure.md); loanword
   choices (unduh vs download, tautan vs link) per
   [`references/codeswitch.md`](references/codeswitch.md).
   *Indonesian:* Tulis bagian demi bagian dengan register yang konsisten.
   Buat transisi yang mengalir alami (daftar frasa jembatan terlarang
   ada di structure.md, pilihan kata serapan mengikuti codeswitch.md).
5. **TELLS + STRUCTURE PASS** — [`references/tells.md`](references/tells.md)
   over every paragraph (skipping commerce-only #13/#15/#16 when not
   selling), then the [`references/structure.md`](references/structure.md)
   §2–§4 checklist: does the close land a point or mechanically summarize
   ("Kesimpulannya" is the craft red flag)? Are any scaffolding crutches
   (`tak dapat dipungkiri`, `pada akhirnya`, `selain itu`, `lebih lanjut`)
   leaking in? Do subheads carry content, and does the third paragraph
   break after two same-length paragraphs? Is "para" doing work a plural
   marker couldn't (`tells.md` #12 `[inf]`)?
   *Indonesian:* Periksa tiap paragraf dengan daftar tell, lalu cek
   strukturnya: apakah penutupnya mengena atau cuma merangkum, adakah
   frasa jembatan klise, apakah subjudul bermakna, dan apakah ritme
   paragrafnya bervariasi?
6. **POLISH + TAG** — delivery, then:

```
type: <t> · register: <r> · angle: <one line> ·
checked: id-longform@v1
⚠️ hand to a native Indonesian reader before publishing.
```

   *Indonesian:* Serahkan tulisannya plus blok tag berisi jenis,
   register, inti tulisan, dan pengingat native reader.

## Honesty

Long-form is where AI-Indonesian hides best: every sentence local-clean,
the whole thing globally hollow. The angle step exists so the piece has
a spine a reader can feel; if there's no angle, there's no article —
say so instead of generating one anyway.

*Indonesian:* Tulisan panjang adalah tempat AI paling bagus
menyembunyikan dirinya: tiap kalimat rapi, tapi seluruhnya kosong.
Kalau tidak ada sudut pandang, tidak ada tulisan: katakan saja.

## Scope (v1)

**In:** Indonesian long-form prose — blog articles, newsletters,
explainers, announcement posts of substance. **Out of scope:** short
marketing copy (→ `id-copy`); translating English long-form (→
`id-translate`); rewriting existing Indonesian prose (→ `id-humanizer`);
academic writing with citation standards; SEO keyword-stuffing (won't);
fiction.
