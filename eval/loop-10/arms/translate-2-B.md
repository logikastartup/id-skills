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
