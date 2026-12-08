# Dari spreadsheet ke database kecil: kenapa kami pindah, dan apa yang belum selesai

Catatan dari tim engineering. Bukan laporan pencapaian — lebih ke penjelasan kenapa satu alat kerja bersama kami berubah, supaya semua tim tahu apa yang terjadi dan kenapa.

Titik awalnya sederhana: pelacakan tiket pelanggan (tiket = satu keluhan atau permintaan pelanggan yang dicatat dan diikuti sampai selesai) kami kelola di satu spreadsheet bersama. Spreadsheet itu tabel raksasa yang bisa diisi bareng-bareng, dan kolom formula adalah kolom yang menghitung sendiri isinya — total tiket, tiket terlambat, dan semacamnya.

Spreadsheet itu kini berisi 12.000 baris dan 14 kolom formula. Sembilan orang mengeditnya secara paralel — artinya, pada jam-jam kerja yang sama, sembilan orang mengetik, memfilter, dan menyalin dari satu file yang sama. Selama setahun terakhir ada 3 kejadian data hilang atau rusak. Semuanya bisa diperbaiki sebagian, berkat backup dan ingatan orang-orang yang kebetulan ingat isinya. Tapi "kebetulan ingat" bukan sistem.

## Momen pemicunya

Suatu siang, dua orang kebagian memakai laptop yang sama — satu selesai giliran kerjanya dan menyerahkan laptop, yang berikutnya langsung lanjut. Di proses itu satu kolom total terhapus. Mungkin karena undo yang menumpuk dari dua orang berbeda, mungkin salah sheet; jujur, kami tidak pernah bisa memastikan persisnya. Yang pasti: baris-baris ringkasan minggu itu kosong, dan kekosongan itu baru ketahuan keesokan paginya saat laporan tidak balance.

Setelah momen itu pertanyaannya berubah. Bukan "siapa yang kurang teliti", tapi "kenapa kami mengandalkan kewaspadaan manusia untuk sesempit ini". Dengan 12.000 baris, 14 formula, dan sembilan editor, kesalahan kecil bukan lagi pengecualian — dia statistik. Spreadsheet bagus untuk mulai; untuk skala ini, dia sudah melewati batas toleransi kesalahan manusia. Yang kami butuhkan bukan orang yang lebih hati-hati, tapi alat yang membuat satu klik salah tidak meruntuhkan semuanya.

## Jawabannya: database kecil

Untuk yang bukan engineer: database itu tempat penyimpanan data dengan aturan lebih ketat. Siapa boleh mengubah apa itu jelas, setiap perubahan tercatat (siapa, kapan, apa yang berubah), dan angka ringkasan tidak bisa hilang karena satu klik yang salah. Di permukaan, cara pakainya tidak jauh beda — semua tetap melihat data lewat halaman yang mirip tabel.

Migrasinya — istilah untuk memindahkan data dari alat lama ke alat baru — selesai dalam 3 minggu, tanpa menghentikan layanan. Artinya di lapangan: selama tiga minggu itu, tim support tetap melayani pelanggan seperti biasa, tiket lama tetap terbaca di spreadsheet sementara tiket baru masuk ke database, dan tidak ada satu hari pun di mana kalian tidak bisa mencatat kerja. Kami memindahkan per bagian, pelan-pelan, bukan sekali potong — dan menyalin ulang 12.000 baris itu bertahap supaya kalau ada yang tidak cocok, kami bisa membandingkannya dengan sumber lamanya.

## Apa yang berubah

| Sebelum (spreadsheet) | Sesudah (database) |
|---|---|
| Laporan harian disusun manual, siap menjelang siang | Laporan harian jalan otomatis pukul 07.00 |
| Satu file dibuka 9 orang paralel | Tiap orang bekerja di halamannya sendiri, datanya tetap satu |
| Kolom total bisa terhapus tanpa jejak | Setiap perubahan tercatat: siapa, kapan, apa |
| Data rusak baru ketahuan saat laporan tidak balance | Angka aneh bisa dilacak langsung ke perubahannya |

Yang paling terasa untuk tim non-engineering: pagi tidak lagi dibuka dengan "tunggu, angkanya di-update dulu". Laporan pukul 07.00 datang dari satu sumber yang sama untuk semua tim, jadi diskusi berpindah dari "angka mana yang benar" ke "angkanya menunjukkan apa".

## Yang belum selesai

Supaya catatan ini jujur sampai akhir, ini daftarnya. Tiga jenis laporan lama masih disusun manual dan belum pindah. Satu proses di tim support masih mengandalkan ekspor ke spreadsheet karena integrasinya belum dibuat. Dan kebiasaan lama belum hilang: minggu lalu masih ada yang menyalin angka dari database ke file pribadi untuk dibawa ke rapat. Kami paham alasannya — rapat butuh ringkasan — tapi itu artinya pintu ke kebiasaan lama belum tertutup rapat juga.

Kami pindah bukan karena database itu keren, tapi karena kepercayaan pada angka itu mahal: sekali tim berhenti percaya laporan harian, semua keputusan yang dibangun di atasnya ikut goyah. Database kecil ini membeli kembali kepercayaan itu — pelan, satu laporan demi satu laporan.

Kalau ada bagian yang masih membingungkan atau masih menghambat kerja kalian, itu justru yang paling ingin kami dengar. Tulis di kanal #data-umum, atau tangkap salah satu dari kami di koridor.

— Tim Engineering, Ceria Data
