<div align="center">

# id-skills

**Skill agent yang bikin AI menulis bahasa Indonesia seperti orang, bukan seperti buku pelajaran.**

Tujuh skill untuk Claude Code dan agent apa pun yang punya folder skill:
copy pemasaran, terjemahan, artikel panjang, konten media sosial,
merapikan teks yang sudah ada, plus tes buta yang menjaga semuanya jujur.

**7 skill · 17/25 menang di tes buta · hasil 2026-12-08 · lisensi MIT**

[Arti angkanya](#hasil-eval)

[English](README.md) · **Bahasa Indonesia**

</div>

## Masalahnya

Minta model AI umum menulis bahasa Indonesia, hasilnya punya aksen yang
gampang dikenali: baku kaku seperti buku pelajaran, gaya bahasa Inggris
yang dibawa mentah-mentah, semangat berlebihan, dan "Anda" di tempat yang
seharusnya "Kak". Pembeli sadar dalam satu baris. Ini pasangan asli dari
eval, model yang sama untuk keduanya:

| Tanpa skill | Dengan `id-copy` |
|---|---|
| "Kuota terbatas, siapa cepat dia dapat. Yuk amankan slotnya sekarang, Kak!" | "Halo Kak 😊 Dapur Tante Yuli buka pre-order paket makan siang mingguan nih." … "Mau ikutan minggu depan? Balas pesan ini aja." |

Pembaca yang menilainya, berperan sebagai pembeli WhatsApp: *"VERSION 2
reads like a real person chatting on WhatsApp — short, particles, price and
deadline stated, and an easy question to reply to"*.

## Daftar skill

**Skill** itu folder kecil berisi instruksi yang dibuka agent hanya saat
tugasnya memang butuh. Di repo ini, tiap skill terdiri dari satu router
pendek plus beberapa file komponen.

| Skill | Dipakai saat kamu butuh… | Tes buta |
|---|---|---|
| [`id-copy`](id-copy/SKILL.md) | Copy pemasaran Indonesia: halaman produk, caption, broadcast chat | **5/5** |
| [`id-social`](id-social/SKILL.md) | Script TikTok, post LinkedIn, post Facebook | **5/5** |
| [`id-translate`](id-translate/SKILL.md) | Inggris → Indonesia yang terasa ditulis, bukan hasil terjemahan | **4/5** |
| [`id-humanizer`](id-humanizer/SKILL.md) | Teks Indonesia kaku dan mesin dibuat manusiawi, suara penulisnya tetap | **2/5** |
| [`id-longform`](id-longform/SKILL.md) | Artikel dan newsletter | **1/5** |
| [`id-reader`](id-reader/SKILL.md) | Pendapat kedua: sejenis pembaca menilai tulisanmu | jadi juri yang lain |
| [`id-bench`](id-bench/SKILL.md) | Tes buta sendiri atas dua versi teks atau lebih | menjalankan tesnya |

Angka itu berasal dari eval lengkap terbaru, dijalankan 2026-12-08.
Sampelnya sedikit dan dua skill nilainya jelek. Detailnya di bawah, yang
kalah ikut dicatat.

## Hasil eval

**Cara tesnya.** Model yang sama menulis tiap sampel dua kali: sekali
dengan instruksi biasa tanpa skill, sekali dengan skill yang dibuka. Lalu
seorang "pembaca" baru, yaitu agent yang memerankan seorang pembaca
Indonesia tertentu, misalnya ibu pembelanja marketplace atau developer,
melihat kedua versi dengan label netral. Urutannya diacak per sampel, dan
pembaca wajib memilih satu. Pembaca tidak tahu versi mana yang memakai
skill.

| Skill | Pembaca memilih versi skill | Kalah di mana |
|---|---|---|
| id-copy | 5 dari 5 | — |
| id-social | 5 dari 5 | — |
| id-translate | 4 dari 5 | placeholder template masih bahasa Inggris |
| id-humanizer | 2 dari 5 | teksnya rapi, tapi suaranya terdengar dibuat-buat |
| id-longform | 1 dari 5 | pengumuman kejujuran, kalimat janggal, jalur aksi kabur |
| **Total** | **17 dari 25** | |

Tiap skill hanya lima sampel, jadi angka ini menunjukkan arah, bukan
bukti. Para pembacanya agent AI yang memerankan tipe pembaca, bukan
manusia. Semua hasil, semua verdict, dan urutan yang dipakai disimpan
utuh: [`loop10-results.md`](eval/verdicts/loop10-results.md) ·
[`loop10-arms.md`](eval/verdicts/loop10-arms.md).

### id-copy — 5/5

| Tanpa | Dengan |
|---|---|
| "Kuota terbatas, siapa cepat dia dapat. Yuk amankan slotnya sekarang, Kak!" | "Pre-order ditutup tiap Jumat ya, Kak. Mau ikutan minggu depan? Balas pesan ini aja." |

Tekanannya pindah dari kuota rekaan ke tenggat Jumat yang sungguhan.
→ [`id-copy-before-after.md`](eval/before-after/id-copy-before-after.md)

### id-social — 5/5

Script TikTok untuk aplikasi belajar jelang ujian. Dua kalimat pembukanya
hampir sama. Bedanya ada di penutup.

| | Tanpa | Dengan |
|---|---|---|
| Kalimat pembuka | "Besok PAS dan baru buka buku jam segini?" | "Besok PAS, baru buka buku malam ini?" |
| Kalimat penutup | "Komen 'PAS' sekarang, sementara jadwal belajarnya belum ngejar deadline." | "Komen PAS di video ini buat dapet kode PAS14 — masa cobanya diperpanjang jadi 14 hari." |

Kata pembacanya: *"Version 1 gets to the point faster and ends clean with a
one-word comment ask"*. Soal kalimat penutup versi tanpa skill: *"made me
squint"*.
→ [`id-social-before-after.md`](eval/before-after/id-social-before-after.md)

### id-translate — 4/5

Dokumen quickstart API, dari Inggris ke Indonesia.

| Tanpa | Dengan |
|---|---|
| "Pembayaran sandbox pertama Anda terdiri dari tiga langkah." | "Tiga langkah untuk charge sandbox pertama." |

Developer yang membacanya: *"VERSION 2 baca seperti ditulis dev Indonesia
asli"*. Satu kekalahannya jadi pelajaran sendiri: skill sudah menghangatkan
nadanya, tapi masih menyisakan "Halo [First name]," di sebuah email. Pembaca
yang waspada menganggapnya template massal.
→ [`id-translate-before-after.md`](eval/before-after/id-translate-before-after.md)

### id-humanizer — 2/5

Yang berhasil: celoteh asli si penulis tetap dalam bentuk aslinya —
*"(Bu, helm anaknya jangan lupa dibawa ya. Pak Hendra di pos sudah dua
kali nyimpen helm titipan karena raknya penuh.)"*. Kata pembacanya: *"catatan
helmnya … beneran terasa manusia"*.

