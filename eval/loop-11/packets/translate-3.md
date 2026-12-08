# translate-3

## VERSION 1

## Webhook

Lacakin mengirim peristiwa pengiriman ke server kamu lewat HTTPS begitu peristiwanya terjadi, jadi tidak perlu polling.

Daftarkan satu endpoint untuk tiap environment di **Dashboard → Webhooks**. Setiap pengiriman ditandatangani lewat header `X-Lacakin-Signature`. Karena itu, verifikasi tanda tangannya lebih dulu sebelum mempercayai payload.

Peristiwa yang tersedia:

- `shipment.picked_up` terpicu saat pengemudi memindai paket di gudang.
- `shipment.delivered` terpicu saat bukti penerimaan sudah ada dan membawa URL foto.

Pengiriman yang gagal dicoba ulang sampai 5 kali dengan exponential backoff, di awal kira-kira setiap 15 menit. Endpoint kamu harus membalas dengan status 2xx dalam 10 detik; selain itu dianggap gagal. Tangani peristiwa secara idempoten karena duplikat bisa lolos saat badai percobaan ulang. Kalau endpoint kamu terus gagal dan masalahnya masih ada setelah kamu cek log, ubah statusnya jadi paused di dashboard sambil kamu menyelidiki lebih lanjut.

## VERSION 2

> ## Webhooks
>
> Lacakin mengirim event pengiriman ke server Anda lewat HTTPS begitu event itu terjadi, tanpa perlu polling.
>
> Daftarkan satu endpoint per environment melalui **Dashboard → Webhooks**. Setiap pengiriman ditandatangani dengan header `X-Lacakin-Signature`, jadi verifikasi tanda tangannya sebelum mempercayai suatu payload.
>
> Event:
>
> - `shipment.picked_up` terpicu saat kurir memindai paket di gudang.
> - `shipment.delivered` terpicu saat ada bukti terima dan membawa URL foto.
>
> Pengiriman yang gagal dicoba ulang hingga 5 kali dengan exponential backoff, kira-kira setiap 15 menit pada awalnya. Endpoint Anda harus membalas dengan status 2xx dalam 10 detik; selain itu dianggap gagal. Tangani event secara idempoten, karena duplikat bisa saja lolos saat terjadi badai percobaan ulang. Jika endpoint Anda terus gagal dan masalahnya masih ada setelah Anda memeriksa log, ubah statusnya menjadi paused di dashboard selagi Anda menyelidiki penyebabnya.
