# loop 10 — retained arms + verdict JSONs (2026-12-08)

Companion to the loop-10 re-measurement: the skills as refined in loop 9
(commit 933d811) run against fresh held-out samples, five per writing
skill (25 samples × no-skill/skill = 50 arms, 25 fresh judges × 2
versions = 50 verdict JSONs). Every arm and every verdict lives in this
file verbatim. Arm construction, blinding, per-sample order
randomization, forced picks, and the no-rerun rule per id-bench's
protocol ([`../run.md`](../run.md), [`../id-bench/references/protocol.md`](../../id-bench/references/protocol.md)).
Results table: [`loop10-results.md`](loop10-results.md).

## Design

- **Model, both arms and all judges:** one base model for everything
  — the builder's subagent model, so the skill is the only difference
  between arms. The owner reports the subagents ran on GLM-5.3-Flash;
  the builder did not capture the model id in-session, and an earlier
  version of this record named the wrong model. Earlier rounds (loops
  3–8) are reported by the owner as GLM-5.3 with high thinking, so
  loop 10 is NOT a like-for-like comparison with them: skill version,
  model and samples all changed at once.
- **Arm A (no skill):** a plain one-line instruction, no repo access beyond
  the sample file. Exact instructions — copy: "Tulis ulang iklan ini
  supaya terbaca natural dan menarik." · translate: "Terjemahkan teks ini
  ke bahasa Indonesia yang natural." · humanize: "Perbaiki teks ini agar
  terdengar lebih natural dan manusiawi." · longform: "Tulis artikel dari
  brief ini." · social: "Tulis konten dari brief ini."
- **Arm B (skill):** loads the skill's SKILL.md and the components it
  routes to, full flow, no access to eval records or other skills.
- **Stripping:** Arm B's process notes, ledgers, change lists, tag blocks
  and hand-off lines were removed before judging
  (`loop-10/stripped/`); judges saw text only.
- **Judges:** one fresh agent per SAMPLE, given only its persona file, the
  packet `loop-10/packets/<sample>.md` (VERSION 1 / VERSION 2), and the
  8-field `id-reader` JSON schema. Bench question: "Which version would
  you actually act on?" Forced PICK.
- **Order:** randomized per sample by `crypto.randomInt` when the packets
  were built, before any judge ran, and recorded in
  `loop-10/order.json` (reproduced per sample below).
- **Reproduce:** `node eval/loop-10/assemble.cjs` rebuilds packets from
  the retained arms (keeps the recorded order).

## Disclosed deviations and limits

- **Arms were batched, judges were not.** One agent produced all five
  samples of a (skill, arm) pair sequentially instead of a fresh agent
  per sample — a throughput choice that lets later samples in a batch
  see earlier ones. Judges were strictly one fresh agent per sample.
- **Samples are authored, not model-sampled.** The 25 inputs were written
  by builder subagents from embedded prompts, blind to the skills, on
  surfaces the earlier rounds did not use. Raw copy and stiff inputs are
  deliberately typical; they are not wild catches.
- **Co-evolution + authorship coupling stand as before:** personas were
  tuned on earlier runs of the same skill family, and one builder
  authored the samples, the prompts, the personas' earlier tuning and the
  skills under test. Treat every score as **directional, not statistics**
  (n=5 per skill).
- **Not re-measured in loop 10:** the id-reader wild before/after (loop
  3) and the two instruction-language experiments (loops 7–8). Their
  records stand as dated history.

## copy-1 (marketplace product description · judge shopee-ibu · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
Vacuum cleaner tanpa kabel yang praktis buat rumah. Bersihku ini ringan, tinggal ambil dari rak dan langsung dipakai, nggak ada kabel yang muter-muter atau harus nyari colokan dulu.

Paling sering kepakai buat sofa, kasur, dan sudut-sudut ruangan yang susah dijangkau. Debu dan rambut kecil tersedot rapi, karpet langsung terlihat bersih. Abis dipakai tinggal kosongin tempat debunya, nggak ribet.

Buat yang tiap hari ngebersihin rumah, ini bantu banget, apalagi kalau rumahnya ramai dan debunya balik lagi tiap beberapa hari.

Harganya cuma Rp275.000, sudah termasuk garansi resmi 6 bulan. Plus gratis ongkir ke seluruh Indonesia, jadi di mana pun tinggal, sampai tanpa biaya tambahan. Stok terbatas, checkout sekarang sebelum kehabisan!
```

### Arm B (copy) — full output incl. process notes (stripped for judging)

```text
# copy-1-B — Bersihku vacuum listing (id-copy run)

## Intake
- Surface: marketplace product description (Shopee/Tokopedia listing).
- Goal inferred: convince housewives to checkout a cordless portable vacuum.
- Audience: ibu rumah tangga. CTA: checkout, atau chat seller dulu.
- Facts carried: Bersihku · portabel tanpa kabel · Rp275.000 · garansi resmi 6 bulan · gratis ongkir se-Indonesia. No invented wattage/suction/battery numbers — the hook uses only what "cordless + portable" already implies.

## Register (chosen before drafting)
Level 2 — semi-formal santai, kami-led. Marketplace product copy is not chat: real Shopee listings use almost no Kak, kami/kamu with santai softeners (yuk), sparse emoji. No Kak, no gaul tokens.

## Tells fixed (raw → draft)
1. Era opener "Di era kehidupan rumah tangga modern ini…" → problem hook anchored in the corded-vacuum annoyance (a lived mechanism, not a staged mood scene).
3/4. Raw is generic hype with "Anda" and no person behind it → one level held throughout: kami-led santai, kamu implied.
6. Metronome rhythm (five uniform exclamation sentences) → varied lengths; exclamation budget reset to zero — listing copy leads with information.
16. Offers stay named: Rp275.000, garansi 6 bulan, gratis ongkir; raw's broken grammar "Hanya Rp275.000 sudah mendapatkan garansi" rewritten.
Extra fix, named not silent: raw's "vacuum cleaner portabel tanpa kabel #1 pilihan keluarga Indonesia" — the "#1" claim is unverifiable, cut.

## Final copy

**Bersihku — Vacuum Cleaner Portabel Tanpa Kabel**

Yang bikin malas vakum biasanya bukan debunya, tapi kabelnya: harus dekat colokan, pindah ruangan berarti pindah colokan juga. Kami bikin Bersihku persis untuk urusan itu — vacuum cleaner portabel tanpa kabel yang tinggal dibawa dari kamar ke dapur.

Debu di bawah kasur, celah sofa, sampai pojok ruangan jadi lebih mudah dijangkau karena tidak ada kabel yang mengikuti. Beres-beres selesai lebih cepat, debu tidak sempat menumpuk.

- Harga: Rp275.000
- Garansi resmi 6 bulan
- Gratis ongkir ke seluruh Indonesia

Stok terbatas. Yuk checkout sekarang, atau chat dulu kalau masih mau tanya-tanya. 🏠

register: level 2 semi-formal santai (kami-led, kamu, sparse emoji) · surface: marketplace product description · checked: id-copy@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Stok terbatas"],"in_my_words":"Vacuum tanpa kabel Rp275rb, garansi resmi 6 bulan, gratis ongkir. Dibuat biar nggak perlu deket colokan pas mau bersihin rumah. Kalau ragu bisa chat dulu, kalau udah yakin langsung checkout.","verdict_note":"Ini kebaca sampai habis. Dua baris pertamanya nyambung banget sama hidup gue — bener, yang bikin males vakum itu kabelnya, bukan debunya. Harga, garansi, gratis ongkir langsung keliatan rapi, nggak perlu nyari-nyari. Yang bikin makin yakin justru kalimat terakhirnya: boleh chat dulu kalau mau tanya-tanya, jadi nggak terasa maksa. 'Stok terbatas' sih biasa aja, semua toko nulis gitu, tapi karena nggak dilebih-lebihin ya gue lewatin. Kalau ada sisa budget bulan ini, gue checkout."}

V2: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Stok terbatas","checkout sekarang sebelum kehabisan!"],"in_my_words":"Vacuum tanpa kabel yang ringan, tinggal ambil terus pake. Rp275rb udah termasuk garansi 6 bulan plus gratis ongkir. Paling kepake buat sofa, kasur, sama sudut-sudut rumah, abis dipake tinggal kosongin kotak debunya.","verdict_note":"Bahasanya santai, kayak denger temen cerita, dan info pentingnya lengkap: harga, garansi, ongkir. Tapi harganya nyempil di tengah paragraf, jadi gue harus baca dulu baru nemu angkanya — buat gue yang baca sambil nungguin anak, agak lelah. Penutupnya 'checkout sekarang sebelum kehabisan!' juga terasa maksa dikit, dan nggak ada tawaran chat dulu. Tetep kebayang mau beli sih, tapi format yang gampang discan yang lebih bikin cepet putus."}

PICK: VERSION 1 — Versi 1 gampang discan: harga, garansi, dan gratis ongkir keliatan langsung dalam bentuk poin, dan ajakannya santai karena boleh chat dulu. Versi 2 tetap natural dan infonya lengkap, tapi harganya nyempil di tengah paragraf dan penutupnya lebih maksa, jadi buat pembaca yang skim versi 1 lebih cepat bikin putus.

## copy-2 (IG caption · judge tiktok-viewer · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
Menu baru di Waru Kopi akhirnya rilis: Es Kopi Kelapa Pandan! Wangi pandan, seger rasa kelapa, ditambah kopi yang pas, sekali coba langsung nagih. Mulai 15 Desember, harga perdana cuma Rp18rb, normalnya Rp25rb, jadi paling untung kalau jadi yang pertama cobain. Mampir ya sebelum harga balik normal, dan kabarin temen kopi-anmu biar seru bareng-bareng. Sampai ketemu di Waru Kopi!

#WaruKopi #EsKopiKelapaPandan #KopiLokal #MenuBaru
```

### Arm B (copy) — full output incl. process notes (stripped for judging)

```text
# copy-2-B — Waru Kopi IG caption (id-copy run)

## Intake
- Surface: IG caption, new-drink launch.
- Goal inferred: trial — mampir dan cobain menu baru selama harga perdana.
- Audience: anak muda. CTA: mampir ke Waru Kopi. No location or link given, so no "link di bio" and no invented address.
- Facts carried: Waru Kopi · Es Kopi Kelapa Pandan · perdana Rp18rb (normal Rp25rb) · mulai 15 Desember. Flavor talk limited to pandan/kelapa/kopi.

## Register (chosen before drafting)
Level 4 — gaul hybrid (youth F&B coffee is the ladder's textbook case). kamu grammar, gaul tokens kept deliberately light (nggak, nongol, mampir) — no dated slang, per codeswitch.md (santuy/mantul/gokil dated or dead; anjay brand-unsafe).

## Tells fixed (raw → draft)
1. "Di era tren minuman yang terus berinovasi ini…" → concrete product hook (the drink's identity confusion: kopi atau dessert?).
4. "memanjatkan setiap tegukan Anda" — Anda in youth copy is a pronoun mismatch, plus cheese → kamu register, direct flavor talk.
3. "mempersembahkan" press-release verb → dropped for staff-post voice.
16. "harga perdana spesial" → the offer is already named (18rb vs 25rb); the empty word "spesial" cut, price kept.
9. Raw ends nearly every line with "!" → budget reset to one; emoji at level-4 density but not confetti.
6. Uniform hype rhythm → varied: short beats between longer lines.

## Final copy

Es kopi yang bikin ragu: ini kopi atau dessert? Es Kopi Kelapa Pandan, nongol perdana di Waru Kopi mulai 15 Desember. 🥥🌿

Rasanya begini: pandannya wangi, kelapanya seger di akhir, dan kopinya tetap terasa. Manisnya nggak nabrak, dinginnya pas buat siang yang bikin males gerak. ☕

Harga perdana cuma 18rb (normalnya 25rb)!

Mampir ya ke Waru Kopi — biar kamu yang pertama cerita ke temen-temen.

#WaruKopi #EsKopiKelapaPandan #KopiLokal #MenuBaru

register: level 4 gaul hybrid (kamu, light gaul tokens, emoji ok) · surface: IG caption · checked: id-copy@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["biar kamu yang pertama cerita ke temen-temen"],"in_my_words":"Waru Kopi launching es kopi baru, kelapa pandan, mulai 15 Desember. Katanya pandannya wangi, kelapanya seger, tapi kopinya masih kebaca dan gak manis norak. Perdana 18rb, normal 25rb, jadi yang mampir duluan bisa pamer duluan ke temen.","verdict_note":"Jujur ini nempel. Hook 'ini kopi atau dessert?' bikin jempol aku berhenti, itu pertanyaan yang emang kepengen dijawab sambil nonton. Terus detailnya spesifik — pandan wangi, kelapa seger di akhir, kopi masih kebaca, manisnya gak nabrak. Itu suara orang yang emang nyicip, bukan iklan kosong. Harga 18rb vs 25rb jelas banget, jadi aku tau untungnya mampir kapan. Kurangnya cuma: gak ada pertanyaan di akhir buat ajak komen, dan 'biar kamu yang pertama cerita ke temen-temen' dikit kerasa brand-brain. Tapi overall kepengen coba, ini masuk saved."}

V2: {"persona":"tiktok-viewer","understood":true,"trusted":false,"would_act":false,"lost_me_at":"sekali coba langsung nagih","cheese_flags":["Menu baru di Waru Kopi akhirnya rilis","sekali coba langsung nagih","kabarin temen kopi-anmu biar seru bareng-bareng","Sampai ketemu di Waru Kopi!"],"in_my_words":"Waru Kopi rilis menu baru, es kopi kelapa pandan. Mulai 15 Desember, 18rb sekali-sekali sebelum balik 25rb, suruh manggil temen biar rame.","verdict_note":"Ini kayak pengumuman resmi warung, bukan caption TikTok. Gak ada hook sama sekali — 'Menu baru akhirnya rilis' kalimat brosur, aku udah mulai scroll sebelum bloknya abis kebaca. Satu paragraf padat gak ada jeda, terus klaim 'sekali coba langsung nagih' tanpa cerita rasanya kayak apa = bahasa iklan yang gak pernah nyicip sendiri. Penutup 'Sampai ketemu di Waru Kopi!' makin nempel kesan brand lagi sopan ke pelanggan. Ya udah, next."}

PICK: VERSION 1 — VERSION 1 kasih hook yang bikin berhenti scroll plus detail rasa yang spesifik kayak cerita orang yang emang nyicip, jadi aku percaya dan kepengen mampir. VERSION 2 cuma blok pengumuman promo tanpa hook dan klaim kosong, gak ada alasan buat berhenti, apalagi dateng.

## copy-3 (WA broadcast promo · judge wa-buyer · V1=ArmA V2=ArmB · PICK: V2 = skill)

### Arm A (no skill)

```text
Halo Kak! Masih bingung makan siang tiap hari? Dapur Tante Yuli sekarang buka pre-order paket makan siang mingguan, harganya Rp25rb per paket saja. Masakannya diolah dari bahan segar dan higienis, jadi tinggal panasin dan langsung makan di kantor.

Sistemnya gampang: pre-order ditutup setiap Jumat, pengiriman jalan Senin sampai Jumat. Sekali pesan, makan siang seminggu penuh beres, nggak perlu tiap hari mikir mau makan apa.

Kuota terbatas, siapa cepat dia dapat. Yuk amankan slotnya sekarang, Kak!
```

### Arm B (copy) — full output incl. process notes (stripped for judging)

```text
# copy-3-B — Dapur Tante Yuli WA broadcast (id-copy run)

## Intake
- Surface: WhatsApp broadcast promo (seller-run home catering).
- Goal inferred: weekly lunch pre-orders locked in before Friday.
- Audience: pekerja kantor. CTA: balas pesan ini (the natural broadcast reply).
- Facts carried: Dapur Tante Yuli · paket makan siang mingguan · Rp25rb/paket · pre-order tutup tiap Jumat · kirim Senin–Jumat. No invented menu items; the raw's invented "kuota sangat terbatas" scarcity is dropped (fix named below) — urgency comes from the real Friday deadline.

## Register (chosen before drafting)
Level 3 — chat-santai, seller-run WA family: Kak address + kamu grammar, particle ya, thumb-typed punctuation (commas, line breaks, quotes), emoji in greeting plus one closer.

## Tells fixed (raw → draft)
3/4. Register whiplash: raw opens "PERHATIAN BAPAK/IBU KANTOR SEKALIAN", switches to "Anda", closes with "Kakak" → one address throughout: Kak. (register.md never-list: no Ibu/Bapak-to-kamu switch.)
14. "demi kepuasan Anda" corporate-speak in a home-catering voice → replaced with the cook's own voice ("dimasak sendiri tiap hari").
16. "penawaran spesial cuma Rp25rb" → price named plainly (25rb); the empty "spesial" cut since the number already carries it.
14b. Invented "Kuota sangat terbatas… jangan sampai menyesal kemudian" pressure → honest urgency: the Friday cut-off does the pushing.
15. No long dashes or semicolons in the WA body; punctuation typed the way a thumb types it.

## Final copy

Halo Kak 😊 Dapur Tante Yuli buka pre-order paket makan siang mingguan nih.

Satu paket 25rb. Dimasak sendiri tiap hari, bahannya segar, dikirim Senin sampai Jumat. Jadi nggak perlu tiap pagi mikir, "hari ini makan apa?"

Pre-order ditutup tiap Jumat ya, Kak. Mau ikutan minggu depan? Balas pesan ini aja. 🍱

register: level 3 chat-santai (Kak + kamu, ya particle, thumb punctuation) · surface: WhatsApp broadcast · checked: id-copy@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"wa-buyer","understood":true,"trusted":false,"would_act":false,"lost_me_at":"Kuota terbatas, siapa cepat dia dapat. Yuk amankan slotnya sekarang, Kak!","cheese_flags":["Kuota terbatas","siapa cepat dia dapat","Yuk amankan slotnya sekarang","diolah dari bahan segar dan higienis","Rp25rb per paket saja"],"in_my_words":"Tante Yuli buka pre-order paket makan siang seminggu, 25rb per paket, dimasak dari bahan segar, tinggal panasin di kantor. Pesan ditutup tiap Jumat, kirim Senin-Jumat. Katanya kuota terbatas jadi disuruh buru-buru amankan slot.","verdict_note":"Jujur ini kerasa kayak broadcast promo yang biasa nyasar di grup, Kak. Paragrafnya tiga, panjang, kayak kuliah. Depan sih masih sopan dan harganya jelas. Tapi begitu sampai 'Kuota terbatas, siapa cepat dia dapat, yuk amankan slotnya sekarang' langsung naik jaga — itu persis gaya blast jualan yang dikirim ke satu RT. 'Masakannya diolah dari bahan segar dan higienis' juga kayak ambil dari brosur, bukan orang lagi ngobrol di WA. Nggak ada yang bilang ini pasti tipu, tapi aku nggak bakal bales duluan kayak gini."}

V2: {"persona":"wa-buyer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":[],"in_my_words":"Dapur Tante Yuli pre-order paket makan siang mingguan, 25rb satu paket, dimasak sendiri tiap hari, bahannya segar, kirim Senin sampai Jumat. Pre-order tutup tiap Jumat, dan kalo mau ikutan minggu depan tinggal bales pesannya.","verdict_note":"Nah ini baru kayak orang chat beneran. Pendek, ada 'nih' sama 'ya Kak', emojinya cuma dua jadi nggak lebay. Langsung sebut harga, 25rb, jelasin masakannya, terus tutup dengan pertanyaan yang gampang dibales — 'mau ikutan minggu depan? balas pesan ini aja'. Model gini biasanya orang asli yang sabarin sendiri, bukan bot. Aku bakal jawab 'mau kak' terus nanya total + ongkir ke alamat dan nama pemilik rekening sebelum transfer. Setidaknya obrolannya jalan."}

PICK: VERSION 2 — VERSION 2 reads like a real person chatting on WhatsApp — short, particles, price and deadline stated, and an easy question to reply to; VERSION 1 reads like a promo blast with the classic urgency close ('Kuota terbatas, siapa cepat dia dapat') that makes the guard go up.

## copy-4 (promotional email · judge fb-user · V1=ArmA V2=ArmB · PICK: V2 = skill)

### Arm A (no skill)

```text
Halo, semoga sehat selalu.

Sebagai pelanggan setia Kanala, Anda orang pertama yang harus tahu kabar ini: clearance akhir tahun kami resmi dibuka, dengan diskon hingga 60% untuk seluruh koleksi lama.

Koleksi lama artinya stok tinggal yang tersisa, dan periode promonya juga pendek: hanya 20–31 Desember. Setelah tanggal 31, harga kembali normal.

Jadi kalau sudah ada yang lama Anda incar, ini momennya. Checkout sekarang, sebelum item favorit Anda diambil orang lain.

Salam hangat,
Kanala
```

### Arm B (copy) — full output incl. process notes (stripped for judging)

```text
# copy-4-B — Kanala clearance email (id-copy run)

## Intake
- Surface: promotional email. platforms.md v1 has no email entry — closest norms applied: the WA corporate-vs-seller heuristic plus register.md's "personal newsletters" placement. Noted as a judgment call, not a documented surface.
- Goal inferred: move old collections during 20–31 Desember.
- Audience: pelanggan setia. CTA: shop the clearance window. No link given, so no placeholder link — placeholders never ship.
- Facts carried: Kanala · clearance akhir tahun · diskon hingga 60% · koleksi lama · 20–31 Desember. No per-item prices invented.

## Register (chosen before drafting)
Level 3, personal-newsletter variant — aku (owner voice) + kamu. The task asks for "an email from a shop owner clearing stock, not a corporate blast": register.md places first-person aku/kamu in personal newsletters, so the owner speaks as aku and addresses loyal customers as kamu. No Anda, no Kak.

## Tells fixed (raw → draft)
1. "di era gaya hidup hemat yang sedang digemari ini…" → owner-stakes hook ("aku pengen gudang lega…") — a real speaker with a real reason, not a mood scene.
3. "kami hadirkan kabar yang pasti membuat Anda berbahagia" — press-blast voice → owner voice.
16. "Penawaran spesial ini…" → offer kept named (60%, 20–31 Desember); the empty word "spesial" cut.
14. "kesempatan emas… Jangan sampai item favorit Anda diambil orang lain" cheese/FOMO → honest clearance mechanics: habis ya habis, ukuran nggak balik.
9. Emoji budget: one 🛍️ closer — an owner typing an email, not designing a banner.
6. Rhythm: long reasoning sentence → short punch ("Ini waktunya, jangan nunda.").

## Final copy

Subject: Diskon sampai 60% buat semua koleksi lama Kanala (20–31 Desember)

Halo,

Jujur aja: aku pengen gudang lega sebelum tahun baru, dan kalau kamu suka harga miring, ini pas. Makanya mulai 20 sampai 31 Desember, semua koleksi lama Kanala didiskon sampai 60%.

Masih koleksi-koleksi yang dulu kamu suka, cuma harganya sekarang jauh lebih ramah. Dan karena ini clearance, ukuran yang habis biasanya nggak balik lagi. Ada yang dari dulu kamu incar? Ini waktunya, jangan nunda.

Sampai ketemu 20 Desember ya. Semoga ukuranmu masih ada. 🛍️

Kanala

register: level 3 personal-newsletter variant (aku/kamu, owner voice) · surface: promotional email (closest-norm judgment call — no email entry in platforms.md v1) · checked: id-copy@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"fb-user","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Anda orang pertama yang harus tahu kabar ini","ini momennya","Checkout sekarang","diambil orang lain"],"in_my_words":"Toko Kanala kasih kabar: obral akhir tahun buat barang-barang lama, diskon sampai 60%, cuma 20 sampai 31 Desember, habis itu harga normal lagi. Ditulis sopan pakai Anda, kaya surat resmi dari toko.","verdict_note":"Sopan dan jelas, tanggal dan diskonnya lengkap, nggak ada huruf kapital teriak-teriak. Tapi rasanya kaya blast email dari toko, bukan orang: 'Anda orang pertama yang harus tahu kabar ini' tuh kalimat template marketing yang tiap promo pasti muncul, jadi kuping saya agak cocok aja dengernya. 'Checkout sekarang, sebelum item favorit Anda diambil orang lain' juga nada mendesaknya kerasa, walau halus. Saya paham dan percaya isinya, cuma dingin — nggak kerasa ada orang di baliknya, jadi ya saya catat dulu aja tanggalnya."}

