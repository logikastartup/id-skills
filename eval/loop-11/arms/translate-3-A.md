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
