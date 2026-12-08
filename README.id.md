<div align="center">

# id-skills

**Skill agent yang bikin AI menulis bahasa Indonesia seperti orang, bukan seperti buku pelajaran.**

Tujuh skill untuk Claude Code dan untuk agent apa pun yang punya folder
skill: copy pemasaran, terjemahan, artikel panjang, konten media sosial,
menghilangkan jejak mesin dari teks yang sudah ada, plus tes pembaca buta
yang menjaga skill-skill itu jujur.

**7 skill · 20/25 menang di tes buta menurut dua juri · hasil 2026-12-08 · lisensi MIT**

[Arti angkanya](#hasil-eval)

[English](README.md) · **Bahasa Indonesia**

</div>

## Masalahnya

Suruh model AI umum menulis bahasa Indonesia, dan aksennya langsung
ketahuan: baku kaku seperti buku pelajaran, gaya bahasa Inggris yang
dibawa mentah-mentah, semangat berlebihan, dan "Anda" di tempat yang
kalau penjual bicara jadi "Kak". Pembeli sadar dalam satu baris. Ini
pasangan aslinya dari eval, keduanya dari model yang sama:

| Tanpa skill | Dengan `id-copy` |
|---|---|
| "Kuota terbatas, siapa cepat dia dapat. Yuk amankan slotnya sekarang, Kak!" | "Halo Kak 😊 Dapur Tante Yuli buka pre-order paket makan siang mingguan nih." … "Mau ikutan minggu depan? Balas pesan ini aja." |

Pembaca yang menilainya memerankan pembeli WhatsApp. Katanya: *"VERSION 2
reads like a real person chatting on WhatsApp — short, particles, price and
deadline stated, and an easy question to reply to"*.

## Daftar skill

**Skill** itu folder kecil berisi instruksi. Agent membukanya hanya saat
tugasnya memang butuh. Di repo ini, tiap skill terdiri dari satu router
pendek plus beberapa file komponen.

| Skill | Dipakai saat kamu butuh… | Tes pembaca buta |
|---|---|---|
| [`id-copy`](id-copy/SKILL.md) | Copy pemasaran Indonesia: halaman produk, caption, broadcast chat | **4/5** |
| [`id-social`](id-social/SKILL.md) | Script TikTok, post LinkedIn, post Facebook | **5/5** |
| [`id-translate`](id-translate/SKILL.md) | Inggris → Indonesia yang seperti ditulis langsung, bukan hasil terjemahan | **5/5** |
| [`id-humanizer`](id-humanizer/SKILL.md) | Teks Indonesia kaku dan mesin dibuat manusiawi, suara penulisnya tetap | **3/5** |
| [`id-longform`](id-longform/SKILL.md) | Artikel dan newsletter | **3/5** |
| [`id-reader`](id-reader/SKILL.md) | Pendapat kedua: satu tipe pembaca menilai tulisanmu | jadi juri untuk skill lain |
| [`id-bench`](id-bench/SKILL.md) | Tes A/B buta sendiri atas dua versi teks atau lebih | menjalankan tesnya |

Angka itu berasal dari evaluasi lengkap terbaru, 2026-12-08. Sampelnya
sedikit, dan dua skill masih sering kalah. Detail ada di bawah, termasuk
yang kalah.

## Hasil eval

**Cara tesnya.** Satu model menulis tiap sampel dua kali: sekali dengan
instruksi biasa tanpa skill, sekali dengan skill yang dibuka. Setelah itu
datang "pembaca" baru: agent yang memerankan satu pembaca Indonesia
tertentu, misalnya ibu yang belanja di marketplace atau developer. Ia
melihat kedua versi dengan label netral, urutannya diacak per sampel, dan
wajib memilih satu. Ia tidak tahu versi mana yang memakai skill. Untuk
ronde ini, tiap sampel dinilai dua juri terpisah: GLM-5.4 dan Gemini.

| Skill | GLM-5.4 memilih versi skill | Gemini memilihnya | Kalah di mana |
|---|---|---|---|
| id-copy | 4 dari 5 | 4 dari 5 | di dua sampel kedua juri berbeda pendapat |
| id-social | 5 dari 5 | 5 dari 5 | — |
| id-translate | 5 dari 5 | 5 dari 5 | — |
| id-humanizer | 3 dari 5 | 3 dari 5 | pesan WhatsApp yang hasil tulis ulangnya memakai "Anda" dan baris "Perihal" |
| id-longform | 3 dari 5 | 3 dari 5 | surat kenaikan harga yang terus meminta maaf, dan satu draf yang belum dibersihkan dari catatan penyunting |
| **Total** | **20 dari 25** | **20 dari 25** | |

Kedua juri sepakat di 21 dari 25 pilihan. Tiap skill hanya lima sampel,
jadi angka ini menunjukkan arah, bukan bukti. Pembacanya agent AI yang
memerankan satu tipe pembaca, bukan manusia. Semua arm, semua verdict, dan
urutan yang dipakai disimpan utuh:
[`loop11-results.md`](eval/verdicts/loop11-results.md) ·
[`loop11-arms.md`](eval/verdicts/loop11-arms.md).

### id-copy — 4/5

Caption sandal kulit buatan tangan.

| Tanpa skill | Dengan skill |
|---|---|
| "Drop baru udah ready, bestie! 👡✨" · "Stoknya nggak banyak, siapa cepat dia dapat." | "Sandal kulit handmade, Rp120rb. Rilisan pertama dari Jejak Pagi." · "Minat? Cek link di bio, atau DM aja." |

Kata pembacanya: *"Versi 1 kedengeran kayak orang, bukan template
iklan."*
→ [`id-copy-before-after.md`](eval/before-after/id-copy-before-after.md)

### id-social — 5/5

Post LinkedIn dari seorang data analyst. Kedua pembukanya menyampaikan
hal yang sama, tapi salah satunya lebih lama sampai ke intinya.

| | Tanpa skill | Dengan skill |
|---|---|---|
| Kalimat pembuka | "Satu angka yang tepat mengubah keputusan. Ini ceritanya." | "Satu angka mengubah keputusan di tim kami bulan Oktober: 41%." |
| Kalimat penutup | "Kalau kamu pekerja startup Indonesia yang pernah mengalami hal serupa, share di komentar, ya." | "Angka terakhir apa yang mengubah keputusan di tim kamu?" |

Kata pembacanya: *"VERSION 1 masuk langsung ke angka tanpa build-up 'Ini ceritanya' dan
tanpa CTA dobal di akhir"*
→ [`id-social-before-after.md`](eval/before-after/id-social-before-after.md)

### id-translate — 5/5

Email soal keamanan, diterjemahkan dari bahasa Inggris ke bahasa
Indonesia.

| Tanpa skill | Dengan skill |
|---|---|
| "Halo [First name]," · "two-factor authentication" | "Halo [Nama depan]," · "autentikasi dua faktor" |

Kata pembacanya: *"Versi 2 masih banyak Inggrisnya dan sapaan saja
belum diterjemahkan, jadi saya curiga dan tidak berani ikuti."*
→ [`id-translate-before-after.md`](eval/before-after/id-translate-before-after.md)

### id-humanizer — 3/5

Pengingat perpustakaan yang dikirim lewat WhatsApp. Versi tanpa skill
masih memakai sapaan petugasnya, "Bapak". Versi skill jadi formal.

| Tanpa skill | Dengan skill |
|---|---|
| "Halo Pak Yusuf Hartono (kartu anggota 4512-8893)" | "Perihal: Pengingat jatuh tempo — buku kembali Senin, 14 Desember 2026" |

Kata pembacanya: *"Versi 2 ber-'Perihal' dan 'Anda' sehingga terbaca
seperti blast template"* Kemenangannya dua, keduanya pesan yang lebih
pendek dan suara pengirimnya tetap terasa.
→ [`id-humanizer-before-after.md`](eval/before-after/id-humanizer-before-after.md)

### id-longform — 3/5

Naik dibanding ronde sebelumnya (1/5), dan selevel dengan `id-humanizer`
sebagai skor terendah.
Yang menang, pengumuman aturan booking co-working: pembacanya suka satu
kalimat, *"Lebih baik bingung di portal sekarang, saat WhatsApp masih bisa
membantu"*. Yang kalah, surat perubahan harga: versi skill menulis
*"Kami tidak akan mengatakan ini sudah sempurna"*, dan pembacanya
menyebutnya *"kebanyakan paragraf curhat panjang dan defensif"* Satu
kekalahan lagi berasal dari draf yang sampai ke juri dengan catatan
penyunting masih di dalam teks.
→ [`id-longform-before-after.md`](eval/before-after/id-longform-before-after.md)

### id-reader dan id-bench

`id-reader` adalah bagian yang menilai: satu tipe pembaca membaca sekali,
tetap dalam peran, lalu menyebut kalimat persis yang bikin dia berhenti
percaya. Di set sampel liar pertama, 4 dari 5 teks berubah nilai setelah
ditulis ulang. `id-bench` adalah disiplin yang sama dalam bentuk alat:
label netral, urutan acak yang dicatat, pilihan wajib, semuanya
disimpan.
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

Salin folder skill ke folder skill milik agent-mu. Di Claude Code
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
| Loop 7 | 2026-10-31 | Apakah skill yang ditulis dalam bahasa Indonesia lebih baik, untuk `id-copy`? | 3/3 ya |
| Loop 8 | 2026-10-31 | Pertanyaan yang sama untuk `id-humanizer` | 2/3 tidak |
| Loop 10 | 2026-12-08 | Skill hasil penyempurnaan, sampel baru, satu juri | 17/25 |
| Loop 11 | 2026-12-08 | Skill yang sama, sampel baru, dua juri (GLM-5.4 + Gemini) | 20/25 menurut keduanya |

A/B buta pertama di loop 3 memenangkan versi skill dua dari dua.
Pertanyaan soal bahasa instruksi mendapat dua jawaban berbeda, jadi skill
tetap ditulis dalam bahasa Inggris dan kedua catatannya diterbitkan:
[`instrlang-ab.md`](eval/verdicts/instrlang-ab.md) ·
[`instrlang-ab-2.md`](eval/verdicts/instrlang-ab-2.md). A/B sebelumnya:
[`ab-test.md`](eval/verdicts/ab-test.md) ·
[`loop7-arms.md`](eval/verdicts/loop7-arms.md) ·
[`results.md`](eval/verdicts/results.md).

## Isi repo

```
id-copy/          copy pemasaran (router + register · tells · codeswitch · platforms)
id-social/        tiktok · linkedin · facebook
id-translate/     EN→ID dengan daftar fakta + bank transformasi
id-longform/      artikel dan newsletter (angle · moves · ban-list)
id-humanizer/     bersihkan jejak mesin dari teks Indonesia apa pun (voice ledger)
id-reader/        protokol verdict + 6 profil pembaca
id-bench/         alat tes A/B buta
eval/             sampel → arm → verdict → pameran sebelum/sesudah
  loop-10/        run sebelumnya, dari awal sampai akhir
  loop-11/        run terbaru, dua juri, dari awal sampai akhir
```

## Status dan batasnya

Dibangun dan dieval mulai 2026-10-31 oleh Bobby Heykal
([timai.id](https://timai.id)) dengan tooling agent. Gambaran saat ini:

- **Kuat untuk copy pendek:** teks produk, broadcast chat, sosial media.
- **Paling lemah untuk tulisan panjang dan untuk menulis ulang dengan suara
  baru:** dua dari lima artikel dan dua dari lima tulisan ulang kalah dari
  model biasa (`id-longform` dan `id-humanizer`, keduanya 3/5).
  `id-longform` adalah yang paling perlu kamu periksa sebelum terbit.
- **Menajamkan, bukan menggantikan telinga penutur asli.** Tiap hasil tetap
  berpesan: serahkan ke pembaca Indonesia sebelum terbit.
- **Slang cepat tua.** Cek tanggal di `codeswitch.md` sebelum percaya
  baris apa pun yang memakai slang.

Ada yang terasa janggal? Buat issue atau pull request. Koreksinya masuk ke
repo.

## Lisensi

MIT — salin skill-nya, terbitkan bahasa Indonesia yang lebih baik.