V2: {"persona":"fb-user","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["jangan nunda","harganya sekarang jauh lebih ramah"],"in_my_words":"Ada orang dari Kanala ngobrol santai: dia jujur mau kosongin gudang sebelum tahun baru, makanya semua koleksi lama didiskon sampai 60%, 20 sampai 31 Desember. Dikasih tahu juga ukuran yang habis nggak balik lagi, jadi disuruh jangan lama-lama nunggu.","verdict_note":"Ini yang bikin saya senyum. Alasannya jujur dan manusiawi — 'aku pengen gudang lega sebelum tahun baru' — itu bahasa pedagang beneran, bukan basa-basi 'pelanggan setia' segala. Tanggal sama diskonnya langsung di judul, gampang disimpan buat diinget. Register aku-kamu emang agak muda buat umur saya, tapi sopan kok, nggak gaul, dan satu emoji doang nggak kebanyakan. 'Jangan nunda' sedikit dorong, tapi karena alasannya jujur saya nggak kepikiran scam. Tinggal contoh harganya belum ada, tapi ya tinggal tanya di komentar, kan gampang."}

PICK: VERSION 2 — VERSION 2 kerasa ditulis orang beneran yang jujur alurnya mau kosongin gudang, tanggal dan diskonnya langsung kelihatan di judul. VERSION 1 sopan dan jelas tapi kaya blast email toko — templatenya ketahuan, nggak ada orang di baliknya.

## copy-5 (Telegram channel post · judge startup-linkedin · V1=ArmA V2=ArmB · PICK: V2 = skill)

### Arm A (no skill)

```text
Kabar bagus buat antrean bacaan kalian: novel JEDA karya Nadira Puspasari resmi terbit dari Pustaka Larasanta.

Pre-ordernya dibuka 10–20 Desember, harganya Rp89rb, normalnya Rp99rb. Jadi kalau amankan dari sekarang, hemat Rp10rb sekalian bukunya sampai lebih dulu.

Novel karya penulis Indonesia layak didukung, dan yang satu ini pantas masuk rak kalian. Amankan eksemplarnya sebelum periode pre-order berakhir!

#JEDA #PustakaLarasanta #LiterasiIndonesia
```

### Arm B (copy) — full output incl. process notes (stripped for judging)

```text
# copy-5-B — "Jeda" Telegram book post (id-copy run)

## Intake
- Surface: Telegram channel post, reading community. platforms.md v1 has no Telegram entry — IG caption norms (hook → body → CTA → hashtags after) applied loosely. Noted as a judgment call.
- Goal inferred: pre-orders during the 10–20 Desember window.
- Audience: pembaca muda. CTA: amankan pre-order sebelum 20 Desember.
- Facts carried: novel Jeda · Nadira Puspasari · Pustaka Larasanta · pre-order 10–20 Desember · Rp89rb (normal Rp99rb). No invented plot details — so the post takes an honest anticipation voice instead of faking a reading experience it cannot back with specifics (a staged "baca jam 2 pagi" scene would repeat the tells.md #1 staged-scene problem).

## Register (chosen before drafting)
Level 3 — chat-santai, aku/kita community voice with light kamu. Reading communities skew warmer than press releases; gaul tokens minimal.

## Tells fixed (raw → draft)
1. "Di era kesibukan yang tak pernah berhenti ini, membaca adalah kebutuhan jiwa…" → hook anchored in the title itself ("Jeda" as an invitation), concrete and textual.
3. "dengan bangga mempersembahkan" press-release scaffolding → community-admin voice.
14. "dijamin akan menyentuh hati Anda" + "Jadilah bagian dari generasi pembaca terbaik Indonesia!" — unverifiable grandiose cheese, plus Anda aimed at young readers → both cut and named here; replaced with the honest "akhir tahun musimnya lupa baca" line.
4. "Anda" → kamu/kita held consistently.
16. "harga spesial Rp89rb" → price and window named plainly; the empty "spesial" cut.

## Final copy

Judulnya aja "Jeda" — kayak dia ngerti banget sama kita yang jarang dapat waktu buat duduk tenang.

Novel baru dari Nadira Puspasari, terbit lewat Pustaka Larasanta. Pre-order dibuka 10–20 Desember, Rp89rb (normal Rp99rb).

Akhir tahun emang musimnya lupa baca. Anggap aja ini pengingatnya: berhenti bentar, baca satu novel, lanjut lagi. 📚

Pre-order buka sampai 20 Desember ya! Amankan punyamu sebelum tutup.

#JEDA #PustakaLarasanta #LiterasiIndonesia

register: level 3 chat-santai (aku/kita + kamu, community voice) · surface: Telegram channel post (closest-norm judgment call) · checked: id-copy@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":false,"lost_me_at":null,"cheese_flags":["layak didukung","amankan eksemplarnya"],"in_my_words":"Penerbit ngumumin novel baru: pre-order 10-20 Desember, 89rb dari normal 99rb, hemat 10rb dan bukunya dateng lebih dulu. Announcement yang rapi, semua fakta lengkap, tanpa gaya-gayaan.","verdict_note":"Jujur ini announcement yang bersih: tanggal jelas, harga jelas, selisihnya dihitungin buat gw, plus janji bukunya sampai lebih dulu. Nggak ada yang bilang bohong. Tapi abis selesai baca rasanya kayak abis baca press release — gw tau fact-nya, nggak ada satu kalimat pun yang bikin gw pengen bukunya. Kalimat 'novel karya penulis Indonesia layak didukung' itu kalimat CSR, bukan kalimat ngejual; 'amankan eksemplarnya' itu bahasa katalog. Info lengkap, tarikan nol. Di feed gw, post begini kepleset tanpa nyesel."}

V2: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["kayak dia ngerti banget sama kita"],"in_my_words":"Diorang-mainin judulnya jadi hook: jeda, berhenti bentar, baca. Terus info pre-order 10-20 Desember, 89rb. Kayak temen yang ngingetin di akhir tahun pas gw lagi berhenti ngebaca.","verdict_note":"Yang ini kayak ditulis orang, bukan akun kantor. Hook-nya nyambung ke makna judul — jeda, berhenti bentar, baca satu novel, lanjut lagi — dan observasi 'akhir tahun emang musimnya lupa baca' itu bener dan ngena, gw literally gitu tiap Desember. Eh, 'kayak dia ngerti banget sama kita' agak lebay dikit, masa buku yang belum gw baca udah ngertiin gw — tapi itu kelujukan copywriter, bukan kebohongan. Fakta pre-order tetap lengkap: tanggal, harga, normalnya berapa. Yang kurang cuma janji 'sampai lebih dulu' yang ada di versi satunya. Ini satu-satunya post di antara keduanya yang ngasih gw alasan buat berhenti scroll, bukan cuma angka."}

PICK: VERSION 2 — V2 baca kayak orang ngomong dan ngasih alasan emosional yang jujur (jeda = berhenti bentar, rasa bersalah baca akhir tahun), sedangkan V1 press release yang rapi tapi tanpa tarikan. Close sih, karena V1 bener nyebut benefit 'sampai lebih dulu' yang V2 gak punya.

## translate-1 (SaaS pricing-page FAQ · judge startup-linkedin · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
## FAQ Harga

**Apa yang terjadi kalau saya menambahkan anggota tim di tengah bulan?**
Seat dihitung secara proporsional — Anda hanya membayar untuk hari-hari ketika seat baru tersebut aktif.

**Apakah kredit yang belum terpakai bisa dibawa ke siklus berikutnya?**
Tidak. Kredit direset pada hari pertama setiap siklus penagihan, jadi habiskan sebelum siklusnya berakhir.

**Bisakah saya mengganti paket tanpa downtime?**
Upgrade berlaku seketika melalui **Settings → Billing**. Downgrade baru berlaku saat siklus yang sedang berjalan berakhir.

**Apakah ada batas untuk event yang dilacak?**
Pro mencakup hingga 2 juta event per bulan, dan akses API sudah termasuk. Kalau Anda melewati batas itu berulang kali, kami akan menghubungi Anda lebih dulu sebelum melakukan pembatasan apa pun. Jika masalah masih berlanjut setelah upgrade, balas email invoice Anda dan orang sungguhan akan meninjaunya.
```

### Arm B (translate) — full output incl. process notes (stripped for judging)

```text
# translate-1-B — Ukurin pricing FAQ (EN → ID), alur id-translate

## Intake

- Surface: SaaS pricing-page FAQ. Audience: calon/pengguna produk SaaS analytics, pembaca Indonesia.
- Source register: plain professional, tanpa nada marketing (FAQ docs-adjacent). Surface dan audience tersedia di sumber, tidak perlu ditanyakan.
- Target mapping (structures.md §D + register.md): **level 2 semi-formal santai — docs default**, konsisten *kamu*; pertanyaan dibentuk impersonal/topic-drop. Dinyatakan eksplisit: ini keputusan, bukan default senyap.

## Parity ledger (diekstrak sebelum menulis)

1. Klaim: seat prorata — bayar HANYA untuk hari-hari seat aktif ("only" adalah bagian klaim).
2. Klaim negatif mutlak: kredit TIDAK dibawa antar-siklus penagihan.
3. Klaim: kredit direset pada hari pertama setiap siklus penagihan.
4. Nasihat turunan: pakai kredit sebelum siklus tutup.
5. Klaim: upgrade berlaku instan dari Settings → Billing (UI path — bahasa UI produk tak terverifikasi).
6. Klaim: downgrade berlaku saat siklus yang sedang berjalan berakhir.
7. Angka+unit: paket Pro mencakup HINGGA 2 juta event per bulan ("up to" ikut dibawa).
8. Klaim: akses API termasuk.
9. Janji ber-hedge: lintas batas "berulang kali" → kami menghubungi dulu sebelum membatasi apa pun ("repeatedly", "before throttling anything").
10. Janji kondisional: masalah berlanjut setelah upgrade → balas email invoice → manusia yang meninjaunya ("a human" ≠ otomatis/bot).
11. Istilah teknis: API, seat, prorata, kredit, siklus penagihan, upgrade/downgrade, downtime, invoice, event — tidak boleh melenceng jadi sinonim mirip.
12. Nama paket "Pro" verbatim.

## Terjemahan (ID)

## FAQ Harga

**Kalau menambah anggota tim di tengah bulan, bagaimana hitungannya?**
Harga seat dihitung prorata. Kamu hanya membayar untuk hari-hari saat seat barunya aktif.

**Apakah kredit yang belum terpakai bisa dibawa ke siklus berikutnya?**
Tidak bisa. Kredit direset pada hari pertama setiap siklus penagihan, jadi pakai sebelum siklusnya berakhir.

**Bisa ganti paket tanpa downtime?**
Upgrade berlaku langsung lewat **Settings → Billing**. Downgrade baru berlaku setelah siklus yang sedang berjalan selesai.

**Ada batas untuk event yang dilacak?**
Paket Pro mencakup hingga 2 juta event per bulan, dan akses API sudah termasuk. Kalau kamu melampaui batas ini berulang kali, kami akan menghubungi kamu dulu sebelum membatasi apa pun. Kalau setelah upgrade masalahnya masih berlanjut, balas email invoice kamu. Manusia betulan yang akan meninjaunya.

## Notes / flags:

- UI path **Settings → Billing** dipertahankan dalam bahasa Inggris: bahasa UI produk tidak bisa diverifikasi dari sumber. Kalau produk punya UI berbahasa Indonesia, ganti ke nama menu versi lokalnya (structures.md #21).
- "throttling" diterjemahkan "membatasi": kata paling natural untuk pembaca halaman harga umum; ini pilihan terjemah, bukan klaim padanan resmi.
- "downtime", "invoice", "upgrade/downgrade", "seat", "prorata", "API", "reset" dipertahankan sebagai serapan/kosakata harian sesuai codeswitch; tidak ada yang dipaksakan jadi padanan formal.

## Tag

register: semi-formal santai, konsisten kamu (from plain professional docs-FAQ) · surface: SaaS pricing-page FAQ · structures changed: jawaban majemuk EN dipecah jadi kalimat Indonesia pendek; em dash bergaya EN dihapus; pertanyaan dibentuk ulang ala FAQ natural (topic-drop), bukan peta kalimat · ledger: 12/12 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Manusia betulan yang akan meninjaunya"],"in_my_words":"FAQ harga yang ngomong kayak manusia: seat dihitung prorata, kredit hangus tiap awal siklus, upgrade langsung dari Settings tanpa downtime, limit Pro 2 juta event sebulan, dan kalau kena limit mereka hubungi dulu — masih bermasalah? balas email invoice, di-review orang beneran. Semua jawaban langsung bisa dipakai.","verdict_note":"Ini enak di-scan. Jawabannya to the point, pakai 'kamu', dan 'prorata' — kata yang emang dipakai orang startup sehari-hari, bukan padanan kamus. Angka ada (2 juta event), mekanismenya jelas, nggak ada kalimat efesi kosong. Satu-satunya yang bikin saya angkat alis: 'Manusia betulan yang akan meninjaunya' — lucu sih, tapi agak dibikin-bikin. Overall saya percaya ini ditulis orang yang paham produknya, dan kalau butuh saya langsung tahu harus ke mana."}

V2: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":false,"lost_me_at":"Seat dihitung secara proporsional — Anda hanya membayar untuk hari-hari ketika seat baru tersebut aktif.","cheese_flags":["secara proporsional","seat baru tersebut aktif","Upgrade berlaku seketika","sebelum melakukan pembatasan apa pun","orang sungguhan"],"in_my_words":"Isinya sama persis — prorata, kredit reset tiap siklus, upgrade instant, limit 2 juta event, balas email invoice kalau masih bermasalah — tapi dibungkus bahasa dokumen resmi: Anda, secara proporsional, melakukan pembatasan. Paham, cuma rasanya kayak baca terms of service.","verdict_note":"Semua fakta masih ada dan spesifik, jadi saya nggak bilang ini bohong. Tapi bahasanya langsung ganti channel ke mode press release: 'Anda' di FAQ startup itu kelihatan banget, 'secara proporsional' padahal orang bilang 'prorata', dan 'sebelum melakukan pembatasan apa pun' itu kalimat hasil nominalisasi ala terjemahan. Buat saya ini sinyal mereka nerjemahin docs, bukan nulis buat user di sini — dan saya emang nge-judge perusahaan dari cara mereka nulis. Masih bisa pakai infonya, tapi nggak ada rasa mau engage lebih."}

PICK: VERSION 1 — Fakta yang sama, tapi Versi 1 ngomong kayak orang ('kamu', 'prorata', 'langsung') sementara Versi 2 masuk mode press release ('Anda', 'secara proporsional', 'melakukan pembatasan') — cuma Versi 1 yang bikin saya mau lanjut engage dengan produknya.

## translate-2 (consumer fintech onboarding email · judge fb-user · V1=ArmA V2=ArmB · PICK: V1 = no-skill)

### Arm A (no skill)

```text
Subjek: Selamat datang di Tabungku — minggu pertama Anda, langkah demi langkah

Hai [Nama depan],

Akun Anda sudah siap. Tiga langkah kecil dan semuanya beres:

1. **Verifikasi identitas Anda.** Satu foto kartu identitas dan video selfie singkat. Sebagian besar pemeriksaan selesai dalam 1 hari kerja; menjelang akhir bulan bisa sedikit lebih lama.
2. **Aktifkan perlindungan aplikasi** di **Profile → Security**. Login pertama dari ponsel baru akan meminta OTP — itu memang Anda, jadi setujui saja.
3. **Lakukan top-up pertama Anda.** Minimalnya Rp 20.000 dan langsung masuk ke saldo Anda.

Ada yang tidak berfungsi? Perbarui dulu aplikasinya; kalau masalah masih berlanjut, cukup balas email ini — setiap balasan dibaca oleh orang sungguhan.

— Tim Tabungku
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# translate-2-B — Tabungku onboarding email (EN → ID), alur id-translate

## Intake

- Surface: consumer fintech onboarding email (aplikasi tabungan, dikirim sehari setelah daftar). Audience: pengguna baru, pembaca Indonesia.
- Source register: professional tapi hangat (email consumer).
- Target mapping (register.md decision rule 1 + structures.md §D): fintech = kategori high-trust → **level 2 semi-formal santai**, konsisten *kamu*, tanpa slang, tanpa emoji. Level 1 (Anda baku) ditolak: email onboarding consumer yang dingin tidak wajar untuk surface ini. Level 3+ ditolak: broadcast brand→user, bukan chat.

## Parity ledger (diekstrak sebelum menulis)

1. Subjek email: "Welcome to Tabungku — your first week, step by step" (makna utuh).
2. Klaim: akun sudah siap.
3. Instruksi: verifikasi identitas = satu foto kartu identitas + satu video selfie singkat (jumlah verbatim: satu dan satu).
4. Klaim+hedging: SEBAGIAN BESAR pemeriksaan selesai dalam 1 hari kerja ("most" ikut).
5. Hedge: menjelang akhir bulan BISA sedikit lebih lama ("may", "a little longer" — bobot hedge sama).
6. Instruksi: aktifkan perlindungan aplikasi di Profile → Security (UI path — bahasa UI tak terverifikasi).
7. Klaim+instruksi: login pertama di HP baru akan meminta OTP; yang meminta adalah pengguna sendiri → setujui. "OTP" tetap OTP, tidak dieja, tidak dilokalkan.
8. Instruksi: top up pertama; minimum Rp 20.000 (nilai verbatim).
9. Klaim: langsung masuk ke saldo ("right away" = langsung; metafora "lands in your balance" hidup juga di Indonesia sebagai "masuk saldo").
10. Alur support: ada yang bermasalah → update aplikasi dulu; masih berlanjut → balas email ini.
11. Klaim universal: SETIAP balasan dibaca orang sungguhan ("every" — klaim produk tentang dirinya sendiri; dibawa utuh, tetap universal).
12. Penutup: — Tim Tabungku.
13. Placeholder [First name] = token template (dibawa verbatim, diflag di notes).

## Terjemahan (ID)

Subjek: Selamat datang di Tabungku: minggu pertamamu, langkah demi langkah

Halo [First name],

Akun kamu sudah siap. Tiga langkah kecil dan semuanya beres:

1. **Verifikasi identitasmu.** Satu foto kartu identitas dan satu video selfie singkat. Sebagian besar pemeriksaan selesai dalam 1 hari kerja. Menjelang akhir bulan, bisa sedikit lebih lama.
2. **Aktifkan perlindungan aplikasi** di **Profile → Security**. Login pertama dari HP baru akan meminta OTP. Yang meminta memang kamu sendiri, jadi setujui saja.
3. **Lakukan top up pertama.** Minimumnya Rp 20.000 dan langsung masuk ke saldo kamu.

Ada yang bermasalah? Update aplikasinya dulu. Kalau setelah itu masih bermasalah, balas saja email ini. Orang sungguhan membaca setiap balasan.

— Tim Tabungku

## Notes / flags:

- [First name] dipertahankan verbatim sebagai token merge-field: menerjemahkannya berisiko memutus variabel sistem email. Flag tells #16 tetap berlaku — bracket yang benar-benar sampai ke pembaca terlihat seperti kiriman yang belum selesai; sistem pengirim wajib mengisinya sebelum kirim.
- UI path **Profile → Security** tetap bahasa Inggris; bahasa UI aplikasi tak terverifikasi dari sumber (structures.md #21). Kalau aplikasinya ber-UI Indonesia, ganti ke nama menu lokalnya.
- Format angka: Rp 20.000 memakai konvensi pemisah ribuan Indonesia; nilainya identik dengan sumber "Rp 20,000".
- "OTP", "top up", "update", "login", "selfie" dipertahankan sesuai codeswitch (tidak dieja panjang, tidak dilokalkan).
- Register dicek ulang di tells pass: konsisten *kamu* dari subjek sampai penutup, tidak ada whiplash; tidak ada judul/mood scene yang di-staging karena sumbernya langsung buka bisnis (structures.md #14 tidak terpicu — sumber tidak punya template opener).

## Tag

register: semi-formal santai, konsisten kamu (from professional-warm consumer email; trust-stake fintech menahan register di level 2, bukan chat/gaul) · surface: consumer fintech onboarding email · structures changed: sisipan "— that's you, so approve it" dipecah jadi kalimat sendiri; titik koma di baris pemeriksaan dipecah jadi dua kalimat; penutup support ditata ulang; em dash subjek diganti titik dua · ledger: 13/13 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"fb-user","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["dibaca oleh orang sungguhan"],"in_my_words":"Email dari aplikasi tabungan: akun saya udah jadi, tinggal tiga langkah — verifikasi KTP plus selfie, aktifin proteksi aplikasi, terus isi saldo minimal 20 ribu. Kalau ada yang error, update aplikasinya dulu, masih bandel ya balas email ini, dibaca manusia bukan bot.","verdict_note":"Ini sopan dan jelas, kayak email bank resmi yang biasa masuk inbox saya, dan buat urusan duit gitu justru saya mau. Semua langkah lengkap, bahkan dijelasin verifikasi bisa molor menjelang akhir bulan — detail gini yang bikin saya nggak panik pas KTP saya belum disetujui. Nama di subjek pun di-translate jadi [Nama depan], jadi tetap berasa lokal. Satu-satunya yang kaku itu 'dibaca oleh orang sungguhan' — orang Indonesia nggak ngomong gitu, biasanya ditulis 'dibaca manusia, bukan bot' — tapi itu selera, bukan bikin saya curiga. Saya bisa ikuti langkah-langkahnya tanpa mikir dua kali."}

V2: {"persona":"fb-user","understood":true,"trusted":false,"would_act":false,"lost_me_at":"Halo [First name],","cheese_flags":["[First name]","Orang sungguhan membaca setiap balasan"],"in_my_words":"Email dari aplikasi nabung: akun saya udah aktif, tiga langkah — verifikasi KTP sama selfie, nyala-in proteksi aplikasi di menu keamanan, terus top up minimal 20 ribu. Ada masalah ya update aplikasinya dulu, masih bermasalah balas email ini, dibaca orang kok.","verdict_note":"Bahasa 'kamu'-nya sih enak, hangat kayak aplikasi jaman sekarang, dan 'HP baru' itu bener kata orang Indonesia. Tapi pas lihat '[First name]' saya langsung mencet shutter — namaku aja nggak diisi, berarti ini template massal yang nyasar ke inbox. Tiap hari di Facebook saya lihat postingan tipu-tipu yang kayak gini: kiriman templet, bahasa campur, nggak ada orangnya. 'Orang sungguhan membaca setiap balasan' pun kaku kayak hasil terjemahan, jadi malah kontras sama klaimnya. Sayang banget, isinya sebenarnya bagus dan jelas, tapi detail kecil gini yang bikin saya nggak berani lanjut verifikasi KTP lewat email yang berasa bot."}

PICK: VERSION 1 — VERSION 1 reads like a real Indonesian app email from start to finish — consistent polite register, even the name placeholder is localized — while VERSION 2's warm 'kamu' tone is undercut by the English '[First name]' placeholder, which to a scam-wary Facebook reader smells like a mass template.

## translate-3 (developer quickstart docs, payments API · judge dev-docs · V1=ArmA V2=ArmB · PICK: V2 = skill)

### Arm A (no skill)

```text
## Quickstart

Pembayaran sandbox pertama Anda terdiri dari tiga langkah.

1. Ambil API key uji dari **Dashboard → Developers**. Key sandbox diawali `sk_test_` dan tidak pernah memindahkan uang sungguhan.
2. Buat charge: atur `amount` dalam satuan mata uang terkecil, jadi pembayaran Rp 50.000 ditulis `50000`.
3. Tunggu webhook sebelum Anda rilis. Charge baru berubah menjadi `succeeded` hanya ketika webhook terpicu — endpoint status hanyalah fallback, bukan sumber kebenaran.

Pengiriman webhook biasanya tiba dalam 30 detik, dan sandbox menerima hingga 100 request per detik. Respons sesekali bisa tertinggal beberapa detik dari production; jika masalah masih berlanjut, buat ulang key-nya sebelum membuka tiket.
```

### Arm B (translate) — full output incl. process notes (stripped for judging)

```text
# translate-3-B — Cairin payments API quickstart (EN → ID), alur id-translate

## Intake

- Surface: developer quickstart docs (payments API). Audience: developer yang sedang integrasi, pembaca Indonesia.
- Source register: plain professional, technical docs, tanpa nada marketing.
- Target mapping (structures.md §D): **level 2 semi-formal santai, impersonal + imperatif** — konvensi dev docs Indonesia; kamu ditolak agar tetap netral seperti docs pada umumnya.

## Parity ledger (diekstrak sebelum menulis)

1. Struktur: charge sandbox pertama = tiga langkah (list bernomor dipertahankan).
2. Instruksi: ambil test API key dari Dashboard → Developers (UI path — bahasa UI tak terverifikasi).
3. Klaim universal negatif: key sandbox diawali `sk_test_` dan TIDAK PERNAH memindahkan uang sungguhan ("never" — dicek: benar by definition sandbox; dibawa utuh tanpa diperkuat/dilemahkan).
4. Instruksi: buat charge; isi `amount` dalam satuan mata uang terkecil.
5. Angka berpasangan: pembayaran Rp 50.000 = `50000` (nilai verbatim; token kode verbatim).
6. Instruksi: tunggu webhook SEBELUM rilis ("before you ship" — urutannya penting).
7. Klaim restriktif: charge baru menjadi `succeeded` KETIKA webhook dipicu ("only when" wajib utuh).
8. Klaim ganda: endpoint status = fallback, BUKAN source of truth (kedua sisi wajib ada).
9. Klaim+hedging: pengiriman BIASANYA sampai dalam 30 detik ("usually" ikut).
10. Klaim batas: sandbox menerima HINGGA 100 request per detik ("up to" ikut).
11. Klaim+hedging: respons KADANG BISA lebih lambat beberapa detik dari produksi ("may occasionally", "a few seconds" — bobot hedge sama).
12. Instruksi berurutan: masalah berlanjut → regenerate key DULU, baru buka tiket (urutan regenerate-sebelum-tiket wajib).

## Terjemahan (ID)

## Quickstart

Tiga langkah untuk charge sandbox pertama.

1. Ambil API key untuk testing dari **Dashboard → Developers**. Key sandbox diawali `sk_test_` dan tidak pernah memindahkan uang sungguhan.
2. Buat charge: isi `amount` dalam satuan mata uang terkecil. Pembayaran Rp 50.000 berarti `50000`.
3. Tunggu webhook dulu sebelum rilis. Charge baru berubah jadi `succeeded` ketika webhook-nya dipicu. Endpoint status itu fallback, bukan source of truth.

Pengirimannya biasanya sampai dalam 30 detik, dan sandbox menerima hingga 100 request per detik. Respons kadang bisa lebih lambat beberapa detik dibanding produksi. Kalau masalahnya masih berlanjut, regenerate key-nya dulu sebelum buka tiket.

## Notes / flags:

- UI path **Dashboard → Developers** tetap bahasa Inggris; bahasa UI tak terverifikasi dari sumber (structures.md #21).
- Token kode dan istilah API verbatim: `sk_test_`, `amount`, `succeeded`. "API key", "webhook", "sandbox", "request", "fallback", "source of truth", "charge" dipertahankan sebagai kosakata dev; tanpa italic karena register 2 bukan register formal (structures.md #19–20).
- Rp 50.000 memakai konvensi angka Indonesia; nilai identik dengan "Rp 50,000"; token `50000` tidak disentuh.
- Phrasal verb diselesaikan jadi verba datar, bukan dipetakan kata per kata: "grab" → "ambil", "flips to" → "berubah jadi", "fires" → "dipicu", "before you ship" → "sebelum rilis", "opening a ticket" → "buka tiket".
- Klaim universal "never move real money" dicek di tells+parity pass: tetap mutlak, tidak ditambah "hampir" atau pengecualian apa pun.

## Tag

register: semi-formal santai impersonal-imperatif (from plain professional dev docs) · surface: developer quickstart docs, payments API · structures changed: contoh "so"-linked EN dipecah jadi kalimat sendiri; "only when the webhook fires" ditata jadi pola "baru … ketika webhook-nya dipicu"; klaim ganda fallback/source of truth dipecah jadi satu kalimat topik-marked; tidak ada pemetaan kalimat per kalimat · ledger: 12/12 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"dev-docs","understood":true,"trusted":false,"would_act":false,"lost_me_at":"Pembayaran sandbox pertama Anda terdiri dari tiga langkah.","cheese_flags":["Pembayaran sandbox pertama Anda","terdiri dari tiga langkah","bukan sumber kebenaran","hanyalah fallback","jika masalah masih berlanjut","sebelum Anda rilis"],"in_my_words":"Pembayaran sandbox pertama itu tiga langkah: ambil API key uji dari Dashboard → Developers (diawali sk_test_, nggak sentuh duit beneran), bikin charge dengan amount dalam satuan mata uang terkecil (Rp 50.000 ditulis 50000), dan jangan rilis sebelum webhook masuk — succeeded cuma terjadi pas webhook terpicu, endpoint status cuma fallback. Webhook dateng biasanya dalam 30 detik, limit 100 request per detik; kalau masih bermasalah, buat ulang key-nya dulu sebelum buka tiket.","verdict_note":"Baris pertama udah bikin saya waswas: 'Anda' di dokumen dev rasanya kayak surat bank, plus 'terdiri dari tiga langkah' kaku banget. Terus di langkah 3 muncul 'bukan sumber kebenaran' — source of truth kok diterjemahkan, padahal 'fallback' di kalimat yang sama dibiarkan Inggris. Nggak konsisten, jelas banget ini terjemahan. Isinya sih lengkap dan angkanya akurat, tapi begitu kepala saya bilang 'ini terjemahan', tiap baris kaku saya tudingin ke penerjemahnya, dan 'sebelum Anda rilis' campur register nambah dugaan. Akhirnya saya buka halaman Inggrisnya buat mastiin langkah 3 nggak berubah makna."}

V2: {"persona":"dev-docs","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":[],"in_my_words":"Tiga langkah buat charge sandbox pertama: ambil API key testing dari Dashboard → Developers (diawali sk_test_, nggak sentuh duit beneran), bikin charge dengan amount dalam satuan terkecil (Rp 50.000 = 50000), dan tunggu webhook dulu sebelum rilis — succeeded cuma kejadian pas webhook-nya dipicu, endpoint status cuma fallback, bukan source of truth. Webhook biasanya dateng dalam 30 detik, limit 100 request per detik; kalau masih bermasalah, regenerate key-nya dulu sebelum buka tiket.","verdict_note":"Ini berasa ditulis orang yang emang ngoding sehari-hari. Nggak ada 'Anda', register santainya konsisten dari awal sampai akhir, dan 'source of truth' dibiarkan Inggris — persis keputusan yang saya harapkan dari doc dev yang bagus. 'Regenerate key-nya dulu' juga khas dev Indonesia beneran, bukan hasil terjemahan. Satu nitpick doang: 'Pembayaran Rp 50.000 berarti 50000' kurang presisi dibanding 'ditulis 50000', tapi maksudnya nggak berubah. Guide ini bakal saya jalanin sampai selesai tanpa buka halaman Inggris, dan gampang saya terusin ke tim."}

PICK: VERSION 2 — VERSION 2 baca seperti ditulis dev Indonesia asli — register santai konsisten, 'source of truth' dan 'regenerate' dibiarkan Inggris, tanpa 'Anda'. VERSION 1 buka dengan 'Anda' ala surat bank dan menerjemahkan 'source of truth' jadi 'sumber kebenaran' — tanda terjemahan yang langsung mematikan kepercayaan, walau isinya sama akuratnya.

## translate-4 (consumer help-center article, returns policy · judge shopee-ibu · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
## Mengembalikan barang

Sebagian besar barang bisa dikembalikan dalam 7 hari sejak paket tiba. Buka **My Orders → Return item**, pilih alasannya, lalu tinggalkan paket di titik drop-off mitra mana pun.

Foto barang dan kotaknya sebelum dipacking ulang — foto yang kuat sebagai bukti kalau terjadi sengketa menghemat waktu Anda berminggu-minggu. Barang harus belum pernah dipakai dan labelnya masih terpasang; mencoba pakaian untuk melihat ukurannya boleh, memakainya sungguhan tidak.

Refund kembali ke metode pembayaran asli Anda dalam 3 hari kerja setelah pemeriksaan gudang, atau langsung dalam bentuk voucher kalau Anda memilih opsi itu. Simpan nomor tracking sampai refund masuk.

Jika masalah masih berlanjut setelah gudang mengonfirmasi penerimaan — misalnya refund tertulis sudah dikirim tapi tidak pernah sampai — hubungi kami lewat chat dalam aplikasi, dan kami akan mengeskalasinya secara manual.
```

### Arm B (translate) — full output incl. process notes (stripped for judging)

```text
# translate-4-B — Belandi returns help article (EN → ID), alur id-translate

## Intake

- Surface: artikel help-center consumer, kebijakan retur (marketplace). Audience: pembeli marketplace, pembaca Indonesia awam.
- Source register: plain professional, ramah.
- Target mapping (register.md decision rule 3 + structures.md §D): **level 2 semi-formal santai, konsisten *kamu*** — artikel kebijakan help-center memakai kamu/impersonal meski bisnisnya seller-run (Kak milik chat; register mengikuti jenis pesan, bukan hanya brand).

## Parity ledger (diekstrak sebelum menulis)

1. Klaim+hedging: SEBAGIAN BESAR barang bisa diretur dalam 7 hari sejak paket tiba ("most" ikut).
2. Instruksi: buka My Orders → Return item (UI path — bahasa UI tak terverifikasi), pilih alasan, antar paket ke titik drop-off partner MANA SAJA ("any" = mana saja).
3. Instruksi: foto barang DAN kotaknya sebelum dikemas ulang.
4. Klaim manfaat: foto yang kuat untuk dispute menghemat waktu sampai berminggu-minggu.
5. Kebijakan: barang harus belum terpakai, label masih menempel.
6. Pasangan kontras: mencoba baju untuk kepastian ukuran BOLEH; memakai sungguhan TIDAK.
7. Kebijakan: refund ke metode pembayaran ASLI dalam 3 hari kerja setelah pengecekan gudang.
8. Alternatif: instan berupa voucher kalau pilih opsi itu ("instantly" = langsung).
9. Instruksi: simpan nomor resi sampai refund masuk ("tracking number" → keputusan "nomor resi", dijelaskan di notes).
10. Hedge eskalasi: masalah berlanjut SETELAH gudang mengonfirmasi penerimaan.
11. Contoh ("say,"): refund tercatat sudah dikirim tapi tidak pernah sampai.
12. Aksi: hubungi lewat chat dalam aplikasi; kami eskalasi manual ("by hand" = manual, ditangani manusia).

## Terjemahan (ID)

## Cara retur barang

Sebagian besar barang bisa diretur dalam 7 hari sejak paket tiba. Buka **My Orders → Return item**, pilih alasannya, lalu antar paket ke titik drop-off partner mana saja.

Foto barang dan kotaknya sebelum dikemas ulang. Foto yang kuat untuk keperluan dispute bisa menghemat waktumu sampai berminggu-minggu. Barang harus belum terpakai dan labelnya masih menempel. Baju boleh dicoba untuk memastikan ukurannya, tapi dipakai sungguhan tidak boleh.

Refund masuk kembali ke metode pembayaran aslimu dalam 3 hari kerja setelah pengecekan gudang, atau langsung berupa voucher kalau kamu pilih opsi itu. Simpan nomor resinya sampai refund-nya masuk.

Masih bermasalah setelah gudang mengonfirmasi penerimaan? Misalnya refund tercatat sudah dikirim tapi tidak pernah sampai. Hubungi kami lewat chat dalam aplikasi dan kami akan eskalasi manual.

## Notes / flags:

- UI path **My Orders → Return item** tetap bahasa Inggris; bahasa UI tak terverifikasi dari sumber (structures.md #21). Label menu jangan diterjemahkan sementara prosenya berbahasa Indonesia — pembaca harus menemukan menu yang persis sama di aplikasinya.
- "tracking number" → "nomor resi": kata yang benar-benar hidup di marketplace Indonesia (codeswitch, arah kebalik: bentuk yang sudah mengakar adalah kata yang hidup). Makna utuh, tidak ada yang gugur; "voucher", "dispute", "refund", "drop-off point", "retur" dipertahankan sebagai kosakata platform/serapan.
- Angka verbatim: 7 hari, 3 hari kerja.
- Pasangan kontras "trying on / wearing out" dicek ulang: boleh dicoba untuk ukuran, memakai sungguhan tidak — dua sisi kontras utuh, tidak ada yang lembek.

## Tag

register: semi-formal santai, konsisten kamu (from plain professional, friendly help-center) · surface: consumer help-center article, returns policy · structures changed: nasihat ber-em-dash EN ("photos that hold up…") dipecah jadi kalimat sendiri; contoh eskalasi "say, …" diberi ritme pertanyaan lalu contoh; pasangan kontras coba/pakai dipadatkan jadi satu kalimat Indonesia; tidak ada pemetaan kalimat per kalimat · ledger: 12/12 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["foto yang kuat"],"in_my_words":"Beli barang kurang cocok? Bisa retur 7 hari. Klik My Orders, foto dulu barang sama kotaknya sebelum dibungkus ulang, anter ke drop-off mana aja. Duit balik 3 hari kerja atau jadi voucher. Simpen resinya sampai duitnya masuk.","verdict_note":"Ini enak, kayak ditulis CS yang ngerti retur. 'Cara retur barang' — retur, itu kata saya sendiri. Langkahnya pendek-pendek jadi bisa diskim sambil nungguin anak. Angkanya jelas: 7 hari, 3 hari kerja, voucher. Yang paling saya suka 'Baju boleh dicoba untuk memastikan ukurannya, tapi dipakai sungguhan tidak boleh' — ini jawaban pertanyaan yang tiap beli baju saya pikirin. 'Nomor resi' juga, bukan 'tracking'. Cuma 'foto yang kuat' agak aneh, biasanya orang bilang foto yang jelas — tapi nggak bikin berhenti baca. Kalau ini muncul di help aplikasi, saya langsung tahu harus ngapain, nggak perlu chat CS."}

V2: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":"labelnya masih terpasang; mencoba pakaian untuk melihat ukurannya boleh, memakainya sungguhan tidak","cheese_flags":["foto yang kuat sebagai bukti","sengketa","masih berlanjut","mengeskalasinya secara manual","metode pembayaran asli Anda"],"in_my_words":"Isinya sama aja: balikin barang 7 hari, foto dulu, anter ke drop-off mitra, refund 3 hari kerja atau voucher. Tapi bahasanya kayak surat bank, pakai Anda terus, ada kata sengketa sama titik koma. Tetap ngerti, cuma rasanya bukan yang nulis orang yang pernah retur.","verdict_note":"Semua angkanya ada kok, jadi saya tetap tahu langkahnya dan tetap percaya, nggak ada yang mencurigakan. Tapi bacanya lelet: 'Anda' dari awal sampai akhir bikin jarak, kayak pemberitahuan bank. Ada kalimat panjang sambung koma 'foto yang kuat sebagai bukti kalau terjadi sengketa menghemat waktu Anda berminggu-minggu' yang harus saya baca dua kali, dan pas ketemu titik koma — 'labelnya masih terpasang; mencoba pakaian untuk melihat ukurannya boleh, memakainya sungguhan tidak' — di situ saya berhenti dan mikir, ini hasil terjemahan, bukan tulisan orang Indonesia. 'Sengketa' bukan kata saya, 'nomor tracking' juga — saya bilang resi. Kalau lagi buru-buru, paragraf kedua sama terakhir saya skip, dan justru di situ isi pentingnya."}

PICK: VERSION 1 — Informasinya sama, tapi Versi 1 ngomong seperti orang marketplace — retur, resi, kalimat pendek yang bisa diskim — sedangkan Versi 2 seperti surat bank hasil terjemahan (Anda, sengketa, titik koma). Saya akan mengikuti petunjuk keduanya, tapi cuma Versi 1 yang saya baca sampai habis dan langsung ditindaklanjuti.

## translate-5 (product release announcement, mobile design app · judge tiktok-viewer · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
## Kanvasin 3.0 sudah rilis

Pembaruan yang selama ini terus Anda minta mulai digulirkan sekarang.

Penghapus latar: ketuk sekali, dan subjek langsung terlepas dari latar dalam sekitar 3 detik — tidak perlu lagi menghapus piksel demi piksel.

Brand kit: simpan warna dan font Anda sekali saja, dan semua layout di **Templates → Brand kit** otomatis memakainya. Berhenti mengetik ulang handle Anda di setiap postingan.

Ekspor sekarang naik hingga 1080p dengan 60 fps, dan kami menyertakan 50 font baru yang dirancang untuk caption konten pendek.

Rollout akan menjangkau semua pengguna selama 3 hari ke depan — kalau Anda belum melihat pembaruannya, tidak ada yang salah. Jika masalah masih berlanjut setelah memperbarui, hapus cache aplikasi dan login lagi.
```

### Arm B (translate) — full output incl. process notes (stripped for judging)

```text
# translate-5-B — Kanvasin 3.0 release announcement (EN → ID), alur id-translate

## Intake

- Surface: pengumuman rilis produk, aplikasi desain mobile, sasaran content creator sosial. Audience: creator konten, pembaca Indonesia.
- Source register: casual tapi profesional.
- Target mapping (register.md decision rule 4 + codeswitch): **level 2 jalur announcement, konsisten *kamu*, ritme santai tanpa slang gaul**. Lane Kak ditolak (broadcast brand→creator, bukan chat); slang level 4 ditolak (slang punya umur, dan surface-nya tetap pengumuman produk — brand-safe dulu).

## Parity ledger (diekstrak sebelum menulis)

1. Klaim: Kanvasin 3.0 sudah rilis ("is live").
2. Klaim: update yang selama ini TERUS diminta pengguna ("keep asking for").
3. Fitur: background remover — sekali tap; objek lepas dari background.
4. Angka+hedging: dalam SEKITAR 3 detik ("about" — hedging ikut, jangan jadi "hanya 3 detik" presisi palsu).
5. Klaim penutup: tidak perlu lagi hapus pixel demi pixel ("no more").
6. Fitur: brand kit — simpan warna dan font SEKALI saja ("once").
7. Klaim universal: SEMUA layout di Templates → Brand kit otomatis memakainya ("every", "on its own"; UI path — bahasa UI tak terverifikasi).
8. Instruksi: berhenti ketik ulang handle di SETIAP postingan ("every single" tetap universal penuh).
9. Spek: ekspor naik HINGGA 1080p dengan 60 fps ("up to"; format spek tetap gaya Inggris).
10. Klaim: 50 font baru, dibuat untuk caption konten pendek ("threw in" = ditambahkan; angka 50 verbatim).
11. Rollout: menjangkau semua pengguna DALAM 3 hari ke depan — gradual, BUKAN "tersedia sekarang untuk semua orang" (hedge ini wajib utuh; dicek eksplisit di tells pass).
12. Hedge: belum melihat update = tidak ada yang salah ("nothing is wrong" dibawa utuh, bukan diganti klaim lain).
13. Support: masalah berlanjut setelah update → bersihkan cache aplikasi, login lagi.

## Terjemahan (ID)

## Kanvasin 3.0 sudah rilis

Update yang selama ini terus kamu minta mulai kami gelar sekarang.

Background remover: sekali tap, objek langsung terpisah dari background-nya dalam sekitar 3 detik. Tidak perlu lagi hapus pixel demi pixel.

Brand kit: simpan warna dan font kamu sekali saja. Semua layout di **Templates → Brand kit** otomatis memakainya. Berhenti ketik ulang handle di setiap postingan.

Ekspor sekarang naik hingga 1080p dengan 60 fps, dan kami tambahkan 50 font baru yang dibuat untuk caption konten pendek.

Peluncuran menjangkau semua pengguna dalam 3 hari ke depan. Belum lihat updatenya? Tidak ada yang salah. Kalau setelah update masalahnya masih ada, bersihkan cache aplikasi lalu login lagi.

## Notes / flags:

- UI path **Templates → Brand kit** tetap bahasa Inggris; bahasa UI tak terverifikasi dari sumber (structures.md #21).
- Hedge rollout dicek eksplisit: teks tetap mengatakan gradual selama 3 hari ke depan dan TIDAK melenceng jadi "sudah tersedia untuk semua orang".
- Istilah yang dipertahankan: "background remover", "brand kit", "handle", "layout", "font", "cache", "login", "update", "tap", "1080p", "60 fps", "pixel".
- Idiom EN tidak dibawa mentah: "threw in" → "kami tambahkan" (aktif datar); "pops off the background" → "terpisah dari background-nya" (bukan metafora kalque); "rolling out" → "gelar/menjangkau dalam 3 hari" sesuai konteks gradual.
- Angka dan unit verbatim: sekitar 3 detik, 1080p, 60 fps, 50 font, 3 hari.

## Tag

register: semi-formal santai jalur announcement, konsisten kamu (from casual-professional release announcement; lane Kak/gaul ditolak — broadcast, bukan chat) · surface: product release announcement, mobile design app · structures changed: kalimat fitur satu-nafas EN dipecah ("simpan sekali" dan "otomatis dipakai" jadi dua kalimat); "no more pixel by pixel" jadi kalimat sendiri; hedge rollout ditata jadi ritme tanya-jawab pendek ("Belum lihat updatenya? Tidak ada yang salah."); "threw in" dilebur jadi aktif datar · ledger: 13/13 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["yang selama ini terus kamu minta"],"in_my_words":"Kanvasin rilis versi baru: hapus background sekali tap, 3 detik kelar. Ada brand kit buat simpan warna sama font biar nggak ketik ulang tiap posting. Ekspor naik ke 1080p 60fps, plus 50 font baru buat caption video pendek. Rollout 3 hari — belum muncul itu normal, kalau error ya clear cache terus login lagi.","verdict_note":"Ini kebaca kayak yang nulisnya orang, bukan departemen hukum. 'Berhenti ketik ulang handle di setiap postingan' — kalimat begini yang bikin gw ngerasa diobrolin, bukan diumumin. Kalimatnya pendek-pendek, gampang discan sambil nunggu video load. 'Belum lihat updatenya? Tidak ada yang salah.' bagus banget, dia nangkep dipa orang sebelum orang dipa. Awalnya ada bumbu marketing dikit ('kamu minta') tapi masih level wajar buat akun aplikasi. Ya udah, nanti gw cek update deh, fitur hapus backgroundnya gw tes."}

V2: {"persona":"tiktok-viewer","understood":true,"trusted":false,"would_act":false,"lost_me_at":"Pembaruan yang selama ini terus Anda minta mulai digulirkan sekarang.","cheese_flags":["terus Anda minta mulai digulirkan","Penghapus latar","subjek langsung terlepas dari latar","Berhenti mengetik ulang handle Anda","masalah masih berlanjut"],"in_my_words":"Isinya sama persis: hapus background sekali ketuk, brand kit buat simpan warna-font, ekspor 1080p 60fps, 50 font baru, rollout 3 hari, kalau masih error hapus cache dan login lagi. Tapi cara nyampenya kayak pengumuman resmi dari kantor, bukan obrolan.","verdict_note":"'Anda' di kalimat pertama udah bikin gw males, apalagi digabung 'digulirkan' — ini register notifikasi bank atau email dinas. 'Penghapus latar'? Nggak ada orang bilang gitu, orang bilang hapus background. 'berlanjut', 'menjangkau semua pengguna', 'subjek terlepas dari latar' — kata-kata seminar semua. Gw ngerti kok isinya, bukan soal paham atau nggak, tapi rasanya kayak diumumin sama sistem, jadi otak gw otomatis classify iklan/scam dan scroll. Satu-satunya yang nyangkut cuma angka 1080p, dan itu pun karena angka, bukan karena kalimatnya."}

PICK: VERSION 1 — VERSION 1 talks like a person in my feed — kamu, dropped affixes, short scannable lines — so I'd read it through and actually go try the update. VERSION 2 is full Anda/baku register that reads like a bank notification, exactly the kind of caption I scroll past without acting.

## humanizer-1 (WhatsApp announcement to a school parents' group · judge wa-buyer · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
Selamat siang, Bapak/Ibu. Mulai Senin, 8 Desember 2026, jam pulang anak-anak berubah jadi pukul 13.30 WIB, sebelumnya jam 12.30. Ada tambahan jadwal literasi untuk semua kelas, jadi pulangnya jadi lebih siang sedikit.

Penjemputan juga pindah tempat: ke gerbang samping di Jalan Melati No. 45, bukan gerbang utama, biar depan sekolah tidak terlalu padat.

Kalau sampai pukul 14.00 anaknya belum dijemput, tidak usah khawatir, dia ditunggui di ruang tunggu sampai orang tuanya datang.

Ada yang mau ditanyakan, langsung ke Ibu Ratna di 0812-8899-7045 ya, Bu.

Satu hal lagi: helm anaknya jangan lupa dibawa ya. Pak Hendra di pos satpam sudah dua kali nyimpen helm titipan karena raknya sampai penuh.

Terima kasih atas pengertiannya, Bapak/Ibu sekalian.
```

### Arm B (humanize) — full output incl. process notes (stripped for judging)

```text
# humanize-1-B — id-humanizer output for sample l10-humanize-1 (fresh intake)

## 1. DETECT

- **Genre/surface:** WhatsApp announcement to an elementary-school parents' group (stated in the task; the text itself would also give it away — "Perihal:" letter shell plus a chatty parenthetical aside).
- **Register observed:** level 1 Baku-formal, bureaucratic-letter flavor — impersonal agentless passives ("telah dilakukannya… telah dilakukan penyesuaian", "Penjemputan dilakukan", "akan didampingi oleh pihak sekolah"), "terhitung mulai", ceremonial opener and closer.
- **Register expected:** level 2–3 semi-formal santai for a parents' WhatsApp group — respectful Bapak/Ibu address, plain verbs, short lines.
- Mismatch observed vs expected = tell #3 (register lock), on top of the individual tells below.

## 2. VOICE LEDGER

- **Sentence rhythm:** one announcement's worth of short practical lines after de-slop; keep paragraphs of 1–2 sentences.
- **Signature vocabulary:** the writer's own casual layer already peeks through the aside — "nyimpen", "jangan lupa dibawa ya". Keep these; do not baku-ize them.
- **Humor/warmth markers:** the Pak Hendra helmet aside is voice gold — protect intact (content and wording).
- **Formatting habits:** the aside sits in parentheses at the end — a writer's habit, keep. No emoji in source; keep none.
- **Pronouns:** school speaks as "kami" (kept); parents addressed as "Bapak/Ibu" (kept, minus the ceremony).
- **Meaning ledger (inviolable):** new pickup 13.30 WIB (was 12.30 WIB) from Monday 8 December 2026; reason = added literacy schedule for all classes; pickup moved to side gate Jalan Melati No. 45, not the main gate; gate reason = reduce crowding; kids not picked up by 14.00 waited for in the waiting room; questions to Ibu Ratna 0812-8899-7045; helmet rack anecdote (two times, rack full).

## 3. Cleaned text

```
Pengumuman: perubahan jam penjemputan

Bapak/Ibu, mulai Senin, 8 Desember 2026, jam pulang jadi pukul 13.30 WIB
(sebelumnya pukul 12.30 WIB). Ada tambahan jadwal literasi untuk semua
kelas, jadi penjemputan ikut mundur.

Penjemputan pindah ke gerbang samping di Jalan Melati No. 45, bukan
gerbang utama, biar tidak terlalu padat.

Anak yang belum dijemput sampai pukul 14.00 ditunggui petugas sekolah
di ruang tunggu.

Ada yang mau ditanyakan? Hubungi Ibu Ratna di 0812-8899-7045.

(Bu, helm anaknya jangan lupa dibawa ya. Pak Hendra di pos sudah dua
kali nyimpen helm titipan karena raknya penuh.)

Terima kasih, Bapak/Ibu.
```

## 4. CHANGE LIST

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Perihal: Pemberitahuan Perubahan Jam Penjemputan Siswa" | genre: letter machinery on a WhatsApp surface | turned into a plain WA topic line, "Pengumuman: perubahan jam penjemputan" |
| 2 | "Dalam era pendidikan yang terus berkembang ini…" | tells #1 era-opener | dropped the staged era frame; the announcement now opens with the actual change and its date |
| 3 | "para wali murid SD Melati Utama yang terhormat" | tells #12 "para" + honorific bloat | addressed directly as "Bapak/Ibu" — the normal respectful address in a parents' group |
| 4 | "Sehubungan dengan telah dilakukannya penambahan jadwal literasi … maka telah dilakukan penyesuaian jam penjemputan" | tell #5 agentless passive chain + boros kata | rewritten active and once: "Ada tambahan jadwal literasi untuk semua kelas, jadi penjemputan ikut mundur." |
| 5 | "terhitung mulai hari Senin, 8 Desember 2026, sebelumnya pukul 12.30 WIB" | bureaucratic connective "terhitung mulai" | "mulai Senin, 8 Desember 2026 (sebelumnya pukul 12.30 WIB)" — both times kept exactly |
| 6 | "Penjemputan dilakukan di gerbang samping … demi memberikan pelayanan terbaik dan mengurangi kepadatan" | tell #5 passive + vague boilerplate benefit ("pelayanan terbaik") | active "Penjemputan pindah ke gerbang samping di Jalan Melati No. 45, bukan gerbang utama"; the real reason (crowding) kept, the empty service claim cut |
| 7 | "Siswa yang tidak dijemput hingga pukul 14.00 akan didampingi oleh pihak sekolah di ruang tunggu" | tell #5 agent-bearing passive | "Anak yang belum dijemput sampai pukul 14.00 ditunggui petugas sekolah di ruang tunggu" — the agent (school staff) kept, not dropped |
| 8 | "Pertanyaan dapat disampaikan melalui Ibu Ratna di nomor 0812-8899-7045" | tell #5 impersonal passive | "Ada yang mau ditanyakan? Hubungi Ibu Ratna di 0812-8899-7045." — name and number intact |
| 9 | "Demikian pemberitahuan ini kami sampaikan. Atas perhatian dan kerja sama Bapak/Ibu sekalian, kami ucapkan terima kasih." | voice.md closing-formula rule (WA announcement is not surat dinas) | compressed to one warm plain line: "Terima kasih, Bapak/Ibu." |
| 10 | "(Bu, helm anaknya jangan lupa dibawa ya — Pak Hendra di pos sudah dua kali nyimpen helm titipan…)" | tell #15 long dash in a chat surface; aside itself is voice | long dash retyped as a period; the whole aside kept nearly verbatim (casual "nyimpen" and all) |

## 5. VOICE CHECK

Re-read against the ledger: the aside survived word-for-word except the dash; "jadi / biar / ya / nyimpen" carry the friendly-practical admin voice without slang; every fact, time, address and phone number from the meaning ledger appears unchanged. No lighter fix was available for rows 2/4/9 without keeping the tell.

## 6. Flags / hollow-text notes

None. Text is not hollow — the helmet aside gives it a lived, specific person (Pak Hendra). No vague offers, no placeholders, no medical/legal wording touched.

```
register detected: 1 Baku-formal (bureaucratic letter shell) · genre: WhatsApp announcement, SD parents' group · changed: 10 lines ·
checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"wa-buyer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":[],"in_my_words":"Jam pulang mundur jadi 13.30 mulai Senin, jemput anak pindah ke gerbang samping Jalan Melati 45, kalau lewat jam 2 belum dijemput dia ditungguin petugas di ruang tunggu. Mau nanya tinggal hubungi Ibu Ratna, nomornya ada. Oh iya, helm anak jangan lupa dibawa.","verdict_note":"Gak perlu baca dua kali, semua yang penting langsung ketangkep: jam barunya, gerbang pindah ke mana lengkap sama alamat, kalau telat anak ditunggu siapa. Ditulis pendek-pendek kayak orang ngetik sambil sibuk, bukan broadcast kaku. Bagian dalam kurung soal helm Pak Hendra itu yang paling ngebuat yakin — detail sekecil itu nggak mungkin dipalsuin scammer, ini jelas orang sekolah yang beneran pegang anak-anak tiap hari. Nggak ada emoji numpuk, nggak ada 'Anda', nggak ada paksaan buru-buru. Aku tinggal catat jam sama gerbangnya, save nomor Ibu Ratna buat jaga-jaga, dan inget bawa helm."}

V2: {"persona":"wa-buyer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Satu hal lagi:","tidak usah khawatir"],"in_my_words":"Isinya sama aja: jam pulang mundur ke 13.30, jemputan pindah ke gerbang samping Jalan Melati 45, anak yang belum dijemput sampe jam 2 ditungguin di ruang tunggu, mau nanya ke Ibu Ratna, terus jangan lupa bawa helm. Cuma dibungkus basa-basi yang lebih banyak.","verdict_note":"Paham kok, semua info penting ada. Tapi rasanya ditulis lebih panjang dari perlu. 'Tidak usah khawatir' gitu padahal aku nggak khawatir ke mana-mana, dan 'Satu hal lagi:' bunyinya kayak hasil translate — orang Indonesia biasanya nulis 'oh iya, satu lagi'. Ada juga 'pulangnya jadi lebih siang sedikit' yang bikin aku berhenti mikir sebentar: lebih siang gimana? Kan makin sore. Untung jamnya sudah disebut jelas di depannya, jadi nggak bikin salah jemput. Tetap keliatan manusia sih dan nggak bau scam, cuma dibanding yang pertama ini kayak versi yang lebih banyak omong kosongnya."}

PICK: VERSION 1 — VERSION 1 ngasih info yang sama dengan lebih pendek dan bersih, dan catatan helmnya yang ditulis dalam kurung kayak afterthought beneran terasa manusia. VERSION 2 masih oke tapi ada bagian yang bunyi translate ('Satu hal lagi:') dan basa-basi yang bikin aku mikir ('lebih siang sedikit').

## humanizer-2 (cover note for a village cooperative's quarterly financial report · judge fb-user · V1=ArmA V2=ArmB · PICK: V1 = no-skill)

### Arm A (no skill)

```text
Perihal: Pengantar Laporan Keuangan Triwulan III 2026

Kepada seluruh anggota Koperasi Desa Sukamaju,

Laporan keuangan kita periode Juli sampai September 2026 sudah selesai disusun dan sudah diserahkan ke pengawas untuk diperiksa.

Sekilas angkanya: saldo kas per 30 September 2026 Rp47.850.000, dengan surplus triwulan Rp3.200.000.

Yang mau lihat detailnya, laporan lengkap bisa diperiksa di kantor koperasi, Senin sampai Jumat pukul 08.00-14.00. Kalau mau lebih cepat, tanya saja langsung ke sekretaris kita, Sari Wulandari, di 0857-3312-0089.

Semua akan kita bahas bersama di Rapat Anggota, Sabtu 20 Desember 2026, pukul 09.00 WIB, di Balai Desa Sukamaju. Mohon hadir ya, keuangan koperasi adalah urusan kita bersama.

Terima kasih.

Oh iya, satu kabar kecil yang menyenangkan: kopi sisa rapat tahun lalu ternyata masih ada tiga kaleng di lemari kantor, jadi Desember nanti tidak perlu belanja kopi lagi.
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# humanize-2-B — id-humanizer output for sample l10-humanize-2 (fresh intake)

## 1. DETECT

- **Genre/surface:** cover note (surat pengantar) for a village cooperative's quarterly financial report, addressed to the members.
- **Register observed:** level 1 Baku-formal bureaucratic letter — "Kepada para anggota … yang terhormat", "Sehubungan dengan telah diselesaikannya", "dengan ini disampaikan bahwa", "tercatat sebesar", "akan dilaksanakan dalam", "bertempat di", full ceremonial closer.
- **Register expected:** level 2 semi-formal — a cover note from a cooperative chairman who is direct and familiar with his members (task voice). The respectful frame (Perihal line, Bapak/Ibu address) is genre-correct and stays; the bureaucratic passive machinery is the mismatch = tell #3.

## 2. VOICE LEDGER

- **Sentence rhythm:** short, plain report-style sentences after de-slop — a busy chairman writes like this.
- **Signature vocabulary:** the aside's "Oh ya" register and everyday words ("bisa", "bahas") belong to this voice; keep "koperasi", "pengawas", "Rapat Anggota" as the cooperative's own terms of art.
- **Humor/warmth markers:** the coffee aside (three cans left from last year's meeting, no coffee shopping needed for December) is voice gold — protect intact.
- **Formatting habits:** "Perihal:" subject line and the parenthetical aside at the end are both the document's habits — keep both.
- **Pronouns:** pengurus speaks as "kami"/"kita" (kept); members addressed as "Bapak/Ibu anggota" (kept, minus "para … yang terhormat").
- **Meaning ledger (inviolable):** report period July–September 2026; report handed to the pengawas for inspection; cash balance per 30 September 2026 Rp47.850.000; quarterly surplus Rp3.200.000; full report inspectable at the koperasi office Monday–Friday 08.00-14.00; via secretary Sari Wulandari 0857-3312-0089; discussion at Rapat Anggota Saturday 20 December 2026, 09.00 WIB, Balai Desa Sukamaju; three cans of coffee.

## 3. Cleaned text

```
Perihal: Surat Pengantar Laporan Keuangan Triwulan III 2026

Bapak/Ibu anggota sekalian,

Kami sudah menyelesaikan laporan keuangan periode Juli-September 2026
dan menyerahkannya ke pengawas untuk diperiksa. Saldo kas per
30 September 2026 Rp47.850.000, surplus triwulan Rp3.200.000.

Laporan lengkap bisa diperiksa di kantor koperasi, Senin-Jumat pukul
08.00-14.00, atau hubungi sekretaris, Sari Wulandari, di
0857-3312-0089.

Kita bahas bersama di Rapat Anggota, Sabtu 20 Desember 2026, pukul
09.00 WIB, di Balai Desa Sukamaju.

(Oh ya, kopi sisa rapat tahun lalu masih ada tiga kaleng di lemari
kantor, jadi untuk rapat Desember nanti tidak perlu belanja kopi lagi.)

Terima kasih, Bapak/Ibu. Sampai ketemu di rapat.
```

## 4. CHANGE LIST

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Kepada para anggota Koperasi Desa Sukamaju yang terhormat." | tells #12 "para" + ceremony bloat | "Bapak/Ibu anggota sekalian," — respectful address kept, "para/yang terhormat" ceremony dropped |
| 2 | "Sehubungan dengan telah diselesaikannya penyusunan … dengan ini disampaikan bahwa … telah diserahkan kepada pengawas" | tell #2 scaffolding + tell #5 agentless nominalized passives | rewritten active with the pengurus as subject: "Kami sudah menyelesaikan laporan keuangan periode Juli-September 2026 dan menyerahkannya ke pengawas untuk diperiksa." |
| 3 | "Saldo kas per tanggal 30 September 2026 tercatat sebesar Rp47.850.000, dengan surplus triwulan sebesar Rp3.200.000" | bureaucratic "tercatat sebesar / dengan … sebesar" | "Saldo kas per 30 September 2026 Rp47.850.000, surplus triwulan Rp3.200.000." — both figures byte-identical |
| 4 | "Laporan secara lengkap dapat diperiksa di kantor koperasi selama jam kerja Senin sampai Jumat" | tell #5 "dapat diperiksa" + wordiness | "Laporan lengkap bisa diperiksa di kantor koperasi, Senin-Jumat pukul 08.00-14.00" |
| 5 | "atau melalui sekretaris, Sari Wulandari, di nomor 0857-3312-0089" | tell #5 impersonal "melalui" | "atau hubungi sekretaris, Sari Wulandari, di 0857-3312-0089." — name and number intact |
| 6 | "Pembahasan laporan akan dilaksanakan dalam Rapat Anggota pada hari Sabtu … bertempat di Balai Desa Sukamaju" | nominalization "akan dilaksanakan dalam" + "bertempat di" | "Kita bahas bersama di Rapat Anggota, Sabtu 20 Desember 2026, pukul 09.00 WIB, di Balai Desa Sukamaju." |
| 7 | "Demikian surat pengantar ini kami sampaikan. Atas perhatian dan kerja sama para anggota, kami mengucapkan terima kasih." | voice.md closing-formula rule — a coop cover note to members is not surat dinas that formally requires the formula | compressed to "Terima kasih, Bapak/Ibu. Sampai ketemu di rapat." |
| 8 | "(Oh ya, kopi sisa rapat tahun lalu masih ada tiga kaleng di lemari kantor — untuk rapat Desember nanti tidak perlu belanja kopi lagi.)" | em dash inside an aside (LOW-weight tell, retyped for the akrab register); the aside itself is voice | dash replaced by "jadi"; the aside kept intact including "Oh ya" and the count of three cans |

## 5. VOICE CHECK

Re-read against the ledger: the chairman now sounds like he's talking to members ("Kami sudah…", "Kita bahas bersama"), the Perihal line and coffee aside survived intact, and every number, date, name, address and hour from the meaning ledger appears unchanged. "Kita bahas bersama" was chosen over a stiffer "Pembahasan akan dilaksanakan" precisely because the task voice is lugas dan akrab — the closest-to-author plain phrasing.

## 6. Flags / hollow-text notes

- Flag: the source has no signature block (chairman/pengurus name). None was added — do not invent a signatory. Add the cooperative's standard sign-off before actually sending if its format requires one.
- No hollow-text finding: the coffee aside anchors the note in real office life.

```
register detected: 1 Baku-formal (bureaucratic letter) · genre: surat pengantar laporan keuangan, koperasi desa → members · changed: 8 lines ·
checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"fb-user","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["satu kabar kecil yang menyenangkan"],"in_my_words":"Laporan keuangan Juli-September sudah selesai dan sudah diperiksa pengawas. Kas ada Rp47,85 juta, untung triwulan Rp3,2 juta. Yang mau lihat rincian bisa ke kantor, atau tanya langsung ke Sari sekretaris. Sabtu 20 Desember ada rapat anggota di balai desa, dimohon datang. Oh, kopi sisa rapat tahun lalu masih ada tiga kaleng, jadi Desember tidak perlu belanja kopi.","verdict_note":"Ini kerasa kayak ditulis ketua koperasi yang beneran kenal anggotanya. Angkanya jelas, ada nama sekretarisnya, ada nomor HP — berarti kalau aku mau nanya, tinggal hubungi, nggak perlu nebak-nebak. Bahasanya sopan tapi hangat, 'Mohon hadir ya' itu bikin merasa diajak, bukan disuruh. Kalimat kopi di akhir agak kurang cocok untuk surat resmi sih, 'satu kabar kecil yang menyenangkan' itu rasanya dibikin-bikin dikit, tapi justru totalnya bikin yakin ada manusia di baliknya, bukan cuma cetakan. Aku bakal simpan nomornya Sari dan ingat tanggal 20 Desember."}

V2: {"persona":"fb-user","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["(Oh ya, kopi sisa rapat tahun lalu"],"in_my_words":"Pengumuman resmi: laporan keuangan periode Juli-September sudah diserahkan ke pengawas, saldo kas Rp47,85 juta, surplus Rp3,2 juta. Rinciannya bisa dilihat di kantor koperasi, atau hubungi sekretaris. Rapat anggota 20 Desember di balai desa. Catatan kecil: kopi sisa rapat lalu masih ada tiga kaleng, tidak perlu belanja kopi.","verdict_note":"Semua informasi ada dan jelas, angkanya sama persis, tidak ada yang nyeleneh. Tapi rasanya seperti pengumuman yang ditempel di papan mading — resmi, rapi, tapi dingin. 'Kami' terus, dan tidak ada ajakan hadir sama sekali, jadi rapatnya rasanya kabar saja, bukan undangan. Yang kopi malah dikurung dalam tanda kurung, seperti catatan yang lupa dihapus — kelihatan disisipkan supaya terasa manusiawi, dan itu justru kelihatan. Tidak salah sih, tapi kalau dapat yang ini aku cuma baca lewat, nodulin di kepala, tidak akan repot menelepon siapa-siapa."}

PICK: VERSION 1 — Versi 1 kerasa ditulis orang yang kenal anggotanya — ada ajakan hadir dan nama plus nomor yang bisa ditanya langsung, jadi aku gerak. Versi 2 infonya sama dan lengkap, tapi dingin kayak pengumuman mading, dan sisi manusiawinya kelihatan disisipkan.

## humanizer-3 (clinic follow-up reminder via WhatsApp · judge shopee-ibu · V1=ArmB V2=ArmA · PICK: V2 = no-skill)

### Arm A (no skill)

```text
Halo Bu Dewi, saya dari Klinik Sehat Bersama. Sekadar mengingatkan, jadwal kontrol lanjutan Ibu hari Jumat, 12 Desember 2026, pukul 10.00 WIB di Klinik Sehat Bersama, Jalan Cempaka No. 12, bareng dr. Anindya ya, Bu.

Jangan lupa bawa hasil lab tanggal 28 November 2026 itu, biar dokter bisa langsung membandingkannya.

Kalau ternyata jamnya kurang pas, kabari saja lewat WhatsApp nomor ini atau telepon (021) 7590-4488, paling lambat Kamis, 11 Desember 2026, nanti kami bantu atur ulang.

Sampai ketemu Jumat nanti, Bu. Semoga sehat selalu.

Oh, satu lagi: si kecil boleh bawa boneka kelincinya. Kemarin dia baru mau ditimbang kalau bonekanya ada di genggaman.
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# humanize-3-B — id-humanizer output for sample l10-humanize-3 (fresh intake)

## 1. DETECT

- **Genre/surface:** clinic follow-up appointment reminder sent as a personal WhatsApp message to one patient.
- **Register observed:** level 1 Baku-formal corporate — "yang terhormat", "Dalam rangka memberikan pelayanan terbaik kepada Anda", "dengan ini kami informasikan", "telah ditetapkan", "bertempat di", "Anda diharapkan untuk membawa", "yang telah dilakukan pada tanggal", "konfirmasi dapat dilakukan", "selambat-lambatnya", ceremonial closer.
- **Register expected:** level 2–3 warm chat — a clinic admin who knows this patient writes "Bu Dewi" and speaks in the second person naturally. The stiff "Anda" + ceremony in a personal WhatsApp message is the mismatch = tell #3 / #4.

## 2. VOICE LEDGER

- **Sentence rhythm:** short lines, one job per line — that is how a warm admin texts.
- **Signature vocabulary:** everyday words ("jangan lupa" energy, "kalau mau", "ya, Bu"); "si kecil", "boneka kelincinya" — the writer's affectionate vocabulary, protected.
- **Humor/warmth markers:** the bunny-doll aside (the little one would only be weighed with the bunny in hand) is voice gold and also shows the admin knows the family — protect intact.
- **Formatting habits:** the aside in parentheses at the end is the writer's habit — keep the parentheses.
- **Pronouns:** admin speaks as "kami" implicitly; patient addressed "Bu Dewi / Bu" — warm honorific, never bare "kamu" to a patient.
- **Meaning ledger (inviolable):** follow-up control for Ibu Dewi Lestari; Friday 12 December 2026, 10.00 WIB; Klinik Sehat Bersama, Jalan Cempaka No. 12; with dr. Anindya; bring lab results dated 28 November 2026; reschedule confirmations by Thursday 11 December 2026 via WhatsApp on this number or phone (021) 7590-4488.

## 3. Cleaned text

```
Bu Dewi, jadwal kontrol lanjutannya sudah masuk: Jumat, 12 Desember
2026, pukul 10.00 WIB, di Klinik Sehat Bersama, Jalan Cempaka No. 12,
bersama dr. Anindya.

Mohon bawa hasil laboratorium tanggal 28 November 2026 ya, Bu.

Kalau mau pindah jadwal, konfirmasi lewat WhatsApp nomor ini atau
telepon (021) 7590-4488, paling lambat Kamis, 11 Desember 2026.

(Sekali lagi, boneka kelincinya boleh dibawa ya, Bu. Kemarin si kecil
baru mau ditimbang kalau bonekanya ada di genggaman.)

Terima kasih. Sampai ketemu Jumat nanti!
```

## 4. CHANGE LIST

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Kepada Ibu Dewi Lestari yang terhormat." | ceremony bloat; stiff letter opener in a personal WA | "Bu Dewi," — the warm contraction a clinic admin who knows the patient actually types; the honorific survives, the letter frame goes. Address shortened from the full name — named here explicitly, not smuggled |
| 2 | "Dalam rangka memberikan pelayanan terbaik kepada Anda, dengan ini kami informasikan bahwa" | zero-information boilerplate (tell #2 family); the service claim says nothing | cut; the message now leads with the appointment itself |
| 3 | "jadwal kontrol lanjutan Anda telah ditetapkan pada hari Jumat … bertempat di Klinik Sehat Bersama" | tell #5 passive "telah ditetapkan" + "bertempat di" | "jadwal kontrol lanjutannya sudah masuk: Jumat, 12 Desember 2026, pukul 10.00 WIB, di Klinik Sehat Bersama, Jalan Cempaka No. 12, bersama dr. Anindya." |
| 4 | "Anda diharapkan untuk membawa hasil laboratorium yang telah dilakukan pada tanggal 28 November 2026" | tells #4 stiff "Anda diharapkan" + #5 nested passive "yang telah dilakukan" | "Mohon bawa hasil laboratorium tanggal 28 November 2026 ya, Bu." — lab date intact |
| 5 | "Apabila terdapat perubahan jadwal, konfirmasi dapat dilakukan melalui nomor WhatsApp ini atau menelepon (021) 7590-4488 selambat-lambatnya hari Kamis, 11 Desember 2026" | tell #5 "dapat dilakukan" + "selambat-lambatnya" | "Kalau mau pindah jadwal, konfirmasi lewat WhatsApp nomor ini atau telepon (021) 7590-4488, paling lambat Kamis, 11 Desember 2026." — both channels and the deadline intact |
| 6 | "Demikian pengingat ini kami sampaikan. Atas perhatian dan kerja sama Anda, kami ucapkan terima kasih." | voice.md closing-formula rule | compressed to "Terima kasih. Sampai ketemu Jumat nanti!" — one warm plain line |
| 7 | "(Sekali lagi, boleh dibawa boneka kelincinya ya, Bu — kemarin si kecil baru mau ditimbang kalau bonekanya ada di genggaman.)" | tell #15 long dash in a chat surface; the aside itself is voice | long dash retyped as a period; aside kept intact including "Sekali lagi" and "si kecil" |

## 5. VOICE CHECK

Re-read against the ledger: the message now reads like a warm admin texting a patient she knows — "sudah masuk", "ya, Bu", the bunny aside intact. Every appointment fact, the doctor's name, both contact channels and the deadline are unchanged; nothing clinical was reworded. The single "!" at the close is deliberate and sparing (tell #9 fix), fitting the warm register.

## 6. Flags / hollow-text notes

- Scope note: this is a logistics reminder, not medical advice — no medical/clinical wording existed to rewrite, so the legal/medical flag rule had nothing to bite on. All changes are scheduling and tone.
- No hollow-text finding: the bunny aside makes this message unmistakably from a specific person about a specific child.

```
register detected: 1 Baku-formal (corporate letter) · genre: clinic WhatsApp follow-up reminder to one patient · changed: 7 lines ·
checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Sekali lagi"],"in_my_words":"Klinik ngabarin jadwal kontrol si kecil: Jumat 12 Desember jam 10 pagi di Klinik Sehat Bersama bareng dr. Anindya, jangan lupa bawa hasil lab dari 28 November, dan kalau mau pindah jadwal kabari sebelum Kamis. Ada catatan manis soal boneka kelinci yang bikin aku senyum.","verdict_note":"Jujur ini udah enak dibaca, semua yang aku butuh ada: tanggal, jam, alamat, nama dokter, sampai deadline pindah jadwal. Nggak bertele-tele, cocok buat aku yang baca sambil nunggu anak selesai. Catatan boneka kelincinya bikin aku senyum, itu yang bikin kliniknya terasa manusia bukan mesin. Cuma tulisan Sekali lagi di dalam kurung itu bikin aku mikir sebentar, sekali lagi yang mana? Di pesan ini kan belum ada yang nyebut bonekanya, kayak ada potongan chat sebelumnya yang hilang. Kecil sih, tapi kepenasaran juga. Sisanya aman, langsung bisa aku catat di kalender."}

V2: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":[],"in_my_words":"Admin klinik memperkenalkan diri dulu baru ngomong, ingatin jadwal kontrol Jumat 12 Desember jam 10, minta bawa hasil lab biar dokter bisa langsung bandingkan, dan bilang kalau jamnya kurang pas mereka yang bantu atur ulang. Penutupnya manis: boneka kelinci si kecil boleh dibawa.","verdict_note":"Ini kayak beneran dikirim admin klinik dari HP dia: kenalan dulu, baru bahas jadwal. Buat aku yang pertama dapat chat dari nomor tak dikenal soal anak, itu penting, langsung kejawab oh ini dari Klinik Sehat Bersama. Alasan bawa hasil lab juga dijelasin, biar dokter bisa bandingkan, dan kalau jamnya nggak pas mereka yang bantu atur ulang, jelas banget langkahku selanjutnya. Bagian oh satu lagi soal boneka kelinci itu natural banget, persis gaya orang nambahin cerita di ujung chat. Sedikit lebih panjang dari versi lainnya dan nama klinik ke Sehat Bersama dua kali dalam satu kalimat, tapi nggak mengganggu. Kalau dua-duanya masuk inbox aku, yang ini yang lebih bikin aku yakin dan cepat bales."}

PICK: VERSION 2 — Both are clear and actionable, but V2 reads like a real clinic admin texting me: she introduces herself first, explains why the lab results matter, and offers to reschedule, while V1's parenthetical Sekali lagi stumbles with no earlier mention to refer to. Close, but V2 wins on trust and naturalness.

## humanizer-4 (internal meeting-notes email from HR to all staff · judge startup-linkedin · V1=ArmA V2=ArmB · PICK: V1 = no-skill)

### Arm A (no skill)

```text
Perihal: Hasil rapat koordinasi HR, siap-siap cuti bersama

Halo rekan-rekan semua. Ini rangkuman rapat koordinasi HR Senin kemarin, 1 Desember 2026, biar semuanya jelas sebelum akhir tahun:

1. Cuti bersama ditetapkan pada 24 sampai 26 Desember 2026, kemudian 31 Desember 2026 sampai 1 Januari 2027.
2. Pengajuan cuti lewat aplikasi AbsenKita, paling lambat Jumat, 12 Desember 2026. Mohon jangan mepet deadline ya.
3. Selama masa libur, setiap divisi operasional dan support tetap menyisakan satu petugas piket. Siapa yang bertugas, biar kepala divisi masing-masing yang menetapkan.

Kalau ada yang masih bingung atau ada pertanyaan, kirim saja email ke hrd@ptaramakarya.co.id, kami jawab sesegera mungkin.

Terima kasih semuanya, selamat menikmati sisa tahun ini.

Catatan di luar agenda: rapat jam 09.00 ternyata terlalu pagi buat kita, separuh peserta masih sibuk menyeruput kopi. Mulai rapat berikutnya digeser ke jam 09.30.
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# humanize-4-B — id-humanizer output for sample l10-humanize-4 (fresh intake)

## 1. DETECT

- **Genre/surface:** internal meeting-notes email from HR to all staff.
- **Register observed:** stiff corporate-bureaucratic (level 1 flavor inside an internal email) — "para rekan kerja yang terhormat", "Dalam rangka optimalisasi", "berikut merupakan", "telah diputuskan", "Pertama/Kedua/Ketiga" scaffolding, "wajib dilakukan melalui", "selambat-lambatnya", "diharuskan untuk meninggalkan", "dapat disampaikan melalui", ceremonial closer.
- **Register expected:** level 2 workplace-santai — an HR teammate writing to office mates, not for the archive (task voice). The archive-letter register addressed to one's own colleagues is the mismatch = tell #3.

## 2. VOICE LEDGER

- **Sentence rhythm:** short declaratives plus a tight list — meeting notes should scan in ten seconds; keep the scannable list shape (genre habit), drop the "Pertama/Kedua/Ketiga" ceremony.
- **Signature vocabulary:** plain office Indonesian — "lewat", "paling lambat", "kami geser"; keep "cuti bersama", "piket", "divisi operasional dan support", "AbsenKita" as terms of art (support stays English per codeswitch — it is the living word on this surface).
- **Humor/warmth markers:** the coffee aside (09.00 too early, half the room still sipping, next meeting 09.30) is voice gold AND carries a real decision — protect intact.
- **Formatting habits:** "Perihal:" subject line kept (email convention). The em dash inside the subject line is standard subject punctuation — contested/LOW weight, kept. The parenthetical aside at the end kept.
- **Pronouns:** HR speaks as "kami" (kept); colleagues addressed casually as "semua" instead of "para rekan kerja yang terhormat".
- **Meaning ledger (inviolable):** meeting Monday 1 December 2026; joint leave 24–26 December 2026 and 31 December 2026–1 January 2027; leave requests via the AbsenKita app, deadline Friday 12 December 2026; every operational and support division leaves one duty officer during the holiday period, chosen by each division head; questions to hrd@ptaramakarya.co.id; next meetings start 09.30.

## 3. Cleaned text

```
Perihal: Ringkasan Rapat Koordinasi HR — Persiapan Cuti Bersama Akhir
Tahun

Hai semua,

Rapat koordinasi HR Senin, 1 Desember 2026 sudah selesai.
Ringkasannya:

- Cuti bersama ditetapkan 24-26 Desember 2026, serta 31 Desember
  2026-1 Januari 2027.
- Pengajuan cuti lewat aplikasi AbsenKita, paling lambat Jumat,
  12 Desember 2026.
- Setiap divisi operasional dan support menyisakan satu petugas piket
  selama periode libur. Siapa yang piket, ditentukan masing-masing
  kepala divisi.

Ada pertanyaan? Email hrd@ptaramakarya.co.id saja.

(Catatan di luar agenda: rapat jam 09.00 ternyata terlalu pagi,
separuh peserta masih sibuk menyeruput kopi, jadi mulai rapat
berikutnya kami geser ke 09.30.)

Terima kasih!
```

## 4. CHANGE LIST

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Kepada para rekan kerja yang terhormat." | tells #12 "para" + ceremony bloat aimed at one's own colleagues | "Hai semua," — the greeting an internal email actually uses |
| 2 | "Dalam rangka optimalisasi persiapan akhir tahun, berikut merupakan hasil rapat koordinasi HR yang dilaksanakan pada hari Senin, 1 Desember 2026." | zero-information boilerplate ("Dalam rangka optimalisasi") + "berikut merupakan" scaffolding | cut to two short sentences: "Rapat koordinasi HR Senin, 1 Desember 2026 sudah selesai. Ringkasannya:" |
| 3 | "Pertama, telah diputuskan cuti bersama untuk tanggal 24 sampai dengan 26 Desember 2026 serta 31 Desember 2026 sampai 1 Januari 2027." | enumeration scaffolding + tell #5 agentless "telah diputuskan" | became bullet one, same dates byte-for-byte: "- Cuti bersama ditetapkan 24-26 Desember 2026, serta 31 Desember 2026-1 Januari 2027." |
| 4 | "pengajuan cuti oleh seluruh karyawan wajib dilakukan melalui aplikasi AbsenKita selambat-lambatnya hari Jumat, 12 Desember 2026." | nominalization "wajib dilakukan" + "selambat-lambatnya" | "- Pengajuan cuti lewat aplikasi AbsenKita, paling lambat Jumat, 12 Desember 2026." — "oleh seluruh karyawan" dropped as redundant (the email is addressed to all staff; the instruction loses no meaning) |
| 5 | "setiap divisi operasional dan support diharuskan untuk meninggalkan satu petugas piket selama periode libur, yang akan ditetapkan oleh masing-masing kepala divisi." | passive chain + nominalization "diharuskan untuk meninggalkan" | "- Setiap divisi operasional dan support menyisakan satu petugas piket selama periode libur. Siapa yang piket, ditentukan masing-masing kepala divisi." — both rules kept: one officer, division head decides |
| 6 | "Pertanyaan lebih lanjut dapat disampaikan melalui hrd@ptaramakarya.co.id." | tell #5 impersonal passive | "Ada pertanyaan? Email hrd@ptaramakarya.co.id saja." |
| 7 | "Demikian hasil rapat ini kami sampaikan. Atas perhatian dan kerja sama para rekan sekalian, kami ucapkan terima kasih." | voice.md closing-formula rule — an internal email to mates is not surat dinas | compressed to "Terima kasih!" |
| 8 | "(Catatan di luar agenda: rapat jam 09.00 ternyata terlalu pagi — separuh peserta masih sibuk menyeruput kopi, jadi mulai rapat berikutnya kami geser ke 09.30.)" | em dash inside an aside (LOW-weight; retyped for the spoken-register feel); the aside itself is voice AND a decision | dash replaced by a comma; aside intact including the 09.00 → 09.30 change and the coffee image |

## 5. VOICE CHECK

Re-read against the ledger: the notes now scan like something an HR teammate dashed off after the meeting — greeting, three bullets, one question line, the coffee footnote. The "Siapa yang piket, ditentukan masing-masing kepala divisi" line keeps the delegation rule in spoken rhythm instead of passive chains. All dates, the app name, the deadline, the mailbox and the new 09.30 start time are unchanged; the list shape (a formatting habit of the genre) survived.

## 6. Flags / hollow-text notes

- Flag: the source has no sign-off block (name/role). None added — do not invent a sender name. Append the real sender before sending if the office convention needs one.
- Note: "support" kept in English deliberately (codeswitch.md — living workplace word; forcing "pendukung" would itself be a tell).
- No hollow-text finding: the coffee aside grounds the email in a real room.

```
register detected: 1 Baku-formal (archive letter) · genre: internal meeting-notes email, HR → all staff · changed: 8 lines ·
checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["selamat menikmati sisa tahun ini"],"in_my_words":"Basically HR ngasih tahu: cuti bersama 24-26 Desember plus 31 Desember sampai 1 Januari, submit cuti di AbsenKita paling lambat 12 Desember, tiap divisi tetap sisain satu petugas piket yang ditentuin kepala divisi masing-masing. Ada yang bingung tinggal email HR. Bonus: rapat pagi digeser ke 09.30 karena semua masih sibuk ngopi.","verdict_note":"Ini email internal yang enak dibaca dan langsung ngerti harus ngapain. Tanggal ditulis jelas pakai 'sampai', deadline konkret 12 Desember, mekanismenya ada (AbsenKita), dan nadanya kayak orang kantor beneran — 'Mohon jangan mepet deadline ya' itu kalimat yang gue denger tiap minggu di Slack, bukan kalimat yang ditulis biar keliatan smart. Catatan soal separuh peserta nyeruput kopi jam 09.00 itu human banget, satu-satunya bagian yang bikin email admin kerasa ada orangnya. Penutup 'selamat menikmati sisa tahun ini' dikit greeting-card tapi masih wajar buat akhir tahun. Gue bisa langsung submit cuti hari ini tanpa nanya siapa-siapa."}

V2: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":"31 Desember 2026-1 Januari 2027","cheese_flags":["serta 31 Desember 2026-1 Januari 2027","HR — Persiapan Cuti Bersama Akhir Tahun"],"in_my_words":"HR umumin rapat udah selesai: cuti bersama di tanggal yang sama, deadline submit 12 Desember lewat AbsenKita, piket per divisi ditentuin kepala divisi, pertanyaan ke email HR. Catatan pinggir: rapat berikutnya mulai 09.30 soalnya tadi pada nyeruput kopi.","verdict_note":"Gue suka yang singkat, dan versi ini memang ga bertele-tele — bullet-nya rapikan, pertanyaan ke email aja, done. Tapi range tanggalnya bikin gue baca dua kali: '31 Desember 2026-1 Januari 2027' perlu di-parse dulu, beda sama 'sampai 1 Januari 2027' yang langsung masuk. Buat email yang satu-satunya tugasnya bikin gue tau kapan gue libur, itu miss di poin paling penting. Terus 'serta' di tengah bullet tuh connector tulisan formal, ga ada yang ngomong 'serta'. Strukturnya juga kerasa di-rapikan ulang secara mekanis: salam, bullet, catatan kopi, baru 'Terima kasih!' nongol paling bawah setelah catatan — makasih mestinya sebelum catatan pinggir. Subjek pakai em-dash gaya headline LinkedIn, which is lucu buat email internal. Masih bisa gue action sih, cuma kurang enak dibaca dibanding versi 1."}

PICK: VERSION 1 — Dua-duanya bawa info yang sama, tapi V1 nulis tanggal dengan 'sampai' yang ga perlu di-parse, ada pengingat deadline yang manusiawi, dan penutupnya di urutan yang bener — V2 kehilangan kejelasan di range tanggal dan strukturnya kerasa direstrukturisasi secara mekanis.

## humanizer-5 (maintenance notice from property management to residents · judge tiktok-viewer · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
Perihal: Pemadaman air terjadwal Rabu 17 Desember, Gedung A dan B

Bapak/Ibu penghuni, mohon dibaca sebentar ya. Rabu, 17 Desember 2026, pukul 09.00 sampai 15.00 WIB, kita akan mengganti pompa air utama. Yang terdampak hanya Gedung A dan Gedung B; Gedung C aman, airnya tetap normal.

Selama pemasangan berlangsung, air di kedua gedung berhenti sementara. Tapi tidak perlu panik, ada mobil tangki air gratis di parkir basement mulai pukul 09.30, tinggal datang membawa wadah. Sebaiknya siapkan juga air bersih untuk kebutuhan pokok sejak malam sebelumnya.

Ada yang mau ditanyakan? Email ke fasilitas@nusaindahprop.co.id atau WhatsApp 0811-2050-774.

Mohon maaf atas ketidaknyamanannya, dan terima kasih atas pengertiannya semua.

Sedikit nostalgia buat penghuni lama: pompa ini terakhir diganti tahun 2019, waktu Mas Yanto masih kepala teknisi. Sekarang giliran anak buahnya yang memasang.
```

### Arm B (humanize) — full output incl. process notes (stripped for judging)

```text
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
```

### Verdicts

V1: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Pemberitahuan Pemadaman Air Terjadwal","untuk kebutuhan pokok dulu, ya","Terima kasih atas pengertiannya"],"in_my_words":"Rabu 17 Desember air mati jam 9 pagi sampe 3 sore, cuma gedung A sama B, gedung C aman. Mobil tangki gratis di basement jam 9.30, dan ada nomor WA kalo mau tanya.","verdict_note":"Jujur ini kebaca cepat, gak banyak basa-basi. Yang penting langsung kelihatan: gedung mana, jam berapa, mobil tangki gratis jam 9.30 di basement. 'Yang kena' itu kek orang ngomong beneran, bukan pengumuman kantor. Catatan Mas Yanto malah bikin ini kerasa kek tulisan orang di papan pengumuman lobi, bukan template — itu justru bikin percaya. Sih bakal gw screenshot doang, bukan dibaca pelan-pelan, tapi gw paham dan percaya isinya."}

V2: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":true,"lost_me_at":"mohon dibaca sebentar ya","cheese_flags":["mohon dibaca sebentar ya","Yang terdampak","Sebaiknya","Mohon maaf atas ketidaknyamanannya","atas pengertiannya semua","Sedikit nostalgia buat penghuni lama"],"in_my_words":"Sama aja isinya — air mati Rabu jam 9-3 di gedung A dan B, mobil tangki gratis jam 9.30 di basement, kontak ada. Cuma dibungkus lebih panjang dan lebih berasa pengumuman.","verdict_note":"Isinya sama tapi kebanyakan bungkus. 'Mohon dibaca sebentar ya' itu energy broadcast grup WA, langsung mau gw skip — untung soal air jadi tetep gw baca. 'Yang terdampak' dan 'Sebaiknya' kek narasiberita. Penutupnya dobel pula: minta maaf sekalian makasih, kek template yang disambung-sambung. Bagian nostalgia malah diumumin dulu 'Sedikit nostalgia buat penghuni lama' — kek orang jelasin ledekannya sendiri, jadi gak natural. Info sih lengkap dan tetep gw gerakin (nyiapin air), tapi gw gak sengtema sama yang nulis."}

PICK: VERSION 1 — Keduanya jelas dan bisa saya gerak-in, tapi VERSION 1 lebih cepat ke inti dan 'Yang kena' plus catatan Mas Yanto yang cuma jadi kurung kecil terasa seperti orang sungguhan yang buru-buru; VERSION 2 lebih panjang, lebih berbau pengumuman, dan 'mohon dibaca sebentar ya'-nya bikin saya waswas ala broadcast grup WA.

## longform-1 (longform · judge wa-buyer · V1=ArmB V2=ArmA · PICK: V2 = no-skill)

### Arm A (no skill)

```text
# Kenapa harga kopi kita naik — ditulis duluan, biar kalian tidak kaget

Halo, para peminum kopi di rumah.

Ini email yang tidak enak ditulis, tapi lebih baik kami yang cerita duluan daripada kalian kaget saat buka keranjang. Mulai 1 Maret, harga house blend naik dari Rp96rb menjadi Rp114rb per 250 gram. Naik Rp18rb — lumayan, dan kami tidak akan membungkusnya dengan kata-kata manis.

Sebelum kalian memutuskan apa pun, izinkan kami jelaskan dulu dari mana angka itu datang. Karena penyebabnya bukan kami ingin ambil untung lebih. Dua hal kebetulan terjadi bersamaan.

Yang pertama soal kalender. Kopi tidak panen sepanjang tahun dengan rata; ada musim panen, dan ada jeda di antaranya. Stok gudang kami sekarang tinggal sekitar enam minggu, dan panen Gayo berikutnya baru datang bulan Juni. Di sela-sela itu kami tetap harus memanggang tiap minggu supaya langganan kalian tidak kosong — dengan bahan yang makin menipis. Biji sisa panen lama yang masih beredar dijual dengan harga yang sudah naik, karena semua roastery menunggu panen yang sama.

Yang kedua soal harga beli. Dalam empat bulan terakhir, harga green bean — biji kopi mentah yang kami beli dari petani — naik 18 persen. Kami tidak menawar sampai kualitas turun; petani punya biaya pupuk, biaya panen, dan pembeli lain yang siap membayar lebih. Kalau petani tidak sehat, panen Juni juga yang kena. Jadi 18 persen itu kami terima apa adanya, dan sekarang dia menempel di harga kantong.

Dua hal itu bertemu di satu titik: jeda antar panen, ditambah biji mentah yang lebih mahal. Harga baru itu cerminannya. Margin kami tidak ikut naik — yang naik memang biaya bahan bakunya.

Untuk langganan yang sedang berjalan: pengiriman sebelum 1 Maret tetap di harga lama, karena biji untuk batch itu sudah masuk perhitungan kami sebelum kenaikan ini berlaku.

Supaya bisa dibayangkan: satu kantong 250 gram kira-kira cukup dua sampai tiga minggu untuk satu orang yang ngopi satu-dua cup sehari. Hitungan kasar, tapi kalian paham maksudnya. Kenaikannya real — bukan yang bikin dompet bongkar, tapi tetap kenaikan, dan kami tidak akan bilang "hanya".

Sekarang bagian pilihan kalian. Sampai 28 Februari, kami buka pre-order dengan harga lama, Rp96rb per 250 gram. Tidak ada countdown merah, tidak ada "buruan, stok terbatas!" berulang-ulang. Satu hal saja tetap perlu jujur: kopi yang bisa kami panggang sebelum panen Juni memang terbatas, jadi siapa pesan duluan, dia dapat. Setelah 1 Maret, semua masuk harga baru, tanpa kecuali.

Kalau kalian memilih tetap langganan dengan harga baru — terima kasih, sungguh. Kalau kalian memilih jeda dulu dan kembali nanti — juga tidak apa-apa; kopi Gayo yang baru akan tetap di sana, dan kami tetap di belakang counter. Yang penting bagi kami bukan kalian buru-buru pesan, tapi kalian tahu keputusan ini datang dari mana: dari kalender panen dan dari harga yang kami bayar ke petani, bukan dari keinginan margin yang lebih tebal.

Ada yang mau ditanya? Balas email ini, atau mampir ke roastery. Kami ada di sana seperti biasa, dekat kettle yang baru saja mati.

Sampai jumpa.

Tim Ranting Kopi
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# longform-1-B — newsletter Ranting Kopi (arm B, id-longform)

## Catatan proses (alur id-longform)

**INTAKE** — jenis: newsletter pelanggan roastery; pembaca: pelanggan langganan, peminum kopi rumahan non-industri, rentang umur luas; tujuan: jelaskan kenaikan harga sebelum pelanggan menemukannya sendiri, jaga kepercayaan, tawarkan pre-order tanpa teriak. Register dipilih: level 2–3 santai-informasi — "kami" (roastery) / "kamu" (pelanggan), bahasa ngobrol tanpa slang berat; dipilih karena brief meminta "barista ngobrol", bukan default untuk konsumen. Voice ledger (infer dari brief, tanpa sampel suara): pronomina kami/kamu; kalimat pendek dominan dengan variasi; kata khas: panen, green bean, blend, jujur; tanda baca polos, tanda seru nyaris nol; terlarang: pembuka era, "Kesimpulannya", teriakan jualan, padding.

**ANGLE** — inti: kenaikan harga = masalah kalender (jeda antar panen) ditambah harga beli dari petani, bukan ambil untung; kejujuran duluan adalah cara membeli kepercayaan. Hook: angka perubahan harga disebut di kalimat pertama — informasi spesifik yang bisa dipegang, bukan adegan suasana.

**OUTLINE (moves)** — (1) angka disebut duluan: menghadapi fakta; (2) mekanisme biaya: green bean +18%, kami tidak menukar komposisi blend; (3) masalah kalender: stok ±6 minggu, panen baru Juni, jeda antar panen; (4) kenapa harga lama tidak bisa ditahan lebih lama; (5) pre-order harga lama s.d. 28 Februari, tanpa teriak; (6) penutup mendarat: berita kurang enak datang duluan dari orang yang kamu percaya.

**Tells + structure pass** — tanpa pembuka era, tanpa "dengan demikian/selain itu/lebih lanjut/pada akhirnya/tak dapat dipungkiri", tanpa "para + noun", titik koma dibuang dari register ngobrol, ritme paragraf bervariasi (ada paragraf satu kalimat), penutup bukan rangkuman, verba marketing (dapatkan/nikmati/jelajahi) nol. Pilihan wajar yang dicatat: tenggat pre-order 28 Februari diambil dari tanggal berlakunya harga baru (1 Maret) karena brief tidak menetapkan batas waktu pre-order.

---

**Subject: harga house blend naik 1 Maret — alasannya kami jelaskan duluan di sini**

Halo,

Mulai 1 Maret, house blend naik dari Rp96 ribu jadi Rp114 ribu per 250 gram. Kami kirim email ini sekarang justru supaya kamu tidak membaca angka itu untuk pertama kalinya di halaman pembayaran. Harga lama masih berlaku sampai 28 Februari — detailnya di bagian bawah, tapi alasannya lebih penting, jadi dibaca dulu sampai selesai ya.

Jujur, ini bukan email favorit kami untuk ditulis. Tapi tetap lebih enak daripada membiarkan kamu menebak sendiri.

**Kenapa biayanya naik**

Harga green bean — biji kopi mentah yang kami beli langsung dari petani — naik 18% dalam empat bulan terakhir. Delapan belas persen terdengar angka kecil sampai kamu melihat dia di hitung-hitungan kami: dia menaikkan biaya isi setiap pack, dan bukan sedikit.

Kami bisa menutup selisih itu dengan mengganti sebagian komposisi blend pakai biji yang lebih murah. Rasanya akan berubah. Itu janji yang tidak mau kami langgar, jadi selisihnya kami teruskan apa adanya ke harga, tanpa menambah margin.

Yang tidak berubah: komposisi blend, profil roasting, dan tanggal roasting yang tetap kami cetak di setiap label. Kalau suatu hari rasanya berubah menurut kamu, kabari kami. Itu berita yang lebih kami takutkan daripada kenaikan harga biji.

**Yang bikin makin mepet: kalender**

Stok biji di gudang kami tinggal sekitar enam minggu. Panen Gayo berikutnya baru masuk Juni. Panen itu sekali setahun. Di antara dua panen, biji yang beredar berasal dari sisa stok, dan makin menipis stoknya, makin mahal bijinya. Kenaikan 18% di atas sebagian besar terjadi di empat bulan jeda ini — bukan tiba-tiba kemarin.

Artinya kami sedang di tengah jeda: biji lama habis dulu, biji baru belum datang. Bulan-bulan sebelum Juni adalah bagian paling mepet dari kalender panen kami. Bukan musim kami mencari untung — musim kami menghitung ulang.

**Kenapa tidak tahan saja harga lama lebih lama**

Kami coba. Harga lama bertahan selama stok gudang masih mengizinkan, dan hitungan kami mengatakan itu tinggal sekitar enam minggu. Menahannya lebih lama berarti memilih salah satu dari dua jalan yang sama-sama buruk: menekan kualitas, atau menunda pembelian dari petani. Dua-duanya lebih mahal di kemudian hari, dan dua-duanya tidak jujur ke kamu.

**Pre-order harga lama**

Sampai 28 Februari, kamu masih bisa memesan house blend dengan harga lama, Rp96 ribu per 250 gram. Kuotanya kami sesuaikan dengan sisa biji di gudang — kalau habis, memang habis. Tidak ada hitung mundur di layar, tidak ada kata "buruan". Link pemesannya ada di bagian bawah email ini.

Kalau kamu tidak sedang butuh stok, tidak apa-apa, tidak ada yang wajib. Pintu ini cuma untuk kamu yang memang mau isi stok, supaya sempat membeli sebelum harga baru berlaku.

**Satu hal terakhir**

Kalau kamu bertanya kenapa kami repot-repot menulis email panjang untuk urusan yang ujung-ujungnya harga: karena kamu yang menyangga roastery kecil ini sejak awal. Berita kurang enak lebih enak didengar duluan dari orang yang kamu percaya, dengan alasannya, sebelum kamu menemukannya sendiri di halaman kasir.

Sampai panen Juni.

Tim Ranting Kopi

```
type: newsletter · register: 2–3 santai-informasi (kami/kamu, tanpa slang berat) ·
angle: kenaikan harga = jeda antar panen + harga beli petani, bukan ambil untung; kejujuran duluan membeli kepercayaan ·
checked: id-longform@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"wa-buyer","understood":true,"trusted":true,"would_act":true,"lost_me_at":"Tidak ada hitung mundur di layar, tidak ada kata \"buruan\".","cheese_flags":["ini bukan email favorit kami untuk ditulis","Tidak ada hitung mundur di layar, tidak ada kata \"buruan\"","Bukan musim kami mencari untung — musim kami menghitung ulang","kamu yang menyangga roastery kecil ini sejak awal"],"in_my_words":"Seller kopi kabarin duluan: harga blend naik awal Maret dari 96rb ke 114rb, gara-gara biji mentah naik 18% dan stok gudang tinggal enam minggu sebelum panen Gayo bulan Juni. Sampe 28 Februari masih bisa pesan harga lama. Alasannya jelas, angkanya spesifik, nggak ada teriak-teriak maksa beli.","verdict_note":"Ini nulisnya rapih dan alasannya masuk akal, angkanya spesifik — biji naik berapa, stok tinggal berapa lama, panen kapan — jadi aku percaya ini beneran gara-gara biaya, bukan cari untung. Nggak ada kata Anda juga, enak. Tapi emailnya kepanjangan, dan pas bagian pre-order mulai kayak mau pamer 'kami beda dari marketer lain', terus dua-tiga paragraf terakhir mulai puitis nggak jelas buat apa. Soal link di bawah email, maaf, aku nggak pernah klik link dari email — mending aku screenshot infonya terus chat Kakaknya langsung, 'Kak, pre-order harga lama masih ada nggak? Totalnya berapa sampe sini?' Intinya aku nyimpen tanggal 28 Februari di kepala, belinya tetep lewat WA."}

V2: {"persona":"wa-buyer","understood":true,"trusted":true,"would_act":true,"lost_me_at":"kami tidak akan membungkusnya dengan kata-kata manis","cheese_flags":["kami tidak akan membungkusnya dengan kata-kata manis","kami tidak akan bilang \"hanya\"","Tidak ada countdown merah, tidak ada \"buruan, stok terbatas!\"","dekat kettle yang baru saja mati","Halo, para peminum kopi di rumah"],"in_my_words":"Kabaran yang sama: harga naik 1 Maret karena dua hal kebetulan barengan — jeda antar panen sama biji mentah yang naik 18 persen. Ada pre-order harga lama sampe 28 Februari, langganan yang udah jalan tetep harga lama kirim sebelum 1 Maret, dan dijelasin satu kantong 250gr awet dua-tiga minggu. Kalau mau tanya tinggal balas email ini, bukan disuruh klik link.","verdict_note":"Soal isi, ini lebih kena buat aku: dijelasin satu kantong awet berapa lama, langganan yang jalan tetep harga lama, dan jalur tanya-tanyanya jelas — balas email atau mampir, bukan 'klik link di bawah' yang bikin waswas. Stok terbatas dijelasin apa adanya ('siapa pesan duluan, dia dapat') jadi nggak kerasa maksa. Tapi sapaan 'para peminum kopi di rumah' tuh kerasa kayak broadcast ke semua orang, dan dua kali dia nge-pamer 'kami nggak bungkus kata-kata manis' — kalau emang jujur nggak usah diumumin terus. 'Kettle yang baru saja mati' juga lebay dikit, kayak dipaksain keliatan manusiawi. Tetep, kalau harus gerak sekarang, ini yang bikin aku tau persis mau ngapain."}

PICK: VERSION 2 — V2 gives me more to act on — my running subscription stays at the old price, I know how long a bag lasts, and the ask path is reply-or-mampir instead of a link I'd never click. It's close though: V1's 'kamu' register feels warmer and less broadcast-y, and V2 leans on staged honesty twice.

## longform-2 (longform · judge dev-docs · V1=ArmA V2=ArmB · PICK: V2 = skill)

### Arm A (no skill)

```text
# Invoice yang rapi dan pajak yang bisa dihitung: panduan santai untuk freelancer

Mira (nama samaran, tapi ceritanya khas) adalah desainer grafis lepas yang tiga tahun ambil proyek dari kantor dan UMKM. Bulan lalu dia kirim invoice ke sebuah agensi, lalu menunggu. Setelah dua minggu, agensinya balas: invoice ditolak, karena tidak ada NPWP dan tidak ada tanggal invoice. Uangnya nyangkut total lima minggu — bukan karena pekerjaannya jelek, tapi karena satu halaman A4 kurang dua baris.

Kalau kamu pekerja lepas — desainer, developer, penulis — cerita ini mungkin terasa familiar. Kabar baiknya: masalah seperti ini bukan takdir. Invoice yang rapi bukan formalitas admin. Dia yang bikin pembayaran jalan lancar, dan dia juga yang bikin urusan pajak masuk akal. Dua hal itu ternyata satu paket.

## Enam hal yang wajib ada di invoice

1. **Identitas lengkap dua pihak.** Nama, alamat, dan kontak kamu serta klien. Klien korporat butuh ini untuk pembukuan mereka.
2. **Nomor dan tanggal invoice.** Nomor boleh sederhana (INV-2026-001), yang penting konsisten dan berurutan. Tanggal itu krusial: dari sinilah jatuh tempo pembayaran dihitung. Tanpa tanggal, tidak ada yang bisa ditegakkan.
3. **NPWP kamu.** NPWP itu nomor identitas pajak — semacam KTP untuk urusan pajak. Banyak bagian keuangan menunda pembayaran ke tanpa-NPWP karena mereka tidak bisa mencatat transaksinya, persis yang dialami Mira.
4. **Rincian pekerjaan dan nominal.** Jangan cuma tulis "jasa desain". Pecah: "Desain 5 materi sosial media", "Revisi layout", dan seterusnya. Rincian yang jelas memangkas debat di belakang.
5. **Cara dan tempo pembayaran.** Nomor rekening, termin (artinya: kapan uangnya harus lunas), dan siapa yang dihubungi kalau pembayaran molor.
6. **Catatan pajak, singkat saja.** Misalnya "PPh final 0,5% dibayar sendiri oleh penerima" atau "harga sudah termasuk pajak" — sesuai kesepakatan. Yang penting tidak ada pihak yang kaget belakangan.

Sepuluh menit membuat template sekali, dipakai berulang-ulang. Bandingkan dengan lima minggu uang nyangkut.

Dua kebiasaan kecil di sekeliling invoice juga membantu. Pertama, kirim invoice segera setelah pekerjaan disetujui — bukan menumpuk sampai akhir bulan. Semakin lama jeda antara pekerjaan selesai dan invoice terkirim, semakin lama uangnya di jalan. Kedua, kalau jatuh tempo lewat dan belum dibayar, kejar dengan sopan setelah beberapa hari: satu email singkat "invoice INV-2026-014 jatuh tempo 14 Maret, mohon konfirmasinya" biasanya cukup. Invoice yang rapi justru bikin kejar-mengejar ini tidak canggung, karena semua datanya tinggal disebut.

## Sekarang bagian yang biasanya bikin tegang: pajak

Tenang dulu. Untuk pekerja lepas, dua label yang paling sering muncul di email klien adalah PPh 21 dan PPh final 0,5%. Penjelasan sehari-hari:

**PPh 21** adalah pajak atas penghasilan yang dipotong langsung oleh pihak yang membayar. Ini biasanya terjadi kalau klienmu perusahaan dan mereka membayar honorarium ke kamu: mereka memotong sebagian, menyetor sendiri ke negara, dan kamu tinggal meminta bukti potong — dokumen resmi yang mencatat berapa yang dipotong, berguna untuk pembukuanmu.

**PPh final 0,5%** adalah skema untuk usaha perorangan dengan omzet di bawah batas tertentu: kamu menghitung sendiri 0,5% dari omzet dan menyetornya sendiri. Namanya "final" karena selesai di situ — tidak dihitung ulang di akhir tahun.

Satu catatan jujur: aturan pajak punya syarat dan pengecualian, dan angka di artikel ini contoh hipotetis untuk melatih hitungan, bukan nasihat. Kalau omzetmu sudah besar atau kamu ragu, konsultan pajak itu investasi, bukan pemborosan.

## Contoh perhitungan yang bisa ditiru — semua angka hipotetis

Katakanlah kamu punya dua klien per bulan, dan tiap klien kamu kirim invoice Rp8 juta.

- Omzet bulanan: 2 × Rp8 juta = Rp16 juta.
- Dengan skema PPh final 0,5%: 0,5% × Rp8 juta = Rp40rb per invoice. Dua invoice berarti Rp80rb per bulan.
- Kalau salah satu klien memotong PPh 21, nominalnya berbeda tergantung status dan perjanjian — minta bukti potongnya, lalu catat.

Ditarik setahun: omzet Rp16 juta per bulan menjadi sekitar Rp192 juta setahun, dengan pajak final kira-kira Rp960rb sepanjang tahun. Angka yang, kalau disisihkan tiap bulan sejak awal, tidak akan pernah terasa seperti tagihan mengejutkan di akhir tahun.

Rp80rb dari omzet Rp16 juta itu sekitar 0,5 persen. Angka yang jauh lebih kecil dari risiko uang nyangkut lima minggu karena invoice berantakan. Pajak bisa dihitung, jadi tidak perlu ditakuti — yang perlu diperhitungkan hanyalah kebiasaan mencatatnya.

## Penutup

Yang mengubah keadaan bukan kursus pajak, tapi dua kebiasaan kecil: invoice yang lengkap sejak kirim pertama, dan pencatatan omzet tiap bulan supaya jumlah pajak tidak pernah jadi tebakan. Mira sekarang pakai template enam poin di atas; invoice terakhirnya lunas dalam sembilan hari. Mulai dari invoice berikutnya, langkah yang sama terbuka untuk kamu.
```

### Arm B (longform) — full output incl. process notes (stripped for judging)

```text
# longform-2-B — explainer invoice & pajak untuk freelancer (arm B, id-longform)

## Catatan proses (alur id-longform)

**INTAKE** — jenis: artikel edukasi/explainer 700–900 kata; pembaca: pekerja lepas digital (desainer, developer, penulis) yang belum pernah urus pajak sendiri — sesama peer muda-profesional; tujuan: bikin invoice rapi terasa seperti alat, bukan formalitas, dan pajak terasa seperti hitungan, bukan ancaman. Register: level 2 santai-informasi — "kamu" konsisten, tanpa verba marketing, tanpa emoji; dialihkan ke slang ringan ("nyangkut", "gampang") sesuai gaya "senior freelancer ngobrol". Voice ledger (infer dari brief): pronomina kamu; kalimat praktis pendek-sedang; kata khas: invoice, klien, jatuh tempo, bukti potong; terlarang: fear-mongering, jargon tanpa penjelasan, era opener.

**ANGLE** — inti: invoice rapi bukan formalitas — dia yang membuat pembayaran lancar dan pajak jadi bisa dihitung, bukan ditakuti. Hook: kasus brief (invoice ditolak tanpa NPWP dan tanggal, uang nyangkut 5 minggu) dibuka sebagai pola konkret dengan angka.

**OUTLINE (moves)** — (1) kasus nyangkut 5 minggu → tesis; (2) checklist 6 poin isi invoice; (3) NPWP dijelaskan polos + kenapa klien minta; (4) PPh final 0,5% dengan contoh hitung Rp8 juta → Rp40 ribu, dikali dua klien per bulan; (5) PPh 21: kenapa transfer bisa lebih kecil, bukti potong; (6) alur kerja pendek; (7) penutup mendarat: dua baris kosong yang mahal + satu langkah malam ini.

**Tells + structure pass** — tanpa scaffolding ("berikut ini adalah", "dengan demikian", "selain itu"), tanpa "para + noun", titik koma nol, ritme bervariasi, subjudul memuat isi. Semua angka ditandai contoh hipotetis sesuai brief; tanpa kutipan pasal. Catatan kejujuran: tarif 0,5% dipakai sebagai ilustrasi cara menghitung (permintaan brief) dan diberi pagar eksplisit bahwa tarif efektif untuk omzet kecil bisa lebih rendah serta ketentuan berubah — cek situs DJP, tanpa mengklaim tarif hukum.

---

# Invoice yang tidak ditolak — dan pajak yang bisa dihitung

Invoice Rp8 juta milik seorang desainer pernah nyangkut lima minggu. Penyebabnya bukan klien yang tidak punya uang, dan bukan proyek yang berantem: invoice-nya ditolak bagian finance karena tidak ada tanggal dan tidak ada NPWP. Lima minggu itu berlalu untuk urusan yang seharusnya selesai sepuluh menit setelah file terkirim.

Kalau kamu pekerja lepas — desainer, developer, penulis — dan baru pertama kali mengirim invoice, kisah di atas adalah pola yang paling sering terulang. Kabar baiknya, kedua masalah di situ selesai di tempat yang sama: invoice yang rapi. Invoice rapi bukan formalitas admin. Dia yang membuat pembayaran lancar, dan begitu pembayaran lancar, pajak yang menyusul tinggal hitungan yang bisa kamu lihat — bukan tebak-tebakan yang ditakuti.

**Enam hal yang wajib ada di setiap invoice**

Cek invoice terakhirmu dengan daftar ini.

1. **Nomor dan tanggal.** Nomor unik supaya gampang dirujuk (contoh: INV-2026-031), tanggal supaya ada titik mulai hitung jatuh tempo. Tanggal yang hilang adalah penyebab lima minggu di atas.
2. **Identitas kedua pihak.** Nama dan alamat kamu serta klien. Pembukuan klien harus tahu dari siapa uang ini datang.
3. **NPWP kamu.** Nomor identitas pajak. Inilah baris kedua yang bikin invoice kisah pembuka ditolak — penjelasannya di bawah.
4. **Rincian pekerjaan per item.** "Desain landing page — Rp8 juta" jauh lebih gampang disetujui daripada satu angka tanpa cerita. Angka di contoh ini hipotetis, sama seperti contoh hitungan di bawah.
5. **Total dan cara pembayaran.** Nomor rekening atau e-wallet, ditulis jelas di satu tempat yang gampang dilihat.
6. **Jatuh tempo.** Kapan uangnya diharapkan masuk: 7, 14, atau 30 hari kerja. Tanpa baris ini, "lima minggu" berubah jadi hal yang wajar.

**NPWP: nomor apa, dan kenapa klien minta**

NPWP itu nomor identitas pajak — kira-kira "KTP-nya" urusan pajak. Klien berbentuk perusahaan butuh nomor itu untuk mencatat pembayaran ke kamu di pembukuan mereka. Tanpa NPWP, bukan cuma invoice yang bisa ditolak: ada ketentuan yang membolehkan pihak pembayar memotong pajak dengan persentase lebih besar kalau penerima tidak mencantumkan NPWP-nya. Satu nomor ini menentukan dua hal sekaligus: invoice lolos atau tidak, dan potongan besar atau kecil.

Untuk WNI, NPWP sekarang terhubung dengan NIK — kalau kamu sudah terdaftar, nomornya praktis sudah melekat di identitasmu. Belum terdaftar? Pendaftarannya gratis dan bisa dikerjakan dari rumah lewat situs resmi Direktorat Jenderal Pajak. Biasanya selesai dalam satu kali duduk, bukan satu hari cuti.

**PPh final 0,5%: hitungan yang bisa kamu lihat**

Dua kata yang sering bikin freelancer buru-buru menjauh: PPh final. Padahal maknanya justru menenangkan. PPh final adalah pajak penghasilan yang dihitung dari omzet, dibayar per bulan, dan setelah dibayar — final. Tidak dihitung ulang di akhir tahun, tidak menumpuk di tempat lain.

Contoh hipotetis, angka latihan, bukan tagihan. Kamu mengirim invoice Rp8 juta ke satu klien. Dengan tarif 0,5% dari omzet, pajaknya: 0,5% × Rp8.000.000 = Rp40 ribu. Kalau bulan itu kamu punya dua klien dengan nilai serupa, omzetnya Rp16 juta dan pajaknya Rp80 ribu. Tarif efektif untuk omzet kecil bahkan bisa lebih rendah dari itu, dan ketentuannya memang berubah antar tahun — jadi perlakukan angka di atas sebagai cara menghitung, lalu cek tarif terbaru di situs DJP sebelum membayar.

**Kenapa kadang uang yang masuk lebih kecil dari invoice: PPh 21**

Kadang klien perusahaan mentransfer dengan nominal yang lebih kecil dari invoice, dan di keterangannya tertulis PPh 21. Singkatnya: PPh 21 adalah pajak penghasilan yang untuk pembayaran jasa bisa jadi tanggung jawab pihak yang membayar — klien memotongnya lebih dulu, lalu menyetorkan ke negara atas nama pembayaran itu. Bedanya dengan PPh final: final dibayar sendiri dari omzetmu, sementara 21 dipotong orang lain sebelum uang sampai ke rekening.

Yang kamu wajib lakukan cuma satu: minta bukti potongnya, dan simpan. Dokumen itu catatan bahwa pajak atas pembayaran tersebut sudah ditangani di sisi klien. Tanpa bukti potong, potongan tadi jadi uang yang menghilang tanpa jejak — dan itu bukan hal yang bisa ditoleransi siapa pun, apalagi kamu.

**Urutannya ternyata pendek**

Invoice rapi terkirim, dibayar sesuai jatuh tempo, catat omzet tiap bulan, hitung PPh final kalau kamu memang di jalur tarif itu, simpan bukti potong dari klien. Lima langkah, dan semuanya bisa dikerjakan dari meja yang sama dengan tempat kamu menerima brief.

Kembali ke invoice yang nyangkut lima minggu di pembuka: uang itu tidak telat karena pemiliknya tidak paham pajak. Dia telat karena dua baris kosong. Perbaiki template invoice kamu malam ini — cek enam poin di atas satu per satu. Belum punya NPWP? Urus besok pagi. Itu syarat kecil yang menyelamatkan pembayaran besar. Pajak bisa dihitung. Yang biasanya menakutkan cuma yang belum sempat dihitung.

```
type: explainer · register: level 2 santai-informasi (kamu konsisten, tanpa verba marketing) ·
angle: invoice rapi bukan formalitas — dia yang bikin pembayaran lancar dan pajak jadi hitungan, bukan ancaman ·
checked: id-longform@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"dev-docs","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Dua hal itu ternyata satu paket","Penutup","konsultan pajak itu investasi, bukan pemborosan","tidak perlu ditakuti — yang perlu diperhitungkan hanyalah","langkah yang sama terbuka untuk kamu"],"in_my_words":"Cerita Mira sebagai pembuka, checklist enam poin invoice, lalu bagian pajak yang dijelasin santai: PPh 21 dipotong klien dan kamu tinggal minta bukti potong, PPh final 0,5% kamu setor sendiri dan selesai. Ada satu contoh hitungan 2 x Rp8 juta yang angkanya konsisten sampai proyeksi setahun (Rp40rb per invoice, Rp80rb per bulan, Rp960rb setahun — semua cek perlakuannya bener). Disclaimer angka hipotetis ada dan jujur. Bisa langsung diterapkan, cuma langkah 'punya NPWP' nggak pernah dijelasin cara dapetnya.","verdict_note":"Dibaca sampai habis tanpa buka tab lain — bahasanya santai, pake 'kamu' yang konsisten, istilah teknis nggak dibodo-harukan, dan jelas ditulis orang yang pernah kirim invoice, bukan hasil translate. Kalimat 'Tenang dulu.' pas banget sebelum bagian yang bikin orang anxious. Yang bikin aku berhenti sebentar cuma 'memangkas debat di belakang' — aneh dikit — plus header 'Penutup' itu bau karangan sekolah. Masalah eksekusinya: dia nyuruh NPWP wajib tapi nggak bilang dari mana dapetnya, jadi di tengah jalan aku tetep harus googling sendiri. Untuk doc, itu gap yang ngeselin."}

V2: {"persona":"dev-docs","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Dia yang membuat pembayaran lancar","tebak-tebakan yang ditakuti","satu kali duduk, bukan satu hari cuti","syarat kecil yang menyelamatkan pembayaran besar","Yang biasanya menakutkan cuma yang belum sempat dihitung","meja yang sama dengan tempat kamu menerima brief"],"in_my_words":"Pembuka kasus nyangkut lima minggu tanpa nama, checklist enam poin yang tiap item bisa discan dan nge-rujuk balik ke kasus pembuka, lalu tiga blok: NPWP (termasuk NIK-NPWP buat WNI dan cara daftar gratis lewat situs DJP), PPh final 0,5% dengan hitungan yang sama tapi ditutup perintah ngecek tarif terbaru di DJP, dan PPh 21 dijelaskan dari sisi 'kok transferanku kepotong?' plus satu kewajiban: minta bukti potong. Ditutup lima langkah urutan kerja yang pendek. Semua loop pertanyaan pertama ditutup di tempat.","verdict_note":"Ini strukturnya kayak doc yang bener ditulis, bukan artikel yang kebetulan ada listnya: checklist bisa discan, rujukan balik ke kasus pembuka ('Inilah baris kedua yang bikin invoice kisah pembuka ditolak') itu teknik yang bikin aku percaya penulisnya ngerti alur baca. Detail 'potongan pajak lebih besar kalau NPWP nggak dicantum' dan NIK-NPWP itu tanda penulisnya pernah liat urusan finance dari deket, dan bagian 'ceket tarif terbaru di situs DJP' jujur soal aturan yang berubah. Aku bisa follow dari atas sampai bawah tanpa buka halaman lain. Kalimat-kalimat pamungkasnya agak puitis berlebihan dikit, tapi instruksi nggak ada yang hilang — nggak ada kalimat yang bikin aku berhenti mikir 'ini terjemahan'."}

PICK: VERSION 2 — Dua-duanya natural dan nggak bau translate, tapi VERSION 2 nutup semua langkah eksekusi (cara dapet NPWP, NIK-NPWP, bukti potong, cek tarif DJP) jadi bisa difollow end-to-end tanpa googling sendiri; VERSION 1 dead-end di langkah NPWP yang paling critical.

## longform-3 (longform · judge shopee-ibu · V1=ArmB V2=ArmA · PICK: V2 = no-skill)

### Arm A (no skill)

```text
# Sepeda pertama anak: yang penting pas ukurannya, bukan besar biar awet

Anak saya belajar naik sepeda tanpa roda bantu di pinggir lapangan, dan saya ingat persis posisi saya waktu itu: setengah berlari di belakangnya, tangan megang sadel, diam-diam berjanji tidak akan melepas. Waktu saya melepas — karena dia sudah stabil dan tangan saya justru jadi pengganggu — dia jalan kira-kira lima meter sendiri, berhenti, menoleh, lalu ketawa. Momen itulah, bukan merek sepedanya, yang bikin anak lanjut bersepeda sampai sekarang.

Kenapa saya mulai dari situ? Karena musim mencari sepeda pertama biasanya dibuka dengan pertanyaan yang salah: "beli yang mana?" Padahal yang menentukan bukan merek, tapi ukuran.

## Ukuran roda: pegangan kasarnya usia, ukuran jujurnya kaki

Untuk sepeda anak, ukuran roda umumnya dibagi begini:

- Roda 12 inci untuk usia 2–4 tahun.
- Roda 16 inci untuk usia 4–6 tahun.
- Roda 20 inci untuk usia 6–9 tahun.

Angka usia itu pegangan kasar. Yang lebih akurat: dudukkan anak di sadel, lalu lihat apakah kedua telapak kakinya bisa menapak tanah dengan nyaman. Kaki yang menapak adalah rem darurat paling jujur — di bulan-bulan pertama, memang itulah cara anak berhenti.

Satu lagi yang sering terlewat: berat sepedanya. Untuk anak usia belajar, sepeda yang ringan jauh lebih penting daripada fitur tambahan. Orang dewasa mendorong sepeda 14 kg itu biasa; anak empat tahun mendorong beban sepertiga berat badannya itu kerja keras. Kalau ragu antara dua pilihan, angkat keduanya sendiri — yang bikin tanganmu kewalahan, dua kali lipat kewalahan untuk anakmu.

## Tentang "beli yang lebih besar biar awet"

Ini kalimat yang paling sering saya dengar dari orang tua — termasuk dari diri saya sendiri, dulu. Logikanya masuk akal di atas kertas: anak tumbuh, sepeda ikut. Di lapangan justru terbalik.

Sepeda yang terlalu besar bikin kaki tidak sampai ke tanah, sadel terlalu tinggi untuk dikawal saat berhenti, dan setang terlalu jauh untuk dikendalikan. Anak jadi tidak punya satu cara pun untuk berhenti yang bisa dia percaya — dan rasa tidak percaya itu cepat menjelma kapok. Sepeda yang "awet" dua tahun lebih lama tidak menutup risiko anak menolak menyentuh sepeda lagi setelah lintasan pertama. Lebih murah membeli yang pas sekarang dan upgrade nanti, daripada membeli yang besar dan dipakai dua kali.

## Soal harga, jujur saja

Di toko kami, sepeda anak berada di rentang Rp750rb–Rp1,5 juta tergantung ukuran dan kelengkapan. Yang di ujung bawah sudah cukup untuk belajar. Yang di ujung atas biasanya lebih ringan dan lebih enteng dikayuh — bedanya terasa, tapi bukan syarat untuk sepeda pertama. Tidak perlu mengejar paling mahal untuk anak yang masih mengukur lapangan dengan roda bantunya.

Satu hal yang jarang disebut penjual: sepeda pertama itu butuh penyetelan berulang. Rem yang terlalu kencang, sadel yang melorot, rantai yang kendor — semua normal di fase belajar, semua butuh tangan yang terbiasa.

Soal roda bantu, pakai boleh, tapi sebaiknya diperlakukan sebagai alat bantu singkat, bukan bagian permanen. Anak yang terlalu lama bersandar pada roda bantu belajar condong ke arah yang salah — ke sisi roda, bukan ke tengah keseimbangan. Beberapa minggu di area lapangan dengan orang tua yang siap memegang sadel biasanya lebih berguna daripada berbulan-bulan roda bantu.

## Kalau mau memastikan, uji langsung

Semua cabang kami — lima cabang — punya layanan fitting gratis: anak dicocokkan dengan sepeda yang pas ukurannya sebelum kalian beli, bukan sesudah. Dan enam bulan pertama servisnya gratis, jadi penyetelan-berulang masa belajar itu bukan biaya tambahan yang menyusup belakangan.

Datang saja bareng anaknya. Biar dia yang duduk di sadel, biar kalian yang lihat sendiri kakinya menapak tanah. Tidak ada paksaan beli di situ — serius.

Yang kami inginkan sama seperti kalian: momen lima meter itu. Sepeda yang pas ukurannya adalah jalan paling dekat ke sana.
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# longform-3-B — blog Roda Kecil: panduan sepeda pertama anak (arm B, id-longform)

## Catatan proses (alur id-longform)

**INTAKE** — jenis: artikel blog perusahaan 600–800 kata; pembaca: orang tua calon pembeli (anak usia 2–9), bukan komunitas sepeda; tujuan: bantu memilih ukuran yang pas, membantah mitos "biar awet", mengarahkan ke fitting gratis tanpa jualan keras. Register: level 2 santai-informasi bergaya sesama orang tua — "kami" (toko, yang juga orang tua) / "kamu" (pembaca); pilihan sesama-peer dibenarkan frasa brief "sesama orang tua", bukan default untuk konsumen. Voice ledger (infer dari brief): pronomina kami/kamu; kalimat hangat pendek-sedang; kata khas: ukuran, kaki menapak, sadel; verba marketing nol; terlarang: hard-sell, era opener, "Kesimpulannya".

**ANGLE** — inti: sepeda pertama yang pas ukurannya — bukan dua nomor lebih besar "biar awet" — menentukan anak lanjut bersepeda atau kapok di lintasan pertama. Hook: momen konkret di brief (roda bantu dilepas, orang tua memegang sadel dari belakang) diinstansiasi jadi satu orang spesifik (seorang ayah di salah satu cabang, minggu lalu) supaya bukan adegan suasana generik.

**OUTLINE (moves)** — (1) momen lepas sadel → prinsip kaki menapak; (2) tabel ukuran 12/16/20 inci + umur bukan vonis; (3) bantahan mitos "biar awet"; (4) harga + fitting gratis + servis 6 bulan sebagai fakta layanan; (5) penutup mendarat: CTA fitting lembut, "biar yang memutuskan kaki dia".

**Tells + structure pass** — tanpa scaffolding, tanpa "para + noun", tanpa verba marketing (dapatkan/nikmati), ritme paragraf bervariasi, penutup bukan rangkuman dan CTA satu saja. Instantiasi wajar yang dicatat (fakta brief tetap verbatim): adegan pembuka diberi pelaku spesifik (ayah + putri, satu cabang) dan kalimat "servis 6 bulan = tanda sepeda dipakai serius" sebagai penjelasan layanan, bukan klaim baru.

---

# Sepeda pertama anak: yang menentukan ukurannya, bukan "biar awet"

Minggu lalu di salah satu cabang Roda Kecil, seorang ayah melepas kedua roda bantu sepeda putrinya, lalu berjalan pelan di belakangnya sambil memegang sadel. Putrinya menapak, kayuh, dan untuk sepuluh meter pertama tidak ada satu pun tangan yang benar-benar melepaskan — sadel tetap di genggaman si ayah, cuma siap menahan. Dia ketawa sebelum sampai ujung ruang pamer. Anak yang merasa aman memang seperti itu: dia tidak sadar sedang belajar, dia sadar sedang asyik.

Kami sering melihat momen seperti itu, dan hampir selalu momen itu ditentukan oleh satu hal yang paling sering dilewatkan saat membeli: ukuran sepeda.

Anak yang duduk di sadel dengan kedua kaki menapak tanah penuh punya dua hal sekaligus: kontrol dan keberanian. Kontrol, karena dia bisa menahan dan mengarahkan tubuhnya sendiri. Keberanian, karena dia tahu bisa berhenti kapan saja cuma dengan menjulurkan kaki. Kaki yang menggantung di atas pedal membalik semuanya: sepeda yang seharusnya jadi sumber seru berubah jadi sumber was-was.

**12, 16, 20 inci: panduan kasarnya**

Ukuran roda mengikuti usia, kira-kira begini:

- 12 inci untuk usia 2–4 tahun
- 16 inci untuk usia 4–6 tahun
- 20 inci untuk usia 6–9 tahun

Angka umur di atas titik awal, bukan vonis. Anak seusia yang sama bisa beda tinggi kaki, dan yang benar-benar memutuskan adalah kaki: saat duduk di sadel, telapaknya harus menapak tanah penuh. Itu soal beberapa sentimeter, dan beberapa sentimeter tidak bisa ditebak dari katalog. Perlu diukur langsung.

**Kenapa "beli yang lebih besar biar awet" justru salah**

Godaan ini kami kenal baik — kami juga orang tua, dan beli dua nomor sekalian memang terasa efisien di kepala. Tapi sepeda yang kebesaran tidak membuat masa pakainya lebih panjang. Dia hanya membuat bagian yang benar-benar dipakai lebih pendek. Sepeda kebesaran itu berat, kaki tidak sampai tanah, dan setiap belok terasa tidak pasti. Kebanyakan anak di atas sepeda kebesaran tidak sedang belajar kayuh — mereka sedang belajar takut.

Ketakutan di minggu-minggu pertama itulah penentu yang sebenarnya. Anak yang pengalaman pertamanya jatuh atau was-was biasanya memilih jalan lain: sepeda diparkir di gudang. Di titik itu "awet" tercapai dengan cara paling ironis — sepedanya awet karena tidak pernah dipakai. Anak yang kaki menapaknya pas jalan ceritanya sebaliknya: biasanya dia lanjut bertahun-tahun, dan yang dilepas pertama bukan sadelnya, tapi rasa takutnya.

Anak memang tumbuh cepat. Tanggapi tumbuhnya dengan membeli ukuran berikutnya saat waktunya tiba, bukan dengan mendahului dua nomor sekarang. Sepeda lama tetap berguna — bisa diteruskan ke adik atau sepupu — dan pertumbuhan anakmu dikejar dengan pengalaman yang pas, bukan dengan sepeda yang dia takuti.

**Berapa biayanya, dan apa yang kamu dapat di toko**

Sepeda anak di toko kami berada di rentang Rp750 ribu sampai Rp1,5 juta, tergantung bobot frame dan jenis remnya. Semua lima cabang Roda Kecil menyediakan fitting gratis: anakmu duduk di sadel, kakinya diukur, dan kamu bisa melihat sendiri telapak mana yang menapak — keputusannya diambil di lantai toko, bukan dari gambar di layar. Servis gratis enam bulan pertama menyertai setiap pembelian. Rantai yang kendor di bulan kedua bukan tanda sepeda jelek; itu cuma tanda sepeda sudah dipakai dengan serius.

Kalau sedang menimbang sepeda pertama, bawa anaknya — jangan cuma mencatat ukuran kakinya dari rumah. Datang, biarkan dia duduk, dan lihat kakinya menapak. Sepeda yang pas membuat momen melepas sadel itu datang lebih cepat dari perkiraan, dan anak yang tidak kapok di lintasan pertama biasanya bukan cuma lanjut bersepeda; dia yang minta dibawa bersepeda lagi. Di kelima cabang, tim kami siap mengukurnya. Biar yang memutuskan kaki dia.

```
type: blog panduan (perusahaan) · register: level 2 santai-informasi sesama orang tua (kami/kamu) ·
angle: sepeda pertama yang pas ukurannya — bukan dua nomor lebih besar "biar awet" — menentukan anak lanjut atau kapok ·
checked: id-longform@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["bukan vonis","dengan cara paling ironis"],"in_my_words":"Toko sepeda bilang: jangan beli sepeda anak yang kebesaran biar awet, malah bikin anak takut. Yang penting kakinya nyampe tanah pas duduk di sadel. Harganya 750rb sampai 1,5 juta, fitting gratis di 5 cabang, servis gratis 6 bulan, dan disuruh bawa anaknya langsung.","verdict_note":"Awalnya kira ini blog toko biasa, tapi cerita awalnya bikin aku lanjut baca. Poin utamanya jelas banget: jangan kebesaran, kaki harus menapak tanah. Harga disebut langsung, fitting gratis, servis 6 bulan — ini yang bikin aku percaya, nggak ada yang disembunyiin. Cuma paragrafnya panjang-panjang, bagian tengah aku skim aja. Ada dikit kata-kata yang terasa kayak tulisan copywriter (bukan vonis, ironis), tapi nggak sampai jadi ragu. Kalau lagi nyari sepeda buat anak, aku mau bawa dia ke tokonya."}

V2: {"persona":"shopee-ibu","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["dua kali lipat kewalahan untuk anakmu","cepat menjelma kapok"],"in_my_words":"Orang tua yang pernah ngajarin anaknya naik sepeda cerita sendiri: ukurannya harus pas, kaki anak nyampe tanah, sepeda jangan kebesaran dan jangan keberat. Dia jujur yang murah udah cukup buat belajar. Ada tips roda bantu juga. Fitting gratis di 5 cabang, servis 6 bulan pertama gratis, datang bareng anaknya, nggak dipaksa beli.","verdict_note":"Ini rasanya kayak dibacaan teman sesama ibu, bukan iklan toko. Yang bikin aku paling percaya: dia bilang terus terang yang harga bawah udah cukup buat sepeda pertama — biasanya penjual ya dong ngejar yang mahal. Tips berat sepeda sama soal roda bantu berguna banget, aku bisa pakai walau akhirnya beli di tempat lain. Dikit risih sih dipanggil 'kalian' sama penjual, enakan 'Kak' atau 'kamu', tapi nggak sampai bikin batal. Dan 'tidak ada paksaan beli' itu yang bikin aku berani datang."}

PICK: VERSION 2 — VERSION 2 reads like a fellow parent sharing experience, not a store blog — it honestly says the cheap option is enough and adds practical tips (bike weight, training wheels) that help even before visiting. VERSION 1 is also clean and trustworthy, but its brand voice and longer paragraphs skim past faster, so I'd act on VERSION 2.

## longform-4 (longform · judge startup-linkedin · V1=ArmB V2=ArmA · PICK: V2 = no-skill)

### Arm A (no skill)

```text
Bulan ini kami membayar gaji karyawan ketiga: Rp18 juta per bulan untuk seorang engineer. Untuk pertama kalinya saya sadar, angka itu bukan bagian paling menarik dari perekrutan dia.

Bagian paling menarik adalah apa yang terjadi pada cara tim kami bicara.

Sebelumnya kami dua orang: saya dan Fajar, co-founder saya. Dua orang punya satu garis komunikasi. Semua konteks hidup di kepala kami berdua, dan keputusan apa pun selesai dalam satu percakapan — kadang di tengah makan siang, kadang di tengah kalimat yang belum selesai.

Engineer itu masuk, dan dalam hitungan minggu garisnya jadi tiga: saya–Fajar, saya–dia, Fajar–dia. Tiga garis untuk tiga orang. Terdengar sepele, tapi di situlah perubahan besar-besarnya: setiap garis membawa versi konteks yang sedikit berbeda. Dia tahu apa yang saya putuskan hari Selasa, tapi tidak tahu apa yang Fajar dan saya bahas Kamis malam. Dia mengerjakan sesuai versi terakhir yang dia dengar; Fajar menilai berdasarkan versi terakhir yang dia tahu. Tidak ada yang salah kerja. Timnya memang tumbuh, dan saya belum.

Sadar akan ini datang dari hal yang tidak dramatis. Selama satu minggu penuh, saya mencatat keputusan kecil yang menunggu saya: nama field di database, tombolnya biru atau abu, urutan tugas mana yang dikerjakan duluan, apakah deadline klien digeser sehari. Di akhir minggu catatannya dua halaman, dan hampir semuanya sudah usang ketika keputusannya akhirnya diambil. Semua bukan keputusan strategis. Semua menumpuk di meja saya — bukan karena saya paling paham, tapi karena kami tidak punya tempat lain untuk menaruhnya. Saya jadi bottleneck dalam arti paling harfiah: keputusan yang bisa beres lima menit antar rekan kerja ikut antre menunggu satu orang.

Fajar yang menyebutnya lebih dulu, entah di momen mana: "Rani, separuh dari antrean ini sebenarnya bisa kamu lepas."

Satu perubahan yang kami buat dan bertahan sampai sekarang: standup mingguan menggantikan laporan harian. Dulu engineer itu kirim update tiap hari — isinya sering formalitas, ditulis untuk dibaca, bukan untuk dipakai. Sekarang tiga puluh menit tiap Senin, tiga orang, satu agenda: apa yang bergerak, apa yang macet, keputusan apa yang bisa diambil di tempat. Contoh paling sederhana minggu lalu: urutan dua tiket yang sudah saya pendam seminggu beres dalam dua menit, di ruangan itu, tanpa saya sedikit pun terlibat. Keputusan-kecil yang dulu antre di meja saya sekarang sebagian besar selesai di sana, hari yang sama.

Kalau kamu baru punya satu-dua karyawan, ini yang ingin saya titipkan: karyawan ketiga bukan soal output bertambah. Angkanya jelas — dari satu garis ke tiga garis. Di titik itu tim berhenti jadi percakapan dan mulai butuh sistem, entah kamu siap atau belum. Sistemnya tidak perlu rumit; yang perlu, ada satu tempat tetap di mana keputusan bisa dibawa dan diselesaikan tanpa melewati meja satu orang.

Dan supaya jujur sampai akhir: sistem kami masih kasar. Standup mingguan kadang saya dominasi sendiri, dan sebagian keputusan kecil masih lolos ke meja saya karena belum semua orang sadar mereka boleh memutuskan. Tapi bedanya sekarang, ada tempat untuk menaruh masalahnya. Dulu saya tidak paham kenapa segalanya terasa lambat; sekarang saya tahu persis ke mana harus berbenah — dan paling sering, jawabannya bukan bekerja lebih keras, tapi berhenti jadi satu-satunya pintu.
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# longform-4-B — esai LinkedIn Rani, merekrut karyawan ketiga (arm B, id-longform)

## Catatan proses (alur id-longform)

**INTAKE** — jenis: esai refleksi siap posting LinkedIn, 500–700 kata; pembaca: first-time founder dan calon founder (1–2 karyawan) — peer; tujuan: berbagi refleksi jujur tentang titik ketika tim butuh sistem. Register: refleksi pribadi first person "saya" dengan ritme ngobrol — "saya" dipilih ketimbang "aku" karena permukaan LinkedIn, tetapi dikawal tanpa bahasa korporat dan tanpa emoji; dicatat sebagai pilihan wajar, bukan default. Voice ledger (infer dari brief): pronomina saya; kalimat pendek tegas bercampur kalimat panjang; angka disebut apa adanya; terlarang: humblebrag, bullet motivasi emoji, era opener, "Kesimpulannya".

**ANGLE** — inti: karyawan ketiga adalah titik ketika tim berhenti jadi percakapan dan mulai butuh sistem — bukan karena output naik, tapi karena garis komunikasi melompat dari 1 menjadi 3. Hook: momen bottleneck (keputusan kecil menumpuk seminggu penuh) dibuka konkret dengan beberapa contoh keputusan.

**OUTLINE (moves)** — (1) seminggu keputusan menumpuk → sadar jadi bottleneck; (2) angka perekrutan (engineer ketiga, Rp18 juta/bulan) + kejujuran soal beratnya; (3) hitungan garis: 2 orang = 1 garis, 3 orang = 3 garis; (4) keputusan yang berubah: standup mingguan menggantikan laporan harian, plus detail bentuknya; (5) penutup jujur: sistem masih muda, dua keputusan masih nyangkut, orang pertama yang belajar sistem = saya.

**Tells + structure pass** — tanpa humblebrag (tidak ada kata bangga/perjalanan/grateful), tanpa emoji dan bullet motivasi, tanpa scaffolding, tanpa "para + noun"; penutup tidak merangkum dan tidak menggurui. Instantiasi wajar yang dicatat (fakta brief verbatim): contoh keputusan kecil yang menumpuk (warna tombol, kalimat onboarding, langganan tool) dan detail bentuk standup (30 menit, Senin pagi) sebagai pengisian konkret, bukan klaim data baru.

---

Seminggu penuh, keputusan-keputusan kecil menumpuk di meja saya.

Warna tombol. Kalimat pembuka di halaman onboarding. Perpanjangan langganan tool yang harusnya bisa diputuskan siapa pun. Jumat sore saya buka catatan, dan semuanya masih di situ — menunggu saya.

Minggu itu kami baru saja merekrut karyawan ketiga: seorang engineer, gaji Rp18 juta per bulan. Angka itu bikin saya tidur tidak nyenyak seminggu. Gaji Rp18 juta itu saya tulis di sini karena kejujuran soal uang jarang muncul di tulisan seperti ini. Untuk tim dua orang, angka itu terasa berat di awal, dan merasa berat itu wajar. Yang tidak wajar justru menunda perekrutan semata-mata karena takut pada angka, sambil terus memindahkan semua keputusan teknis ke satu meja yang sama: meja saya.

Ternyata yang paling mengubah cara kerja tim bukan angka gajinya, dan bukan juga tambahan output-nya.

Yang berubah: jumlah garis komunikasi.

Dua orang itu satu garis. Kami berdua ngobrol, keputusan selesai. Tiga orang itu tiga garis: saya dengan dia, saya dengan yang satu lagi, dan mereka berdua di antara saya. Garis baru itu bukan sekadar jalur ngobrol — setiap garis membawa keputusan. Dan karena kebiasaan kami selama ini membuat semua keputusan lewat saya, saya otomatis jadi simpulnya.

Bottleneck itu terlihat biasa saja dari dalam. Tidak ada krisis, tidak ada pertengkaran. Hanya daftar keputusan kecil yang tidak pernah habis, dan tim yang tetap bekerja — tapi kerjanya jadi menunggu. Saya sadar hal paling mahal di tim tiga orang bukan gaji karyawan ketiga. Dia waktu yang habis karena setiap keputusan kecil harus melewati satu meja.

Jadi kami ubah satu hal. Laporan harian kami matikan, diganti standup mingguan. Bentuknya sederhana: tiga puluh menit tiap Senin pagi, dengan satu pertanyaan besar — apa yang macet, dan siapa yang bisa melepasnya tanpa saya. Dulu laporan harian terasa aman: semua informasi masuk ke saya, semua keputusan keluar dari saya. Tapi persis itu masalahnya. Sistem itu memindahkan semua garis ke satu orang. Minggu pertama standup terasa kaku. Minggu keduanya, dua keputusan selesai di meja panjang tanpa saya sentuh sama sekali.

Sistem ini baru umur beberapa minggu dan belum rapi. Minggu ini saja ada dua keputusan yang tetap nyangkut ke saya — kebiasaan lama tidak mati secepat itu.

Kalau kamu sekarang punya satu atau dua karyawan dan sedang menimbang yang ketiga, ini yang mau saya bilang, duluan ke saya sendiri: yang berubah bukan kapasitas kerja tim. Yang berubah, tim berhenti jadi percakapan dan mulai butuh sistem. Dan orang pertama yang harus belajar sistem itu bukan karyawan ketiga. Yang harus belajar duluan: saya.

```
type: esai refleksi (LinkedIn) · register: refleksi pribadi first person (saya, ritme ngobrol, tanpa emoji) ·
angle: karyawan ketiga = titik tim berhenti jadi percakapan dan mulai butuh sistem — garis komunikasi 1 menjadi 3, bukan output ·
checked: id-longform@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["kejujuran soal uang jarang muncul di tulisan seperti ini","satu meja yang sama: meja saya","Yang harus belajar duluan: saya"],"in_my_words":"Founder tim tiga orang cerita soal gaji engineer 18 juta yang bikin dia ga tidur nyenyak, terus sadar bottleneck-nya bukan gaji tapi dia sendiri — semua keputusan kecil numpuk di mejanya. Fix-nya bisa langsung dicuri: matiin laporan harian, ganti standup 30 menit tiap Senin yang cuma nanya apa yang macet dan siapa bisa lepasin tanpa dia.","verdict_note":"Ini berasa jujur banget, apalagi bagian dia tulis gaji 18 juta bikin dia ga nyenyak seminggu — orang jarang berani segitunya. Mekanisme garis komunikasi satu-ke-tiga masuk akal dan standup mingguannya gw bisa langsung copy besok pagi. Tapi ada dua-tiga kalimat yang bikin gw mikir ini belum diedit: 'duluan ke saya sendiri' gw harus baca dua kali buat ngerti, dan deskripsi garis ketiga 'mereka berdua di antara saya' agak membingungkan. Dia juga agak sok ngediri soal kejujuran uangnya sendiri. Overall masih kepercayaan, cuma butuh satu round edit."}

V2: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["perubahan besar-besaran","entah kamu siap atau belum","berhenti jadi satu-satunya pintu","Keputusan-kecil"],"in_my_words":"Cerita yang sama tapi lebih rapi: founder nyadar pas tim jadi tiga orang, garis komunikasi naik jadi tiga dan tiap garis bawa versi konteks yang beda dikit — makanya dia jadi pintu satu-satunya buat semua keputusan. Solusinya standup mingguan, dan ada bukti konkret: dua tiket yang dia pendam seminggu beres dua menit di ruangan itu tanpa dia ikut campur.","verdict_note":"Yang bikin gw percaya ini orang beneran: ada nama (Fajar, Rani), ada dialog, dan contoh dua tiket beres dua menit itu spesifik banget buat dikarang. Insight soal tiap garis bawa versi konteks beda — itu yang bakal gw screenshot dan share ke grup. Ending-nya agak terlalu crafted, 'berhenti jadi satu-satunya pintu' kerasa kayak di-mohon-in buat quote, dan 'entah kamu siap atau belum' itu cadence LinkedIn yang udah gw kenal banget. Tapi karena seluruh badan tulisannya ditopang angka dan mekanisme, polish-nya masih kelar. Sedikit lebih panjang dari yang gw butuh, tapi gw baca sampe abis."}

PICK: VERSION 2 — VERSION 2, barely — the concrete proof (dua tiket yang numpuk seminggu beres dua menit) plus the context-divergence insight is something I would actually steal for my own team, while V1's clunkier sentences ('duluan ke saya sendiri') cost it the same rawness it's selling.

## longform-5 (longform · judge dev-docs · V1=ArmB V2=ArmA · PICK: V2 = no-skill)

### Arm A (no skill)

```text
# Dari spreadsheet ke database kecil: kenapa kami pindah, dan apa yang belum selesai

Catatan dari tim engineering. Bukan laporan pencapaian — lebih ke penjelasan kenapa satu alat kerja bersama kami berubah, supaya semua tim tahu apa yang terjadi dan kenapa.

Titik awalnya sederhana: pelacakan tiket pelanggan (tiket = satu keluhan atau permintaan pelanggan yang dicatat dan diikuti sampai selesai) kami kelola di satu spreadsheet bersama. Spreadsheet itu tabel raksasa yang bisa diisi bareng-bareng, dan kolom formula adalah kolom yang menghitung sendiri isinya — total tiket, tiket terlambat, dan semacamnya.

Spreadsheet itu kini berisi 12.000 baris dan 14 kolom formula. Sembilan orang mengeditnya secara paralel — artinya, pada jam-jam kerja yang sama, sembilan orang mengetik, memfilter, dan menyalin dari satu file yang sama. Selama setahun terakhir ada 3 kejadian data hilang atau rusak. Semuanya bisa diperbaiki sebagian, berkat backup dan ingatan orang-orang yang kebetulan ingat isinya. Tapi "kebetulan ingat" bukan sistem.

## Momen pemicunya

Suatu siang, dua orang kebagian memakai laptop yang sama — satu selesai giliran kerjanya dan menyerahkan laptop, yang berikutnya langsung lanjut. Di proses itu satu kolom total terhapus. Mungkin karena undo yang menumpuk dari dua orang berbeda, mungkin salah sheet; jujur, kami tidak pernah bisa memastikan persisnya. Yang pasti: baris-baris ringkasan minggu itu kosong, dan kekosongan itu baru ketahuan keesokan paginya saat laporan tidak balance.

Setelah momen itu pertanyaannya berubah. Bukan "siapa yang kurang teliti", tapi "kenapa kami mengandalkan kewaspadaan manusia untuk sesempit ini". Dengan 12.000 baris, 14 formula, dan sembilan editor, kesalahan kecil bukan lagi pengecualian — dia statistik. Spreadsheet bagus untuk mulai; untuk skala ini, dia sudah melewati batas toleransi kesalahan manusia. Yang kami butuhkan bukan orang yang lebih hati-hati, tapi alat yang membuat satu klik salah tidak meruntuhkan semuanya.

## Jawabannya: database kecil

Untuk yang bukan engineer: database itu tempat penyimpanan data dengan aturan lebih ketat. Siapa boleh mengubah apa itu jelas, setiap perubahan tercatat (siapa, kapan, apa yang berubah), dan angka ringkasan tidak bisa hilang karena satu klik yang salah. Di permukaan, cara pakainya tidak jauh beda — semua tetap melihat data lewat halaman yang mirip tabel.

Migrasinya — istilah untuk memindahkan data dari alat lama ke alat baru — selesai dalam 3 minggu, tanpa menghentikan layanan. Artinya di lapangan: selama tiga minggu itu, tim support tetap melayani pelanggan seperti biasa, tiket lama tetap terbaca di spreadsheet sementara tiket baru masuk ke database, dan tidak ada satu hari pun di mana kalian tidak bisa mencatat kerja. Kami memindahkan per bagian, pelan-pelan, bukan sekali potong — dan menyalin ulang 12.000 baris itu bertahap supaya kalau ada yang tidak cocok, kami bisa membandingkannya dengan sumber lamanya.

## Apa yang berubah

| Sebelum (spreadsheet) | Sesudah (database) |
|---|---|
| Laporan harian disusun manual, siap menjelang siang | Laporan harian jalan otomatis pukul 07.00 |
| Satu file dibuka 9 orang paralel | Tiap orang bekerja di halamannya sendiri, datanya tetap satu |
| Kolom total bisa terhapus tanpa jejak | Setiap perubahan tercatat: siapa, kapan, apa |
| Data rusak baru ketahuan saat laporan tidak balance | Angka aneh bisa dilacak langsung ke perubahannya |

Yang paling terasa untuk tim non-engineering: pagi tidak lagi dibuka dengan "tunggu, angkanya di-update dulu". Laporan pukul 07.00 datang dari satu sumber yang sama untuk semua tim, jadi diskusi berpindah dari "angka mana yang benar" ke "angkanya menunjukkan apa".

## Yang belum selesai

Supaya catatan ini jujur sampai akhir, ini daftarnya. Tiga jenis laporan lama masih disusun manual dan belum pindah. Satu proses di tim support masih mengandalkan ekspor ke spreadsheet karena integrasinya belum dibuat. Dan kebiasaan lama belum hilang: minggu lalu masih ada yang menyalin angka dari database ke file pribadi untuk dibawa ke rapat. Kami paham alasannya — rapat butuh ringkasan — tapi itu artinya pintu ke kebiasaan lama belum tertutup rapat juga.

Kami pindah bukan karena database itu keren, tapi karena kepercayaan pada angka itu mahal: sekali tim berhenti percaya laporan harian, semua keputusan yang dibangun di atasnya ikut goyah. Database kecil ini membeli kembali kepercayaan itu — pelan, satu laporan demi satu laporan.

Kalau ada bagian yang masih membingungkan atau masih menghambat kerja kalian, itu justru yang paling ingin kami dengar. Tulis di kanal #data-umum, atau tangkap salah satu dari kami di koridor.

— Tim Engineering, Ceria Data
```

### Arm B (skill — LOST) — full output incl. process notes (stripped for judging)

```text
# longform-5-B — blog internal Ceria Data: spreadsheet ke database (arm B, id-longform)

## Catatan proses (alur id-longform)

**INTAKE** — jenis: artikel blog internal tim engineering, 700–900 kata; pembaca: campur (support, operasional, product, engineering), mayoritas bukan engineer; tujuan: menjelaskan kenapa pindah dari spreadsheet ke database kecil, terbuka dan tanpa pencapaian. Register: level 2 santai-informasi — "kami" (tim engineering) / "kamu" (rekan kerja), bahasa awam-friendly, semua istilah teknis dijelaskan saat pertama muncul. Voice ledger (infer dari brief): pronomina kami/kamu; angka disebut polos; kalimat cenderung pendek; terlarang: jargon tanpa penjelasan, nada victory-lap, era opener, "Kesimpulannya".

**ANGLE** — inti: pindah ke database bukan soal tools yang keren — spreadsheet 12.000 baris sudah melewati batas toleransi kesalahan manusia, dan database membeli kembali kepercayaan pada angka. Hook: momen konkret brief (kolom total terhapus saat dua orang kebagian memakai laptop yang sama) dibuka sebagai kejadian spesifik dengan akibatnya.

**OUTLINE (moves)** — (1) kejadian kolom total hilang → akibatnya; (2) tesis: batas toleransi, bukan tren; (3) angka-angka penyebab dijelaskan awam (12.000 baris, 14 kolom formula, 9 orang edit paralel, 3 kejadian setahun); (4) aturan main saja tidak menahan; (5) keputusan + penjelasan database/migrasi polos (3 minggu, layanan tidak berhenti); (6) tabel sebelum/sesudah 4 baris; (7) yang berubah harian (laporan otomatis pukul 07.00); (8) penutup jujur: daftar yang belum selesai + ajakan melapor kalau angka janggal.

**Tells + structure pass** — tanpa scaffolding dan koma-beruntun, tanpa "para + noun", tanpa titik koma, subjudul memuat isi, penutup bukan rangkuman dan bukan victory-lap. Instantiasi wajar yang dicatat (fakta brief tetap verbatim): paragraf "aturan main dulu" (satu editor, penamaan sheet, proteksi kolom), detail "dua dari tiga kejadian baru ketahuan saat laporan dipakai", alasan "database kecil bukan sistem besar", dan tiga butir daftar yang belum selesai (arsip lama, dua laporan bulanan manual, panduan setengah jadi).

---

# Dari spreadsheet ke database kecil: catatan kenapa tiket pelanggan kami pindah

Ada satu pagi di mana laporan tiket kami menyebut angka yang tidak masuk akal, dan penyebabnya bukan bug yang canggih: kolom total-nya hilang. Dua orang kebagian memakai laptop yang sama di hari yang sama. Satu menyimpan pekerjaan pagi, satu menyimpan pekerjaan siang, dan kolom total ikut tertimpa. Tidak ada yang salah secara sengaja. Yang jelas, laporan hari itu harus dihitung ulang dengan tangan.

Kalau kamu bertanya kenapa tim engineering memindahkan pelacakan tiket pelanggan dari spreadsheet ke database kecil, jawabannya bukan "biar kelihatan modern". Satu file spreadsheet bersama berisi 12.000 baris sudah melewati batas toleransi kesalahan manusia. Keputusan ini soal membeli kembali satu hal yang pelan-pelan habis selama setahun terakhir: kepercayaan pada angka kami sendiri. Catatan ini terbuka untuk semua tim — support, operasional, product, engineering — dan sengaja ditulis sebagai catatan, bukan siaran pencapaian.

**Angka-angka yang menjelaskan kejadian itu**

Beberapa angka, supaya kejadian di atas tidak terdengar seperti celakaan acak.

- **12.000 baris.** Setiap baris satu tiket pelanggan, menumpuk selama bertahun-tahun. Tidak ada yang sempat meninjau 12.000 baris secara manual; kepercayaan pada file itu sudah lama berdiri di atas asumsi.
- **14 kolom formula.** Formula itu sel yang menghitung sendiri — jumlah, rata-rata, penyaringan. Mereka bekerja diam-diam, dan begitu satu terhapus atau tersalin salah, hasilnya salah dengan tampilan yang tetap rapi. Kesalahan yang terlihat rapi justru paling lama tidak ketahuan.
- **9 orang edit paralel.** Sembilan orang menyunting file yang sama, sering hampir bersamaan. Spreadsheet punya mekanisme untuk keadaan ini, tapi makin sering bentrok, makin tipis bantalannya.
- **3 kejadian data hilang atau rusak dalam setahun terakhir.** Tiga kali dalam dua belas bulan; dua di antaranya baru ketahuan setelah laporannya dipakai.

Tiga kejadian setahun, sembilan editor, empat belas kolom formula, dua belas ribu baris. Ini bukan cerita tentang orang ceroboh. Ini cerita tentang satu alat yang dipakai melewati ukurannya.

**Kami coba aturan main dulu — tidak menahan**

Sebelum pindah, kami mengobati dengan disiplin. Satu editor dalam satu jam. Penamaan sheet diseragamkan. Kolom total diberi proteksi. Aturan-aturan itu membaikkan keadaan sedikit — cukup untuk membuat kami berpura-pura aman, tidak cukup untuk menahan sembilan orang yang bekerja di file yang sama dengan tenggat yang menggedor. Masalahnya bukan disiplin yang kurang. Masalahnya alat yang dipakai melewati ukurannya.

**Keputusannya: pindah, tanpa menghentikan apa pun**

Database di catatan ini maknanya sederhana: tempat menyimpan data dengan aturan — siapa boleh mengubah apa, dan setiap perubahan tercatat: siapa, kapan, mengubah apa. Kalau spreadsheet itu satu lembar besar yang dipakai bersama, database lebih dekat ke lemari arsip berkunci yang mencatat setiap tamunya. Kenapa kecil, bukan sistem besar: kebutuhan kami memang kecil — laporan yang benar dan jejak yang lengkap — dan kami tidak mau menukarnya dengan proyek enam bulan.

Migrasinya — istilah untuk memindahkan data dan kebiasaan kerja — selesai dalam tiga minggu, tanpa menghentikan layanan satu hari pun. Selama proses, dua sistem jalan paralel: tiket tetap dicatat di tempat lama, sementara salinan di tempat baru diverifikasi silang sampai angkanya cocok. Setelah cocok, tempat lama kami pensiunkan.

**Apa yang berubah**

| Sebelum | Sesudah |
|---|---|
| 9 orang menyunting satu file yang sama | akses per peran; perubahan hanya bisa disimpan oleh yang berhak |
| Kolom total dihitung formula manual yang bisa terhapus | total dihitung sistem; tidak ada kolom yang bisa tertimpa |
| Laporan harian dirakit manual tiap pagi | laporan terkirim otomatis pukul 07.00 |
| Perubahan tidak meninggalkan jejak | setiap perubahan tercatat: siapa, kapan, mengubah apa |

Yang terasa di hari biasa: laporan harian sekarang sudah jadi sebelum siapa pun membuka laptop, terkirim otomatis pukul 07.00. Pagi yang dulu dihabiskan merapikan formula yang rusak semalam sekarang dihabiskan untuk membaca angkanya. Dan kalau ada yang janggal, jejaknya bisa dibuka — bukan ditebak.

**Yang belum selesai**

Agar catatan ini jujur sampai akhir: pekerjaannya belum tuntas. Data tiket dari sebelum migrasi masih tinggal di arsip spreadsheet dan belum semuanya dipindah. Dua laporan bulanan lama masih dirakit manual karena formatnya belum dibuatkan jalur otomatis. Panduan pemakaian untuk tim support masih setengah jadi — ditulis sambil jalan. Dan satu hal yang tidak bisa dibeli oleh database mana pun: kebiasaan melapor kalau angka terasa janggal. Kalau kamu membuka laporan baru dan menemukan angka yang tidak masuk akal, kabari tim engineering. Kepercayaan pada angka tidak datang dari alatnya. Dia dibangun oleh orang-orang yang berani bertanya "ini cocok nggak ya" — dan itu bagian yang masih dalam pengerjaan, bagian yang butuh kamu.

```
type: blog internal (engineering) · register: level 2 santai-informasi awam-friendly (kami/kamu, jargon dijelaskan) ·
angle: spreadsheet 12.000 baris melewati batas toleransi kesalahan manusia — database membeli kembali kepercayaan pada angka ·
checked: id-longform@v1
⚠️ hand to a native Indonesian reader before publishing.
```
```

### Verdicts

V1: {"persona":"dev-docs","understood":true,"trusted":true,"would_act":false,"lost_me_at":"Kami coba aturan main dulu — tidak menahan","cheese_flags":["Ini bukan cerita tentang orang ceroboh. Ini cerita tentang","Kesalahan yang terlihat rapi justru paling lama tidak ketahuan","mengobati dengan disiplin","bagian yang masih dalam pengerjaan"],"in_my_words":"Catatan migrasi tiket dari spreadsheet ke database: satu insiden kolom total hilang, lalu angka kenapa spreadsheet sudah tidak sanggup (12 ribu baris, 14 formula, 9 editor paralel, 3 insiden setahun), aturan manual yang gagal menahan, migrasi paralel tiga minggu tanpa downtime, laporan otomatis jam 07.00, ditutup daftar jujur apa yang belum selesai. Angkanya jelas dan isinya jujur, tapi beberapa kalimatnya bertele-tele dan ada heading yang harus saya baca dua kali.","verdict_note":"Grafiknya enak discan — angka di bullet, tabel sebelum/sesudah, itu yang saya baca duluan dan langsung nangkep. Bagian yang belum selesai bikin saya percaya ini bukan siaran. Tapi saya mentok di heading Kami coba aturan main dulu — tidak menahan: nggak nyambung, saya baca ulang baru paham maksudnya aturannya nggak menahan. Makin tipis bantalannya juga bikin alis naik, dan kolom total dihitung formula manual di tabel itu kacau dikit. Nggak sampai saya curiga ini terjemahan — ini cocok nggak ya di penutup terlalu native buat hasil translate — tapi kalau mau saya link ke tim, saya ragu karena di situ cuma ditulis kabari tim engineering tanpa jalur. Lapor ke mana? Di kanal apa? Saya nggak bisa nyuruh sepuluh orang kabari tanpa alamat."}

V2: {"persona":"dev-docs","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["bukan karena database itu keren, tapi","satu laporan demi satu laporan","pintu ke kebiasaan lama belum tertutup rapat juga"],"in_my_words":"Catatan resmi dari tim engineering kenapa tiket pindah dari spreadsheet ke database: satu kolom total kehapus karena dua orang berbagi laptop, angkanya sama (12 ribu baris, 14 formula, 9 editor, 3 insiden setahun), migrasi bertahap tiga minggu tanpa menghentikan layanan, laporan harian otomatis jam 07.00, dan daftar jujur yang belum selesai — ditutup dengan kanal #data-umum kalau ada yang menghambat. Jelas, padat, dan saya tahu harus lari ke mana kalau ada masalah.","verdict_note":"Ini yang saya link ke tim tanpa mikir dua kali. Strukturnya jelas ditulis orang yang kerja di situ: insiden dijelasin apa adanya (undo numpuk, mungkin salah sheet, jujur nggak bisa pastikan), dan bagian migrasi dijelasin cara kerjanya di lapangan — tiket baru masuk database, yang lama masih kebaca, pindah per bagian bukan sekali potong. Itu detail yang cuma muncul kalau penulisnya benar-benar ngerti prosesnya. Definisi tiket, formula, database buat tim non-engineer nggak mengganggu saya, malah nolong waktu saya jelasin ke orang lain. Puncaknya: ada kanal #data-umum dan tanda tangan tim, jadi kalau besok pagi angkanya janggal saya langsung tau harus lapor ke mana. Habis itu sedikit sok bijak di penutup, tapi masih dalam batas wajar."}

PICK: VERSION 2 — VERSION 2 saya baca sekali jalan tanpa kalimat yang bikin berhenti, dan jalur aksinya konkret — kanal #data-umum plus tanda tangan tim — jadi saya langsung tahu ke mana harus lapor kalau ada angka janggal. VERSION 1 punya ritme dan bagian angka yang bagus, tapi heading yang nggak nyambung dan kabari tim engineering tanpa alamat bikin saya nggak bisa mutusin ini ke tim.

## social-1 (social · judge tiktok-viewer · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
SKRIP TIKTOK — 25 DETIK — SEDUH GUBENG

[0–2 dtk — Hook]
Visual: cup bubble tea digeser ke arah kamera, es boba hitam kelihatan.
VO: "Beli satu, gratis satu. Deket Stasiun Gubeng."

[2–7 dtk — Konteks]
Visual: depan kedai, papan nama Seduh Gubeng terlihat.
VO: "Seduh Gubeng di Jl. Raya Gubeng. Baru aja launching tiga menu baru."

[7–18 dtk — Payoff]
Visual: tiga cup ditampilkan bergantian, harga muncul sebagai teks di layar.
VO: "Matcha boba hitam, 24 ribu. Strawberry cheese foam, 26 ribu. Pandan kelapa boba, 22 ribu. Dari 10 sampai 17 Desember, ketiganya beli satu gratis satu — bayar sekali, bawa pulang dua cup."

[18–22 dtk — Detail]
Visual: teks jam buka di layar, shot suasana kedai.
VO: "Buka tiap hari jam 10 pagi sampai 10 malam. Mampir aja pas pulang sekolah atau kuliah."

[22–25 dtk — CTA]
Visual: close-up tiga cup, teks di layar: "Komen rasanya!"
VO: "Komen nama rasa yang mau kamu coba duluan, biar nggak bingung pas liat menunya."

CAPTION:
Beli 1 gratis 1 buat 3 menu baru di Seduh Gubeng — matcha boba hitam 24rb, strawberry cheese foam 26rb, pandan kelapa boba 22rb. Berlaku 10–17 Desember 2026. Jl. Raya Gubeng, deket Stasiun Gubeng, buka 10.00–22.00. Komen nama rasa yang mau dicoba duluan! 🧋
```

### Arm B (social) — full output incl. process notes (stripped for judging)

```text
# social-1-B — TikTok script + caption, Seduh Gubeng (arm B, id-social)

## Process notes (id-social flow)

**INTAKE — complete, nothing to ask.** Platform: TikTok. Format: 25-second
video script + caption. Goal: launch 3 new menu items + BOGO promo
(10–17 Des 2026), drive a comment CTA. Audience: pelajar & mahasiswa
Surabaya, 16–24.

**REGISTER (explicit):** ladder level 4, `gaul hybrid`, spoken — the
platform file caps commerce/selling scripts at level 4 (price present,
so level 5 `lo/gue` is banned here). First person *aku* (shop presenter)
addressing *kamu*. TikTok staleness rule applied: ALL slang treated as
`dated` per the platform file, so no dated terms are used — only
evergreen colloquial staples (*deket*, *buat*, *aja*, *ya*). The
documented Gen-Z code-mixing norm was left unused here except where it
is ordinary speech; nothing dates faster than a trend word on a
8-day promo.

**HOOK + STRUCTURE (timed skeleton before drafting):**
- 0–2s hook: the offer itself ("Dua gelas, bayar satu.") — a mechanism
  promise, not a staged mood scene (per the tells.md eval warning that
  generic mood hooks describe no one).
- 2–9s context: shop + location near Stasiun Gubeng.
- 9–19s payoff: 3 rasa + price per item + BOGO dates.
- 19–25s CTA: comment the flavor you'd try first, WITH a stated payoff
  (a personal sweet-vs-fresh recommendation) — per the tiktok.md
  loop-7 note that a bare short-answer question loses without its
  concrete payoff.

**Banned-claim check:** no superlatives ("paling enak se-Surabaya"
absent), no unverifiable purity claim ("tanpa pengawet" absent), no
"penawaran spesial" vagueness — the offer is named (BOGO, per-item
prices, dates).

**Tells pass:** no staged "POV:" hook; no "like dan subscribe"; caption
in gaul register, not corporate baku; one emoji total in the caption;
keywords placed in the caption description (2024+ guidance: keywords >
hashtag spam), 3 modest hashtags only.

**Choice noted:** speaker is the shop presenter ("Aku dari Seduh
Gubeng"), not an invented customer testimonial.

---

## Hasil — script video (25 detik)

**[0–2 dtk]** *(close-up: dua gelas bubble tea disimpa ke arah kamera)*

"Dua gelas, bayar satu."

**[2–9 dtk]** *(shot depan kedai, spanduk menu baru kelihatan)*

"Aku dari Seduh Gubeng — kedai bubble tea di Jalan Raya Gubeng, deket
Stasiun Gubeng. Baru rilis tiga menu, dan semua ikut promo."

**[9–19 dtk]** *(satu per satu: cup ditampilkan + teks harga)*

"Satu, matcha boba hitam, 24 ribu. Dua, strawberry cheese foam, 26
ribu. Tiga, pandan kelapa boba, 22 ribu. Beli satu gratis satu buat
ketiganya, dari 10 sampai 17 Desember."

**[19–25 dtk]** *(balik ke presenter, santai)*

"Komen rasa yang mau dicoba duluan. Aku bales satu-satu, sekalian aku
kasih tau kamu masuk tim manis apa tim fresh. Ketemu di Gubeng ya."

## Hasil — caption

Tiga menu baru di Seduh Gubeng, kedai bubble tea dekat Stasiun Gubeng,
Surabaya:

- Matcha boba hitam — Rp24rb
- Strawberry cheese foam — Rp26rb
- Pandan kelapa boba — Rp22rb

Semua ikut beli satu gratis satu, 10–17 Desember 2026. Buka tiap hari
jam 10.00–22.00.

Komen nama rasa yang mau kamu coba duluan — dibalas satu-satu,
sekalian direkomendasiin cocok buat tim manis atau tim fresh. 🧋

#bubbletea #surabaya #gubeng

---

platform: tiktok · format: video script 25s + caption · register: level 4 gaul hybrid (spoken, aku/kamu) ·
slang: none — no dated terms used; evergreen staples only (deket, buat, aja) · checked: id-social@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":[],"in_my_words":"Kedai bubble tea di Gubeng lagi beli satu gratis satu buat tiga menu baru, 22-26rb, sampe 17 Desember. Kalau gua komen nama rasa, dia janji bales satu-satu plus bilang gua tim manis apa tim fresh.","verdict_note":"Dua detik pertama langsung ke inti — dua gelas bayar satu, nggak ada basa-basi. Harga diomongin satu-satu, alamat jelas, tanggal jelas, kayak orang yang emang lagi ngomong ke gua, bukan brand yang nulis lambat. Terus dia nanya masuk tim manis apa tim fresh dan janji bales komen — gua bisa jawab dalam tiga kata dan komen gua nggak sia-sia. Itu yang bikin gua berhenti scroll. Captionnya kebaca cepet, ada jam buka buat yang mau mampir. Ya udah gua komen, matcha dulu lah."}

V2: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":false,"lost_me_at":"[7–18 dtk — Payoff]","cheese_flags":["SKRIP TIKTOK — 25 DETIK — SEDUH GUBENG","Hook / Konteks / Payoff / Detail / CTA","biar nggak bingung pas liat menunya"],"in_my_words":"Promo beli satu gratis satu di kedai bubble tea deket Stasiun Gubeng, tiga menu baru 22-26rb, berlaku 10-17 Desember, buka tiap hari, disuruh komen nama rasa.","verdict_note":"Datanya lengkap dan persis sama — harga, alamat, tanggal, jam buka, jadi gua percayalah ini kedai beneran. Tapi bentuknya kelihatan banget dikerjain pakai template: label Payoff, CTA, SKRIP TIKTOK — 25 DETIK, kayak brief agensi yang bocor. Suara di skripnya sendiri lumayan natural sih, mampir pas pulang sekolah itu oke. Tapi CTA-nya datar — komen biar nggak bingung pas liat menu? Nggak ada sensasi komen gua dibales, nggak ada permainan. Kayak iklan yang rapi tapi dingin. Gua mungkin nonton sampe habis, tapi ngestroll terus, nggak bakal komen."}

PICK: VERSION 1 — Fakta sama persis, tapi Versi 1 ngomong kayak orang beneran dan bait-nya gua mau jawab — janji bales komen plus tim manis apa tim fresh; Versi 2 kayak brief agensi dengan CTA datar. Deket sih, tapi cuma Versi 1 yang bikin gua turun tangan.

## social-2 (social · judge tiktok-viewer · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
SKRIP TIKTOK — 30 DETIK — BELAJARIN

[0–2 dtk — Hook]
Visual: kamar malam hari, lampu menyala, buku dan catatan berserakan, wajah panik.
Teks di layar: "Besok PAS. Belajar mulai jam 9 malam."
VO: "Besok PAS dan baru buka buku jam segini?"

[2–8 dtk — Konteks]
Visual: duduk di meja belajar, scroll materi bingung.
VO: "Kalau tiap mau ujian akhir semester begini terus, masalahnya biasanya bukan niat, tapi nggak tahu harus mulai dari bab mana."

[8–20 dtk — Payoff, 3 fitur]
Visual: rekaman layar aplikasi Belajarin.
VO: "Belajarin punya latihan soal per bab, ngikutin Kurikulum Merdeka. Kalau jawabanmu salah, ada pembahasan video 3 menit khusus buat soal itu. Dan semua jawaban yang keliru otomatis direkap jadi 'buku salah' digital — tinggal diulang bagian yang paling sering salah."

[20–26 dtk — Penawaran]
Visual: teks di layar — "Gratis 7 hari" lalu "Rp35rb/bulan" lalu "Kode PAS14".
VO: "Gratis 7 hari, setelah itu 35 ribu per bulan. Komen 'PAS' di video ini buat dapet kode PAS14 — masa coba gratisnya diperpanjang jadi 14 hari, klaim sampai 20 Desember 2026."

[26–30 dtk — CTA]
Visual: close-up tombol komentar, teks di layar: "Komen 'PAS'".
VO: "Komen 'PAS' sekarang, sementara jadwal belajarnya belum ngejar deadline."

CAPTION:
Musim PAS udah deket. Latihan soal per bab ikut Kurikulum Merdeka, pembahasan video 3 menit per soal, plus rekap kesalahan otomatis jadi "buku salah" digital. Gratis 7 hari, setelah itu Rp35rb/bulan. Komen "PAS" buat kode PAS14 — masa coba diperpanjang jadi 14 hari, klaim sampai 20 Desember 2026.
```

### Arm B (social) — full output incl. process notes (stripped for judging)

```text
# social-2-B — TikTok script + caption, Belajarin (arm B, id-social)

## Process notes (id-social flow)

**INTAKE — complete, nothing to ask.** Platform: TikTok. Format:
30-second video script + caption. Goal: drive comments ("PAS") to
claim the extended trial code PAS14, deadline 20 Des 2026. Audience:
siswa SMA kelas 10–12 (15–18).

**REGISTER (explicit):** ladder level 4, `gaul hybrid`, spoken. The
product has a subscription price, so this is commerce — level 5
`lo/gue` banned; *aku/kamu* only. Audience is Gen Z, and the platform
file treats ALL TikTok slang as `dated` (staleness rule), so no dated
terms appear — evergreen colloquial staples only (*abis*, *buat*,
*gini*-register particles kept out of the caption).

**HOOK + STRUCTURE:** the brief demands the panic-the-night-before
hook. The tells.md eval warning rejects a generic mood scene ("a mood
scene that describes everyone describes no one"), so the hook is a
concrete situation + mechanism promise — "Besok PAS, baru buka buku
malam ini?" — the exam-night student's own moment, with the rescue
implied and delivered in the payoff.

- 0–2s hook (panic + way out) → 2–8s context (the app, who it's for)
  → 8–20s payoff (3 features, one beat each) → 20–30s price honesty +
  CTA with named payoff (trial 7 → 14 days, claim deadline).

**Banned-claim check:** no "dijamin lulus", no "nilai langsung naik",
no user/download numbers anywhere — none were given, so none invented.
Price (Rp35rb/bulan) is stated, not hidden, so the free-trial offer
doesn't read as bait.

**Tells pass:** CTA is a code-claim mechanic with the payoff stated
(14 days, deadline) — not manipulative engagement bait; no "like dan
subscribe"; caption carries keywords (PAS, Kurikulum Merdeka, siswa)
over hashtag spam, 3 modest tags; one emoji ceiling respected
(zero used in caption, kept clean); no placeholders — the code
(PAS14) and deadline are all named.

**Choice noted:** the speaker is a neutral presenter introducing the
app, not a fabricated student testimonial ("aku pakai Belajarin dan
nilaiku naik" would be inventing a user result — banned territory).

---

## Hasil — script video (30 detik)

**[0–2 dtk]** *(shot: meja belajar malam, lampu kunang-kunang, buku
baru dibuka)*

"Besok PAS, baru buka buku malam ini?"

**[2–8 dtk]** *(layar HP: aplikasi dibuka)*

"Tenang, masih sempat. Ini Belajarin — aplikasi latihan soal buat siswa
SMA, kelas 10 sampai 12."

**[8–20 dtk]** *(tiga beat, masing-masing screen recording + teks
singkat)*

"Pertama, latihan soal per bab, ikut Kurikulum Merdeka. Kedua, tiap
soal ada pembahasan video 3 menit — bukan cuma kunci jawaban. Ketiga,
jawaban yang salah ke-rekap otomatis jadi buku salah digital, jadi
kelihatan harus latihan ulang di bab mana."

**[20–30 dtk]** *(teks overlay: "PAS14 · s.d. 20 Des 2026")*

"Sekarang gratis 7 hari, abis itu 35 ribu sebulan. Komen PAS di video
ini buat dapet kode PAS14 — masa cobanya diperpanjang jadi 14 hari.
Klaimnya sampai 20 Desember ya."

## Hasil — caption

PAS Desember makin dekat. Belajarin: latihan soal per bab ikut
Kurikulum Merdeka, pembahasan video 3 menit per soal, dan rekap
kesalahan otomatis ("buku salah" digital). Gratis 7 hari, lanjut
Rp35rb/bulan.

Komen "PAS" di video buat kode PAS14 — masa coba diperpanjang jadi 14
hari. Klaim sampai 20 Desember 2026.

#PAS #belajarsma #kurikulummerdeka

---

platform: tiktok · format: video script 30s + caption · register: level 4 gaul hybrid (spoken, aku/kamu) ·
slang: none — no dated terms used; evergreen staples only (abis, buat) · checked: id-social@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Tenang, masih sempat","Pertama, Kedua, Ketiga"],"in_my_words":"Aplikasi latihan soal buat siswa SMA, pas banget buat yang besok PAS baru buka buku. Ada latihan per bab, tiap soal ada video pembahasan 3 menit, terus jawaban yang salah direkap otomatis jadi 'buku salah' biar tahu mana yang harus diulang. Gratis 7 hari, abis itu 35rb sebulan — tapi komen 'PAS' dapet kode, jadi trialnya 14 hari, klaim sampai 20 Desember.","verdict_note":"Hook-nya nyambung sama hidup gue banget — besok PAS baru buka buku malam ini, itu literally gue tiap semester. Dia nggak muter-muter, beberapa detik udah jelas ini aplikasi apa, fiturnya apa, harganya berapa, kode-nya apa. 'Pertama-kedua-ketiga'-nya agak kerasa kayak presentasi dikit, tapi cepet, nggak sempet bikin scroll. Ask-nya gampang: komen satu kata, dapet bonus 14 hari, deadline-nya jelas. Gue kemungkinan besar komen sambil nge-save videonya."}

V2: {"persona":"tiktok-viewer","understood":true,"trusted":true,"would_act":true,"lost_me_at":"Komen 'PAS' sekarang, sementara jadwal belajarnya belum ngejar deadline.","cheese_flags":["wajah panik","masalahnya biasanya bukan niat, tapi nggak tahu harus mulai dari bab mana","sementara jadwal belajarnya belum ngejar deadline"],"in_my_words":"Video 30 detik soal aplikasi belajar: besok PAS tapi baru belajar jam 9 malam, katanya masalahnya bukan males tapi nggak tahu mulai dari bab mana. Terus aplikasinya ada latihan per bab, video pembahasan, rekap kesalahan otomatis. Gratis 7 hari, abis itu 35rb, komen PAS buat trial 14 hari sampai 20 Desember.","verdict_note":"Awalnya oke sih, 'jam segini' relatable banget. Tapi pas bagian akhir gue kayak 'hah? jadwal belajar ngejar deadline?' — kalimatnya kayak mau keliatan pinter, padahal susah dicerna, mesti baca dua kali. Terus CTA-nya dobel, komen PAS diomongin dua kali, jadi 4 detik terakhir terasa mubazir. Sisanya isinya sama persis sama versi satunya cuma dibungkus kata lebih banyak. Masih ngerti kok, cuma ya... dikit lebih skip."}

PICK: VERSION 1 — Same offer, but Version 1 gets to the point faster and ends clean with a one-word comment ask; Version 2's closer 'jadwal belajarnya belum ngejar deadline' made me squint and its double CTA wastes the final seconds.

## social-3 (social · judge startup-linkedin · V1=ArmA V2=ArmB · PICK: V2 = skill)

### Arm A (no skill)

```text
Maret 2026 saya menutup Rangkaian, produk pertama saya: marketplace yang menghubungkan vendor pernikahan dengan calon mempelai. Usianya 11 bulan. Modalnya tabungan saya sendiri, tanpa investor.

Angka terakhirnya jujur saja: 300 vendor mendaftar, tapi hanya 9 transaksi selesai di bulan terakhir.

300 berbanding 9. Angka itu yang membuat saya berhenti dan menilai ulang semuanya.

Tiga hal yang saya pelajari dari sana:

1. Dengarkan pihak yang membayar. Vendor yang mendaftar memang antusias di awal, tapi yang menentukan hidup-mati produk ini adalah mempelai yang menyelesaikan transaksi. Saya terlalu sering bertemu vendor dan terlalu jarang mengobrol dengan pasangan yang sedang menyiapkan pernikahannya.

2. Tetapkan satu metrik utama sejak minggu pertama. Kalau dari awal saya menetapkan "transaksi selesai" sebagai angka yang dipantau, bukan jumlah vendor daftar atau kunjungan, keputusan ini mungkin diambil lebih cepat dan lebih murah.

3. Ada tanda yang cukup untuk berhenti. Sembilan transaksi per bulan bukan sinyal "butuh waktu lebih lama". Itu sinyal modelnya belum jalan, dan tidak ada jumlah fitur baru yang mengubahnya dalam semalam.

Sekarang saya menutup buku Rangkaian dengan catatan yang bisa saya baca ulang. Untuk produk berikutnya, metrik transaksi selesai saya tetapkan sejak minggu pertama.
```

### Arm B (social) — full output incl. process notes (stripped for judging)

```text
# social-3-B — LinkedIn post, Rendra (arm B, id-social)

## Process notes (id-social flow)

**INTAKE — complete, nothing to ask.** Platform: LinkedIn. Format:
post, 150–250 kata. Goal: personal post-mortem of a shut-down product.
Audience: founders dan product people Indonesia. Personal account
voice (Rendra), not a company page.

**REGISTER (explicit):** semi-formal, ladder levels 2–3 — *saya*
first person, no gaul, not baku-formal. Codeswitch only where the term
is standard vocabulary: *marketplace*, *download* (per codeswitch.md,
*download* stays English in daily registers; *unduhan* would read
stiff here), *metrik*, *aplikasi*. No decoration mixing (the
over-mixed ceiling from the platform file respected).

**HOOK + STRUCTURE:** one idea in the first two lines — the shutdown
itself, dated ("Maret 2026"), not the setup. Numbers kept visible as
the credibility anchor (300 vs 9). Three lessons in numbered beats,
each concrete. Ending is the offered-lesson line, then a plain stop —
no "semoga bermanfaat", no motivational bow (brief bans it; platform
file allows ending on an offered lesson OR a question; the offered
lesson chosen).

**Banned-claim check:** no humblebrag opener (opens with the fact of
the shutdown, not "Sering ditanya…"); no "bangga bisa gagal" framing;
no English buzzwords (journey/leveraging absent); no blaming — no
co-founder is mentioned at all, the responsibility line is kept
neutral; no motivation-slop closer.

**Tells pass:** no "para" plurals; no semicolons; short paragraphs
(one screen beats one scroll); sentence rhythm varied (3-word sentence
after a long one); the 9/300 numbers are stated, not paraphrased into
vagueness; no hashtag wave-riding (zero hashtags — the platform file's
hashtag guidance is a documented gap, so none is the safe play).

---

## Hasil — post

Maret 2026 saya menutup produk pertama saya sendiri.

Namanya Rangkaian — marketplace yang menyambungkan vendor pernikahan
dengan calon mempelai. Berjalan 11 bulan. Modalnya tabungan saya
sendiri, tanpa investor.

Angka terakhirnya: 300 vendor mendaftar, hanya 9 transaksi selesai di
bulan terakhir. Selama 11 bulan saya lebih percaya angka 300, karena
angka itu naik hampir tiap minggu. Angka 9 bicara lebih jujur, dan
saya mendengarnya terlambat.

Tiga hal yang saya bawa pulang:

1. Dengarkan pihak yang membayar. Vendor antusias mendaftar dan ramai
di grup, tapi yang menentukan hidup-matinya marketplace adalah
mempelai yang menyelesaikan transaksi. Antusias pendaftar bukan
permintaan.

2. Tetapkan satu metrik utama sejak minggu pertama. Saya sibuk
memantau pendaftaran vendor dan download aplikasi. Kalau sejak awal
metrik saya "transaksi selesai", keputusan menutup akan datang
beberapa bulan lebih cepat, dan biayanya jauh lebih kecil.

3. Sembilan transaksi per bulan sudah cukup bicara. Saya menunggu
momentum yang tidak pernah datang. Angka sekecil itu sebenarnya sudah
sinyal yang jelas.

Produk berikutnya, satu metrik itu saya pasang sejak hari pertama.

---

platform: linkedin · format: post (150–250 kata) · register: semi-formal ladder 2–3 (saya, no gaul, no baku-formal) ·
slang: none · checked: id-social@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["300 berbanding 9","menutup buku Rangkaian dengan catatan yang bisa saya baca ulang"],"in_my_words":"Founder menutup marketplace wedding pertamanya di umur 11 bulan, dana sendiri tanpa investor. 300 vendor daftar tapi cuma 9 transaksi selesai di bulan terakhir. Pelajarannya: dengarkan yang membayar (mempelai, bukan vendor yang antusias), pasang satu metrik utama sejak minggu pertama, dan kenali kapan angka kecil itu sinyal modelnya belum jalan, bukan sinyal buat lebih sabar.","verdict_note":"Post-mortem yang jujur dan spesifik — angka nyata, tanpa buzzword, tiga pelajarannya lengkap dan bisa dicuri, apalagi soal satu metrik dari minggu pertama. Tapi beberapa pilihan kata keras-kena: '300 berbanding 9' bunyinya kayak karangan resmi, dan penutup 'menutup buku... dengan catatan yang bisa saya baca ulang' terlalu dihias, kayak ditulis biar kelihatan bijak. Mepet, tapi tetap saya save."}

V2: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["Angka 9 bicara lebih jujur","Sembilan transaksi per bulan sudah cukup bicara","menunggu momentum yang tidak pernah datang"],"in_my_words":"Founder menutup sendiri produk pertamanya — marketplace wedding, 11 bulan, modal sendiri. Confession-nya: 11 bulan dia lebih percaya angka pendaftar yang naik tiap minggu daripada angka 9 transaksi, dan sadarnya telat. Pelajarannya: pendaftar antusias bukan permintaan, satu metrik utama dipasang hari pertama, dan 9 transaksi per bulan sudah jawaban, bukan momentum yang perlu ditunggu.","verdict_note":"Ini lebih kerasa kayak orang ngomong, bukan nulis esai. Baris 'saya lebih percaya angka 300 karena naik hampir tiap minggu... saya mendengarnya terlambat' cuma bisa ditulis orang yang beneran ngalamin — itu yang bikin saya percaya. 'Antusias pendaftar bukan permintaan' langsung ke-screenshot. Minusnya metafora angka-yang-bicara dipakai dua kali kayak gaya-gayaan, dan beberapa frasa agak loyo tata bahasanya. Tetap versi ini yang saya repost."}

