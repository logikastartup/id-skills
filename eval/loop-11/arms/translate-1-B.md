# l11-translate-1 — arm B (id-translate v1, run as written)

## 1. INTAKE

| Item | Decision |
|---|---|
| Surface | Email transaksional/keamanan dari dompet digital (e-wallet) ke pengguna lama |
| Audience | Pengguna Sakuin yang sudah punya akun, belasan hingga dewasa, campuran usia; belum pernah memakai 2FA |
| Source register | Professional plain + warm close ("Hi", "we'll walk you through", "Stay safe") |
| Target register | **Level 2 semi-formal santai (informative/transactional), dengan Anda konsisten, kami untuk brand** — dipilih lewat register.md rule 1 (trust stakes: uang/keamanan akun ⇒ level 1-2); tidak turun ke level 3 (bukan chat), tidak ke level 4 |
| Asumsi yang saya ambui sendiri | Bahasa UI aplikasi Sakuin tidak disebut di file sampel. Menurut structures.md #21 dan ledger.md #2, bila tidak bisa diverifikasi: **bentuk sumber dipertahankan dan ditandai**. Jadi "Settings → Login & security" dan "Set up 2FA" tetap Inggris (lihat Notes / flags) |
| Persona | Diabaikan sesuai instruksi |

## 2. LEDGER (diambil sebelum menulis)

1. Klaim: akun pengguna saat ini masuk hanya dengan kata sandi ("still signs in with a password alone") — tanpa pembatas.
2. Klaim + tujuan: mengaktifkan 2FA membuat kata sandi yang dicuri tidak bisa dipakai orang lain untuk masuk ("so a stolen password can't let anyone in") — kalimat konsekuensi, kekuatan mutlak.
3. Langkah 1: buka Settings → Login & security (jalur UI, verbatim).
4. Langkah 2: ketuk "Set up 2FA" (label UI, verbatim).
5. Langkah 3: pilih aplikasi authenticator ATAU kode SMS (dua opsi).
6. Angka+satuan: kode berganti setiap 30 detik.
7. Angka: 10 kode cadangan, diberikan oleh Sakuin ("we hand you").
8. Kegunaan kode cadangan: saat ponsel offline; anjuran menyimpannya di tempat aman.
9. Klaim perilaku: masuk di perangkat baru kini akan meminta kode.
10. Pembatas klaim: ini "may add a few seconds" (mungkin, beberapa detik) — bobot harus tetap.
11. Kondisi fallback: "if the issue persists" ATAU akses ke kode hilang → hubungi support; support memandu pemulihan akun ("we'll walk you through account recovery").
12. Penutup: salam hangat "Stay safe, The Sakuin team".

Tidak ada tautan, tidak ada pengungkapan, tidak ada kuantifier "semua/selalu" di sumber.

## 3. Hasil terjemahan

Subjek: Lindungi akun Sakuin Anda dengan autentikasi dua faktor

Halo [Nama depan],

Saat ini akun Sakuin Anda masih masuk hanya dengan kata sandi. Aktifkan autentikasi dua faktor (2FA) supaya kata sandi yang dicuri orang lain tidak bisa dipakai untuk masuk ke akun Anda. Caranya: buka **Settings → Login & security**, ketuk **Set up 2FA**, lalu pilih aplikasi authenticator atau kode SMS.

Kode akan berganti setiap 30 detik. Kami juga akan memberi Anda 10 kode cadangan untuk dipakai saat ponsel sedang offline, jadi simpan kodenya di tempat yang aman. Sekarang, setiap kali masuk dari perangkat baru, Anda akan diminta memasukkan kode. Ini mungkin menambah beberapa detik. Jika masalah masih terjadi, atau Anda kehilangan akses ke kode-kode tersebut, hubungi tim support dan kami akan memandu Anda memulihkan akun.

Tetap aman,
Tim Sakuin

## Notes / flags