Yang tidak berhasil: di tiga sampel, hasil tulisannya rapi, tapi suaranya
terdengar dibuat-buat — *"Versi 2 infonya sama dan lengkap, tapi dingin kayak
pengumuman mading, dan sisi manusiawinya kelihatan disisipkan."*
→ [`id-humanizer-before-after.md`](eval/before-after/id-humanizer-before-after.md)

### id-longform — 1/5

Hasil terlemah, apa adanya. Versi tanpa skill lebih luwes dan lebih konkret
soal langkah berikutnya. Versi skill mengumumkan kejujurannya sendiri —
*"kami tidak akan membungkusnya dengan kata-kata manis"* — dan pembacanya
menghitungnya: *"V2 leans on staged honesty twice"*.
→ [`id-longform-before-after.md`](eval/before-after/id-longform-before-after.md)

### id-reader dan id-bench

`id-reader` adalah paruh juri: satu tipe pembaca membaca sekali, sesuai
perannya, lalu menyebut baris persis yang bikin dia berhenti percaya. Pada
set sampel liar pertama, 4 dari 5 teks berubah nilai setelah ditulis ulang.
`id-bench` adalah disiplin yang sama dalam bentuk alat: label netral, urutan
acak yang dicatat, pilihan wajib, semua disimpan.
→ [`id-reader-before-after.md`](eval/before-after/id-reader-before-after.md) ·
[`id-bench-before-after.md`](eval/before-after/id-bench-before-after.md)

## Cara tes dijalankan

1. **Dua versi, satu model.** Instruksi biasa melawan skill. Tidak ada
   beda lain.