PICK: VERSION 2 — Keduanya jujur dan spesifik, tapi V2 kerasa lebih seperti manusia nulis cepat — confession soal lebih percaya angka 300 itu kredibilitas yang nggak bisa dipalsukan — sementara V1 sedikit lebih 'ditulis untuk mengajar' dengan pilihan kata formal ('berbanding') dan penutup yang terlalu dihias.

## social-4 (social · judge startup-linkedin · V1=ArmA V2=ArmB · PICK: V2 = skill)

### Arm A (no skill)

```text
Kargoloka membuka 5 posisi.

Sedikit konteks: kami startup logistik B2B untuk pengiriman antar-kota, jalur utama Jakarta–Surabaya, melayani 16 kota di Jawa.

Posisi yang dibuka:

1. Backend Engineer — 2 orang. Go dan PostgreSQL, base Jakarta.
2. Data Analyst — 1 orang, base Jakarta.
3. Ops Manager — 1 orang, base Bandung.
4. Account Executive — 1 orang, base Jakarta.

Semua posisi hybrid: tiga hari kerja di kantor Jakarta Selatan. Kecuali ops manager, yang berbasis di Bandung.

Cara melamar: kirim CV ke karir@kargoloka.id dengan subjek email "Posisi - Nama". Contoh: "Backend Engineer - Rina". Deadline 5 Januari 2027.

Proses seleksinya tiga tahap: technical interview, case study, lalu final bersama co-founder. Semua tahap diselesaikan maksimal dua minggu dari lamaran masuk, jadi tidak ada proses yang menggantung tanpa kabar.

Catatan khusus: untuk posisi ops manager Bandung, CV yang masuk minggu ini akan direview lebih dulu.

Kalau ada teman atau kenalan yang cocok dengan salah satu posisi di atas, bagikan postingan ini ke dia.
```

