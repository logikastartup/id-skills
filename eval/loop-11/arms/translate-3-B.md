# l11-translate-3 — arm B (id-translate@v1)

## Process notes

**1. INTAKE**

- Surface: webhooks reference page for a logistics API (dokumentasi teknis, halaman referensi).
- Audience: pengembang yang mengintegrasikan API Lacakin.
- Source register: plain professional technical English (dokumentasi API, tanpa nada pemasaran).
- Target register (keputusan, dari structures.md §D): **level 2 semi-formal santai, varian informatif/docs** — impersonal atau *kamu* yang konsisten, tanpa kata kerja pemasaran, tanpa emoji. Saya memilih **kamu** konsisten ("server kamu", "endpoint kamu", "log kamu") karena sumber memakai "your" secara pribadi dan men langsung ke pembaca; *Anda* akan terasa kaku untuk halaman referensi developer.
- Asumsi yang saya ambul sendiri: persona dev-docs di file sampel saya abaikan sesuai instruksi (tidak membawa aturan apa pun ke penerjemahan); tidak ada pertanyaan yang perlu diajukan karena surface dan audience sudah tertera.

**2. LEDGER (diekstrak sebelum menulis)**

1. Klaim: Lacakin mengirim (push) peristiwa pengiriman ke server pengembang lewat HTTPS.
2. Klaim + kuantitas waktu: dikirim tepat pada saat peristiwanya terjadi ("the moment they happen").
3. Klaim negatif: tidak perlu polling.
4. Instruksi + kuantitas: daftarkan **satu** endpoint **per environment**.
5. Jalur UI: **Dashboard → Webhooks** (dipertahankan dalam bentuk sumber).
6. Klaim + kuantifier "every": **setiap** pengiriman (delivery) ditandatangani dengan header `X-Lacakin-Signature` (nama header verbatim).
7. Instruksi: verifikasi tanda tangan **sebelum** mempercayai payload.
8. Nama peristiwa verbatim: `shipment.picked_up` — terpicu saat pengemudi memindai paket **di gudang**.
9. Nama peristiwa verbatim: `shipment.delivered` — terpicu saat ada bukti penerimaan (proof of delivery) dan membawa **URL foto**.
10. Angka: percobaan ulang **sampai 5 kali**.
11. Istilah teknis: *exponential backoff* (tetap Inggris).
12. Hedging: "roughly every 15 minutes **at first**" — kira-kira setiap 15 menit, di awal (interval awal, bukan jaminan).
13. Angka + syria: endpoint wajib membalas status **2xx** dalam **10 detik**.
14. Klaim: di luar itu (selain 2xx / lebih dari 10 detik) **dianggap gagal** ("counts as a failure").
15. Instruksi istilah: tangani peristiwa secara **idempoten**.
16. Hedging: duplikat **bisa** lolos ("can slip through") — kemungkinan, bukan kepastian.
17. Konteks: duplikat itu bisa terjadi **saat badai percobaan ulang** ("during a retry storm").
18. Kondisi + hedging: endpoint **terus gagal** **dan** masalah **masih ada** setelah pengembang **cek log** sendiri ("if the issue persists after you check your logs").
19. Instruksi: alihkan status endpoint ke **paused** **di dashboard** — tindakan sementara.
20. Tujuan: sambil pengembang menyelidiki lebih lanjut ("while you dig in").

**3. REWRITE — keputusan struktur**

