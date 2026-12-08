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