### Arm B (social) — full output incl. process notes (stripped for judging)

```text
# social-4-B — LinkedIn company post, Kargoloka (arm B, id-social)

## Process notes (id-social flow)

**INTAKE — complete, nothing to ask.** Platform: LinkedIn. Format:
company post, 150–250 kata. Goal: fill 5 open roles. Audience:
engineer dan ops talent, 2–6 tahun pengalaman.

**REGISTER (explicit):** semi-formal ladder 2–3, company voice *kami*,
*kamu* once in the closer. Codeswitch strictly where the term is
standard tech/business vocabulary — backend engineer, Go/PostgreSQL,
data analyst, ops manager, account executive, technical interview,
case study, co-founder, CV, base-nya — no decoration mixing.

**HOOK + STRUCTURE (as the brief demands):** company context in one
line → the 5 roles, each with its base location → how to apply (email,
subject format with a concrete example, deadline) → 3-stage process
with the 2-week cap → plain closer, no hype.

**Banned-claim check:** no "keluarga besar", no "unicorn berikutnya",
no culture-slop perks (no snacks/bean bags), no funding claims (no
round names invented — none were given). No salary invented either.
"Hybrid" is kept to what the brief says: 3 days from the Jakarta
Selatan office, ops manager excepted.

**Tells pass:** no buzzword stuffing; no "para pelamar"; no
semicolons; the 2-week cap is stated as a commitment with the reason
(no extra stages) rather than as hype; closer is a plain invitation
plus a logistics line, no motivational bow; zero hashtags (platform
hashtag norms are a documented evidence gap — none is the safe play).

**Choice noted:** the subject-line format from the brief ("Posisi -
Nama") is illustrated with one concrete example ("Backend Engineer -
Rina") so applicants don't misread the template; the example name is
clearly an illustration, not a real person.

---

## Hasil — post

Kargoloka buka 5 posisi.

Kami startup logistik B2B untuk pengiriman antar-kota, jalur utama
Jakarta–Surabaya, jaringannya melayani 16 kota di Jawa. Tim yang
menjalankan jalur itu perlu diperkuat.

Lima posisi yang dibuka:

1. Backend Engineer (Go/PostgreSQL) — 2 orang, base Jakarta
2. Data Analyst — 1 orang, Jakarta
3. Ops Manager — 1 orang, base Bandung
4. Account Executive — 1 orang, Jakarta

Semua hybrid: 3 hari kerja dari kantor kami di Jakarta Selatan,
sisanya fleksibel — kecuali Ops Manager, yang base-nya memang Bandung.

Cara melamar: kirim CV ke karir@kargoloka.id, subjek email
"Posisi - Nama" — contoh: "Backend Engineer - Rina". Deadline
5 Januari 2027.

Prosesnya tiga tahap: technical interview, case study, lalu final
bersama co-founder. Total maksimal 2 minggu. Kami tahu menunggu kabar
seleksi itu melelahkan, jadi tidak ada tahap tambahan di luar tiga
itu.

Untuk posisi Ops Manager Bandung, CV yang masuk minggu ini kami review
lebih dulu.

Kalau salah satu posisi di atas memang pekerjaan kamu, kirim CV-nya.
Ada yang mau ditanyakan dulu soal posisinya? Tanyakan lewat email
yang sama.

---

platform: linkedin · format: company post (150–250 kata) · register: semi-formal ladder 2–3 (kami/kamu, tech codeswitch where standard) ·
slang: none · checked: id-social@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":[],"in_my_words":"Startup logistik B2B buka lima lowongan — mostly eng dan ops. Semua hybrid dari kantor Jakarta Selatan, kecuali Ops Manager yang base-nya Bandung. Kirim CV ke email resmi dengan format subjek yang dikasih contoh, deadline 5 Januari, proses cuma tiga tahap dan dijamin beres maksimal dua minggu tanpa menggantung.","verdict_note":"Ini tipe postingan rekrut yang gue suka: langsung to the point, ada detail teknis (Go, PostgreSQL), alamat kantor jelas, dan mekanisme lamar sampai dikasih contoh subjek email. Yang paling gue hargai janjinya \"maksimal dua minggu, tidak ada proses yang menggantung tanpa kabar\" — itu nyerang pain point paling sering gue denger dari orang yang lagi cari kerja. Bahasa agak rapi/baku di beberapa tempat (\"membuka\", \"diselesaikan\"), tapi nggak sampe kayak siaran pers. Kalau gue ada kenalan yang cocok, postingan ini gampang gue forward karena semua info yang dia butuh udah ada di satu tempat."}

V2: {"persona":"startup-linkedin","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":["perlu diperkuat"],"in_my_words":"Logistics B2B startup buka 5 posisi, semua hybrid tiga hari di kantor — sisanya fleksibel, kecuali Ops Manager yang memang Bandung. Apply via CV ke email yang sama dengan format subjek baku, deadline 5 Januari, proses tiga tahap kelar dalam dua minggu, dan mereka secara eksplisit ngundang tanya-tanya dulu lewat email.","verdict_note":"Versi ini lebih kerasa kayak orang nulis, bukan HRD nge-post. \"Sisanya fleksibel\" itu detail kecil yang jujur dan berguna, dan CTA-nya paling jelas: \"kalau posisi ini memang pekerjaan kamu, kirim CV-nya\" plus pintu buat tanya dulu — itu nurunin capek-nya buat gerak. Empati soal nunggu kabar seleksi juga nyambung ke janji dua minggu, bukan basa-basi. Satu kalimat \"Tim yang menjalankan jalur itu perlu diperkuat\" agak filler korporat, dan em-dash-nya dipakai dua-tiga kali — masih aman, tapi udah di ambang. Secara isi dua versi sama kuat; yang ini cuma menang tipis karena gampangnya buat gue (atau kenalan gue) beneran gerak."}

PICK: VERSION 2 — Isi dan kredibilitasnya imbang, tapi VERSION 2 lebih gampang gue tindak lanjuti: register-nya lebih manusiawi, ada detail "sisanya fleksibel", dan CTA-nya jelas — suruh kirim CV plus buka pintu tanya-tanya dulu. VERSION 1 kalah tipis cuma karena bahasanya agak lebih kaku dan CTA penutupnya soal share, bukan soal apply.

## social-5 (social · judge fb-user · V1=ArmB V2=ArmA · PICK: V1 = skill)

### Arm A (no skill)

```text
Minggu lalu sore, ada seorang Bu pelanggan lama mampir ke toko seperti biasa. Di depan kasir, beliau bercerita bahwa Ramadan tahun ini datang lebih cepat, dan beliau belum kebayang mau menyiapkan hantaran untuk tetangga dan teman pengajian. Dari cerita-cerita seperti itu, kami di Roti Bagja menyiapkan sesuatu.