- Draf ditulis dari ledger, bukan dipindah kalimat per kalimat; urutan informasi mengikuti ledger agar halaman referensi tetap mudah dipindai.
- Kalimat pertama sumber ("pushes ... the moment they happen, no polling needed") dipecah: klausul waktu menjadi "begitu terjadi" dan "no polling needed" menjadi klausa penuh "jadi tidak perlu polling".
- "so verify the signature" → "Karena itu, verifikasi tanda tangannya lebih dulu" (kalimat imperatif, bukan kalimat pasif beragen).
- "Events:" → "Peristiwa yang tersedia:" (bukan "Acara:").
- "fires" → "terpicu"; "on proof of delivery" → "saat bukti penerimaan sudah ada" (dijelaskan singkat, bukan "pada bukti pengiriman"); "carries a photo URL" → "membawa URL foto".
- "counts as a failure" → "dianggap gagal" (bukan "dihitung sebagai kegagalan").
- "Handle events idempotently" → "Tangani peristiwa secara idempoten".
- "can slip through during a retry storm" → "bisa lolos saat badai percobaan ulang" ("retry storm" diterjemahkan sebagai "badai percobaan ulang" karena istilah ini belum lazim dalam bentuk Inggris di kalangan pembaca Indonesia; lihat catatan).
- Kalimat terpanjang sumber dipecah menjadi dua kondisi + satu tindakan: kondisi (terus gagal, masalah masih ada setelah cek log) → tindakan (ubah jadi paused di dashboard) → tujuan (sambil menyelidiki). "flip it to paused" → "ubah statusnya jadi paused" (bukan "balik ke paused"); "dig in" → "menyelidiki lebih lanjut" (bukan "menggali").
- Rantai pasif dibatasi: kalimat tanda tangan hanya memakai satu bentuk pasif ("ditandatangani"); kalimat percobaan ulang memakai satu ("dicoba ulang").
- Titik koma dari sumber ("within 10 seconds; anything else...") dipertahankan karena sumbernya dokumentasi formal-menegah dan EYD mengizinkannya antar-klausa setara; tidak ada tanda pisah.
- Tidak ada koma sebelum "dan" kecuali pada batas klausul yang nyata.
- Kata yang tetap Inggris: webhook, HTTPS, server, endpoint, environment, payload, header, polling, backoff, log, dashboard, status 2xx, nama peristiwa. Register semi-formal → tanpa miring (structures.md #19 miring hanya untuk register formal).

**4. TELLS + PARITY**

- tells.md #1 (opener generik): tidak ada — teks dibuka langsung dengan klaim konkret.
- #2 (scaffolding "berikut ini adalah"): tidak ada.
- #3 register lock: cocok — dokumentasi teknis dengan *kamu* konsisten.
- #4 pronoun: konsisten *kamu*.
- #5 agent-bearing passive: tidak ada.
- #8 semicolon: satu titik koma, sumber formal → dipertahankan, dibatasi satu.
- #10 calqued metaphor: "dig in" tidak diterjemahkan "menggali"; "slip through" tidak jadi "meluncur melalui".
- #11 translate-ese: urutan kalimat disusun ulang; topik boleh gugur di kalimat imperatif.
- #14 "kaku": satu kata yang saya ganti saat baca ulang — "melakukan verifikasi terhadap" → "verifikasi".
- Paritas: 20/20 baris ledger ditemukan di draf dengan kekuatan yang sama. Angka 5, 15 menit, 10 detik, 2xx verbatim. Nama header dan nama peristiwa verbatim. "roughly" → "kira-kira"; "at first" → "di awal"; "can" → "bisa"; "keeps failing" → "terus gagal"; "if the issue persists" → "masalahnya masih ada". Tidak ada klaim yang ditambah, dihilangkan, dikuatkan, atau dilunakkan.

---

## Terjemahan

## Webhook

Lacakin mengirim peristiwa pengiriman ke server kamu lewat HTTPS begitu peristiwanya terjadi, jadi tidak perlu polling.

Daftarkan satu endpoint untuk tiap environment di **Dashboard → Webhooks**. Setiap pengiriman ditandatangani lewat header `X-Lacakin-Signature`. Karena itu, verifikasi tanda tangannya lebih dulu sebelum mempercayai payload.

Peristiwa yang tersedia:

- `shipment.picked_up` terpicu saat pengemudi memindai paket di gudang.
- `shipment.delivered` terpicu saat bukti penerimaan sudah ada dan membawa URL foto.

Pengiriman yang gagal dicoba ulang sampai 5 kali dengan exponential backoff, di awal kira-kira setiap 15 menit. Endpoint kamu harus membalas dengan status 2xx dalam 10 detik; selain itu dianggap gagal. Tangani peristiwa secara idempoten karena duplikat bisa lolos saat badai percobaan ulang. Kalau endpoint kamu terus gagal dan masalahnya masih ada setelah kamu cek log, ubah statusnya jadi paused di dashboard sambil kamu menyelidiki lebih lanjut.

Notes / flags:

- **Jalur UI belum terverifikasi.** Lacakin adalah produk fiktif, jadi bahasa antarmuka dashboardnya tidak bisa saya cek. `Dashboard → Webhooks` saya pertahankan dalam bentuk Inggris sesuai structures.md #21. Kalau aplikasinya dilokalkan ke bahasa Indonesia, ganti dengan nama menu yang benar-benar tampil di antarmuka (misalnya "Dasbor → Webhook" — hanya contoh, **jangan** dipakai tanpa cek UI).
- **"dashboard" di kalimat terakhir** saya tulis huruf kecil sebagai kata biasa, bukan nama menu, karena sumbernya juga menulisnya huruf kecil ("in the dashboard"), berbeda dengan "Dashboard" pada jalur UI.
- **"proof of delivery"** saya terjemahkan "bukti penerimaan". Istilah ini di industri logistik Indonesia sering tetap disebut "POD" atau "proof of delivery"; kalau dokumentasi Lacakin memakai istilah lain di halaman sebelahnya, samakan.
- **"retry storm"** saya terjemahkan "badai percobaan ulang". Ini istilah teknis yang di banyak dokumentasi Indonesia dibiarkan Inggris; pilihan saya menimbang keterbacaan pembaca docs umum. Kalau glosarium proyek memutuskan "retry storm" tetap Inggris, ganti.
- **"exponential backoff", "idempoten", "payload", "endpoint", "polling"** tetap Inggris/istilah teknis tanpa penjelasan tambahan, mengikuti kebiasaan halaman referensi developer. Sumber juga tidak menjelaskan, dan menambahkan penjelasan akan melanggar paritas (menambah klaim).
- **Kelonggaran kecil di sumber:** "so verify the signature" di sumber tidak benar-benar konsekuensi logis dari penandatanganan (penandatanganan tidak *menyebabkan* keharusan verifikasi). Saya terjemahkan "Karena itu, verifikasi ..." supaya larasnya sama; maknanya tetap instruksi. Tidak ada klaim yang berubah.
- **"roughly every 15 minutes at first"**: sumber tidak menjelaskan interval setelah "at first" (hanya menyebut exponential backoff). Saya tidak menambahkan angka apa pun; hasil terjemahan menanggung ketidakjelasan yang sama seperti sumbernya. Ini kelemahan sumber, bukan kesalahan terjemahan — pertimbangkan melengkapinya di teks Inggris lebih dulu.
- **"driver"** saya terjemahkan "pengemudi", bukan "kurir", karena yang dideskripsikan adalah orang yang memindai paket di gudang; kalau di Lacakin perannya bernama "kurir" atau "driver" di UI, samakan.
- Persona "dev-docs" dari file sampel saya abaikan sesuai instruksi tugas.

```
register: 2 semi-formal santai (varian informatif/docs, kamu konsisten) (from plain professional technical English docs) · surface: halaman referensi webhook, API logistik ·
structures changed: kalimat pembuka dipecah (klausal waktu "begitu terjadi" + "jadi tidak perlu polling"); "Events:" jadi "Peristiwa yang tersedia:"; frasa kerja "fires/slip through/flip it to paused/counts as/dig in" diganti padanan Indonesia polos (terpicu/lolos/ubah statusnya jadi paused/dianggap gagal/menyelidiki lebih lanjut); kalimat terakhir dipecah jadi kondisi → tindakan → tujuan; satu titik koma dipertahankan dari sumber formal ·
ledger: 20/20 lines verified · checked: id-translate@v1
⚠️ hand to a native Indonesian reader before publishing.
```
