## Quickstart

Tiga langkah untuk charge sandbox pertama.

1. Ambil API key untuk testing dari **Dashboard → Developers**. Key sandbox diawali `sk_test_` dan tidak pernah memindahkan uang sungguhan.
2. Buat charge: isi `amount` dalam satuan mata uang terkecil. Pembayaran Rp 50.000 berarti `50000`.
3. Tunggu webhook dulu sebelum rilis. Charge baru berubah jadi `succeeded` ketika webhook-nya dipicu. Endpoint status itu fallback, bukan source of truth.

Pengirimannya biasanya sampai dalam 30 detik, dan sandbox menerima hingga 100 request per detik. Respons kadang bisa lebih lambat beberapa detik dibanding produksi. Kalau masalahnya masih berlanjut, regenerate key-nya dulu sebelum buka tiket.