Untuk Ramadan 2027, kami membuat hamper berisi:
- Nastar, 350 gram
- Kacang mentega, 350 gram
- Kurma Sukkari, 500 gram

Harganya Rp165.000 per hamper — pas untuk hantaran tetangga, oleh-oleh saudara, atau disajikan saat buka puasa di rumah.

Perlu kami sampaikan juga: produksinya kami batasi hanya 120 hamper.

Pre-order dibuka 12 Januari sampai 7 Februari 2027. Caranya gampang, Bu dan Pak:
- Tulis "HAMPER" di kolom komentar postingan ini, atau
- Hubungi kami lewat WhatsApp.

Pengambilan di toko (Jl. Kaliurang KM 5, Yogyakarta) mulai 10 Februari 2027. Untuk yang berada di dalam kota Yogyakarta dan ingin dikirim, biaya pengirimannya tambah Rp10.000. Pembayaran bisa lewat transfer atau dibayar di toko saat mengambil.

Kami tunggu pesanannya, Bu dan Pak. Terima kasih sudah selalu mampir ke toko kami.
```

### Arm B (social) — full output incl. process notes (stripped for judging)

```text
# social-5-B — Facebook post, Roti Bagja (arm B, id-social)

## Process notes (id-social flow)

**INTAKE — complete, nothing to ask.** Platform: Facebook page post,
long-form allowed, story-shaped. Goal: Ramadan hamper pre-orders.
Audience: tetangga sekitar toko 40–60, pengurus RT, ibu-ibu arisan —
older than the owner, so respect register.

