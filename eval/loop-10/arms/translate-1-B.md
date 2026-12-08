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
