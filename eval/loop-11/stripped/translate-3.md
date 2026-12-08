## Webhook

Lacakin mengirim peristiwa pengiriman ke server kamu lewat HTTPS begitu peristiwanya terjadi, jadi tidak perlu polling.

Daftarkan satu endpoint untuk tiap environment di **Dashboard → Webhooks**. Setiap pengiriman ditandatangani lewat header `X-Lacakin-Signature`. Karena itu, verifikasi tanda tangannya lebih dulu sebelum mempercayai payload.

Peristiwa yang tersedia:

- `shipment.picked_up` terpicu saat pengemudi memindai paket di gudang.
- `shipment.delivered` terpicu saat bukti penerimaan sudah ada dan membawa URL foto.

Pengiriman yang gagal dicoba ulang sampai 5 kali dengan exponential backoff, di awal kira-kira setiap 15 menit. Endpoint kamu harus membalas dengan status 2xx dalam 10 detik; selain itu dianggap gagal. Tangani peristiwa secara idempoten karena duplikat bisa lolos saat badai percobaan ulang. Kalau endpoint kamu terus gagal dan masalahnya masih ada setelah kamu cek log, ubah statusnya jadi paused di dashboard sambil kamu menyelidiki lebih lanjut.