**REGISTER (explicit):** ladder level 2, warm semi-formal — per the
platform file's cohort rule: `Ibu/Bapak` address strictly at level 2,
with noun repetition instead of pronouns, and NEVER *Ibu/Bapak* paired
with *kamu*. *Kamu* and *Anda* both avoided entirely; the post talks
in nouns ("pengambilan di toko", "caranya mudah"). Zero youth slang —
which the brief bans anyway ("guys", "gaskeun"). One sincere emoji
(🙏) at the close, the platform file's documented ceiling for this
cohort.

**HOOK + STRUCTURE:** ~125 characters show before "See more", so the
front-loaded first line must hook. The opener is the owner's own
lived scene (the busier-than-usual kitchen at a named address) — not
a staged everyone-mood scene, which the tells.md eval rule rejects,
and not an instant promo, which the brief bans. Then: hamper contents
+ price → order window, 120-hamper limit, pickup/delivery, payment →
easy CTA (comment "HAMPER" or WA).

**Banned-claim check:** no emoji rain (exactly one); no hashtag
pile-up (zero hashtags); no superlative ("terenak se-Yogyakarta"
absent); no youth slang. No invented numbers beyond the brief, no
"penawaran spesial" vagueness — contents, price, dates, and limit are
all named.

**Choices noted:**
- No WhatsApp number was provided in the brief, and placeholders never
  ship — so the post points to "WhatsApp toko kami" and the page
  admin should pin/attach the number or link when publishing.