- **Jalur UI tidak terverifikasi.** Sakuin adalah dompet digital Indonesia, jadi sangat mungkin menunya sudah berbahasa Indonesia (misalnya "Pengaturan → Login & keamanan"). Karena bahasa UI aplikasinya tidak bisa saya cek, jalur dan label tombolnya saya biarkan seperti di sumber sesuai aturan skill. Konsekuensi yang perlu disadari: pembaca mungkin tidak menemukan menu berbahasa Inggris di aplikasi berbahasa Indonesia (kasus yang pernah ditangkap pembaca di loop 5). **Perlu dikonfirmasi ke pemilik produk sebelum dikirim.**
- **Frasa sumber samar: "If the issue persists".** Tidak ada "masalah" yang disebutkan sebelumnya di email, jadi pembaca tidak tahu masalah apa yang dimaksud (masuk gagal? kode tidak sampai?). Saya terjemahkan apa adanya ("Jika masalah masih terjadi") tanpa mengarang detail; sebaiknya penulis sumber memperjelas.
- **Klaim agak mutlak: "a stolen password can't let anyone in".** Saya pertahankan kekuatannya (tidak bisa dipakai masuk). Secara teknis ini benar untuk kata sandi saja, tetapi 2FA tidak menutup jalan bila kode atau kode cadangan ikut bocor. Bukan kesalahan penerjemahan; hanya catatan bagi penulis sumber bila ingin lebih hati-hati.
- **Kata yang tetap Inggris:** 2FA (dikenalkan sebagai singkatan dari "autentikasi dua faktor"), aplikasi authenticator, offline, support. Ini istilah UI/teknologi yang lazim dipakai apa adanya dalam bahasa Indonesia sehari-hari. Tidak saya miringkan (italic) karena ini email semi-formal, bukan prosa formal; "SMS" tetap sebagai singkatan. "Set up 2FA" tetap Inggris karena merupakan label tombol.
- **Placeholder [Nama depan]** dipertahankan karena ini email bertemplat dengan variabel penggabungan; harus terisi otomatis saat dikirim.
- **Struktur yang diubah:** kalimat instruksi sumber yang menjuntai ("Turn on … so … : open …, tap …, then choose") dipecah jadi tujuan + "Caranya:" + tiga langkah. "We hand you" (idiom) → "Kami juga akan memberi Anda". "Signs in" → "masuk". "Reach out to support" → "hubungi tim support". "Walk you through" → "memandu Anda". "Stay safe" → "Tetap aman". Koma sebelum "dan" dihilangkan kecuali pada batas klausa sungguhan.

## 4. Pemeriksaan tells + paritas

Tells (tells.md): tidak ada opener generik (#1), tidak ada scaffolding (#2), register cocotok dengan permukaan (#3), kata ganti konsisten Anda/kami (#4), tanpa pasif beragent (#5), panjang kalimat bervariasi (#6), tanpa titik koma (#8), tanpa tanda pisah (#15/#17), tanpa metafora terjemahan (#10), tanpa "para" (#12). Dua kata "Anda" muncul berdekatan di kalimat pertama paragraf dua; saya biarkan karena subjeknya berganti (Kami → Anda). Placeholder #16 ditangani di atas.

| Baris ledger | Status di draf |
|---|---|
| 1 | Ada: "masih masuk hanya dengan kata sandi" |
| 2 | Ada, kekuatan sama: "tidak bisa dipakai untuk masuk" |
| 3 | Ada, verbatim: Settings → Login & security |
| 4 | Ada, verbatim: Set up 2FA |
| 5 | Ada, dua opsi: "aplikasi authenticator atau kode SMS" |
| 6 | Ada: "setiap 30 detik" |
| 7 | Ada: "10 kode cadangan" |
| 8 | Ada: "saat ponsel sedang offline" + "simpan di tempat yang aman" |
| 9 | Ada: "masuk dari perangkat baru … diminta memasukkan kode" |
| 10 | Ada, bobot sama: "Ini mungkin menambah beberapa detik" |
| 11 | Ada, dua syarat + tindakan: "Jika masalah masih terjadi, atau Anda kehilangan akses … hubungi tim support dan kami akan memandu Anda memulihkan akun" |
| 12 | Ada: "Tetap aman, Tim Sakuin" |

Catatan kecil: "setiap kali" pada baris 9 adalah pembacaan saya terhadap "will now ask" (perilaku berulang setelah 2FA aktif), bukan kuantifier tambahan dari sumber.

## 5. Tag

```
register: 2 semi-formal santai, Anda/kami (from plain professional + warm) · surface: security-setup email, e-wallet ·
structures changed: instruction chain split into goal + "Caranya:" + 3 steps; phrasal verbs/idioms re-expressed (hand you, reach out, walk you through, stay safe); comma-before-dan dropped ·
ledger: 12/12 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```
