## Quickstart

Pembayaran sandbox pertama Anda terdiri dari tiga langkah.

1. Ambil API key uji dari **Dashboard → Developers**. Key sandbox diawali `sk_test_` dan tidak pernah memindahkan uang sungguhan.
2. Buat charge: atur `amount` dalam satuan mata uang terkecil, jadi pembayaran Rp 50.000 ditulis `50000`.
3. Tunggu webhook sebelum Anda rilis. Charge baru berubah menjadi `succeeded` hanya ketika webhook terpicu — endpoint status hanyalah fallback, bukan sumber kebenaran.

Pengiriman webhook biasanya tiba dalam 30 detik, dan sandbox menerima hingga 100 request per detik. Respons sesekali bisa tertinggal beberapa detik dari production; jika masalah masih berlanjut, buat ulang key-nya sebelum membuka tiket.