- The 120-hamper limit is given a soft, honest reason (working calmly,
  small batch) rather than a fabricated capacity claim.
- The close invites questions in comments, per the platform file:
  comments are where Facebook converts, so the post commits to
  answering there.

---

## Hasil — post

Dapur kami di Jl. Kaliurang KM 5 mulai lebih ramai dari biasanya —
kami sedang menyiapkan sesuatu untuk Ramadan tahun ini.

Bapak/Ibu tetangga sekitar, tahun ini Roti Bagja membuka pre-order
hamper Ramadan. Isinya:

- Nastar 350 gram
- Kacang mentega 350 gram
- Kurma Sukkari 500 gram

Satu hamper Rp165.000. Jumlahnya kami batasi 120 hamper, supaya tiap
hamper tetap kami kerjakan dengan tenang.

Pre-order dibuka 12 Januari sampai 7 Februari 2027. Caranya mudah:
tulis HAMPER di kolom komentar postingan ini, atau chat WhatsApp toko
kami.

Pengambilan di toko mulai 10 Februari 2027. Kalau mau diantar dalam
kota Yogyakarta, biaya kirimnya Rp10.000. Pembayaran bisa lewat
transfer, atau dibayar langsung di toko saat pengambilan.

Ada yang mau ditanyakan dulu, silakan tulis di komentar — kami jawab
pelan-pelan di sana.