2. **Buang catatan proses.** Catatan proses dan baris tag dari skill
   dibuang, jadi yang dinilai teksnya saja.
3. **Label netral.** Pembaca melihat "VERSION 1" dan "VERSION 2". Versi
   mana yang mana diacak per sampel dan dicatat lebih dulu.
4. **Satu pembaca baru per sampel.** Ia hanya melihat profil pembacanya
   dan kedua versi, lalu wajib memilih satu walau rada seimbang.
5. **Tidak ada ulangan.** Kalah itu temuan soal skill. Dicatat, bukan
   diulang sampai menang.

Prosedur lengkap: [`eval/run.md`](eval/run.md) ·
[`id-bench/references/protocol.md`](id-bench/references/protocol.md)

## Pasang

Salin folder skill ke direktori skill milik agent-mu. Di Claude Code
tempatnya `~/.claude/skills/` atau `.agents/skills/`. Agent lain punya
folder sejenis.

```bash
git clone https://github.com/logikastartup/id-skills.git
cp -r id-skills/id-copy id-skills/id-reader ~/.claude/skills/
```

- Tiap skill menulis bisa berdiri sendiri.
- `id-bench` butuh profil pembaca dari `id-reader`. Salin keduanya.
- File bersama adalah salinan yang versinya tercatat, dengan header
  `copied-from:`. Untuk memperbarui, salin ulang. Jangan diedit langsung.
- Sumbernya ikut: entri kamus KBBI, kampanye nyata, dan slang bertanggal
  ditandai demikian. Yang tanpa sumber diberi label.

## Ronde sebelumnya

| Ronde | Tanggal | Yang ditanyakan | Hasil |
|---|---|---|---|
| Loop 3, 5, 7 | 2026-10-31 | Versi pertama kelima skill | 19/25 untuk skill |
| Loop 7 | 2026-10-31 | Apakah skill berbahasa Indonesia lebih baik, untuk `id-copy`? | 3/3 ya |
| Loop 8 | 2026-10-31 | Pertanyaan yang sama untuk `id-humanizer` | 2/3 tidak |
| Loop 10 | 2026-12-08 | Skill hasil penyempurnaan, sampel baru | 17/25 |

A/B buta pertama di loop 3 memenangkan versi skill dua dari dua. Soal
bahasa instruksi dapat dua jawaban berbeda, jadi skill tetap ditulis dalam
bahasa Inggris dan kedua catatannya diterbitkan:
[`instrlang-ab.md`](eval/verdicts/instrlang-ab.md) ·
[`instrlang-ab-2.md`](eval/verdicts/instrlang-ab-2.md). A/B sebelumnya:
[`ab-test.md`](eval/verdicts/ab-test.md) ·
[`loop7-arms.md`](eval/verdicts/loop7-arms.md) ·
[`results.md`](eval/verdicts/results.md).

## Isi repo

```
id-copy/          copy pemasaran (router + register · tells · codeswitch · platforms)
id-social/        tiktok · linkedin · facebook
id-translate/     EN→ID dengan buku fakta + bank transformasi
id-longform/      artikel dan newsletter (angle · moves · ban-list)
id-humanizer/     bersihkan teks Indonesia apa pun (voice ledger)
id-reader/        protokol verdict + 6 profil pembaca
id-bench/         alat tes buta
eval/             sampel → hasil → verdict → pameran sebelum/sesudah
  loop-10/        run terbaru, dari awal sampai akhir
```

## Status dan batasnya

Dibangun dan dieval mulai 2026-10-31 oleh Bobby Heykal
([timai.id](https://timai.id)) dengan tooling agent. Gambaran saat ini:

- **Kuat untuk copy pendek:** teks produk, broadcast chat, sosial media.
- **Lemah untuk tulisan panjang:** empat dari lima artikel kalah dari model
  biasa. Anggap `id-longform` masih percobaan.
- **Menajamkan, bukan menggantikan telinga penutur asli.** Tiap hasil tetap
  berpesan: serahkan ke pembaca Indonesia sebelum terbit.
- **Slang cepat tua.** Cek tanggal di `codeswitch.md` sebelum percaya
  baris apa pun yang memakai slang.

Ada yang terasa janggal? Buat issue atau pull request. Koreksi masuk ke
repo.

## Lisensi

MIT — salin skill-nya, terbitkan bahasa Indonesia yang lebih baik.