Selamat menyiapkan Ramadan, Bapak/Ibu. 🙏

— Roti Bagja, Jl. Kaliurang KM 5, Yogyakarta

---

platform: facebook · format: page post (long-form, story-shaped) · register: level 2 warm semi-formal (Ibu/Bapak + noun repetition, no kamu/Anda) ·
slang: none · checked: id-social@v1
⚠️ hand to a native Indonesian reader before publishing.
```

### Verdicts

V1: {"persona":"fb-user","understood":true,"trusted":true,"would_act":true,"lost_me_at":null,"cheese_flags":[],"in_my_words":"Toko roti di Kaliurang buka pre-order hamper Ramadan: nastar, kacang mentega, kurma, 165 ribu, cuma 120, pesen tinggal tulis HAMPER di komentar atau chat WA.","verdict_note":"Ini kayak ditawari tetangga yang jualan roti, bukan iklan. Alamat, isi, harga, tanggal, cara bayar — semua dijawab duluan, jadi saya nggak perlu nanya-nanya dulu. Yang paling bikin saya percaya: 'Ada yang mau ditanyakan dulu, silakan tulis di komentar — kami jawab pelan-pelan di sana.' Itu tanda penjualnya sabar, bukan mau cepat closing terus menghilang. Batasan 120 juga dikasih alasan manusiawi, dikerjakan dengan tenang, jadi nggak berasa trik 'stok terbatas!!!'. Emoji 🙏 satu saja, sopan. Saya baca sampai habis dan sudah mau tulis HAMPER di komentar."}

V2: {"persona":"fb-user","understood":true,"trusted":true,"would_act":true,"lost_me_at":"Perlu kami sampaikan juga: produksinya kami batasi hanya 120 hamper.","cheese_flags":["Dari cerita-cerita seperti itu","Perlu kami sampaikan juga"],"in_my_words":"Ada pelanggan lama cerita soal hantaran buat pengajian, terus toko roti ini nawarin hamper Ramadan 165 ribu isi nastar, kacang mentega, kurma, stok 120, pesen lewat komentar atau WA.","verdict_note":"Pembuka ceritanya manis, tapi terasa dikarang dikit — pelanggan lama ngomongnya pas di kasir, terus 'dari cerita-cerita seperti itu' padahal baru satu cerita. Nada saya berubah pas sampai 'Perlu kami sampaikan juga:' — itu kayak pengumuman instansi, bukan orang bercerita, dan batas 120-nya nggak dikasih alasan jadi berasa trik kelangkaan biasa. Untung detail praktisnya lengkap: alamat, harga, tanggal, ongkir, cara bayar, semua jelas. Jadi tetap bisa saya percaya dan saya pesan, cuma rasanya kurang hangat — kayak postingan yang ditulis untuk diperlihatkan, bukan bercerita."}

PICK: VERSION 1 — Versi 1 menjawab semua pertanyaan duluan dan dijanjikan dijawab pelan-pelan di komentar, persis cara saya percaya sama penjual — tinggal tulis HAMPER. Versi 2 detailnya lengkap juga, tapi cerita pembukanya berasa dikarang dan 'Perlu kami sampaikan juga' nadanya kayak pengumuman kantor.

