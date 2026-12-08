# longform-5

## VERSION 1

# Dari spreadsheet ke database kecil: catatan kenapa tiket pelanggan kami pindah

Ada satu pagi di mana laporan tiket kami menyebut angka yang tidak masuk akal, dan penyebabnya bukan bug yang canggih: kolom total-nya hilang. Dua orang kebagian memakai laptop yang sama di hari yang sama. Satu menyimpan pekerjaan pagi, satu menyimpan pekerjaan siang, dan kolom total ikut tertimpa. Tidak ada yang salah secara sengaja. Yang jelas, laporan hari itu harus dihitung ulang dengan tangan.

Kalau kamu bertanya kenapa tim engineering memindahkan pelacakan tiket pelanggan dari spreadsheet ke database kecil, jawabannya bukan "biar kelihatan modern". Satu file spreadsheet bersama berisi 12.000 baris sudah melewati batas toleransi kesalahan manusia. Keputusan ini soal membeli kembali satu hal yang pelan-pelan habis selama setahun terakhir: kepercayaan pada angka kami sendiri. Catatan ini terbuka untuk semua tim — support, operasional, product, engineering — dan sengaja ditulis sebagai catatan, bukan siaran pencapaian.

**Angka-angka yang menjelaskan kejadian itu**

Beberapa angka, supaya kejadian di atas tidak terdengar seperti celakaan acak.

- **12.000 baris.** Setiap baris satu tiket pelanggan, menumpuk selama bertahun-tahun. Tidak ada yang sempat meninjau 12.000 baris secara manual; kepercayaan pada file itu sudah lama berdiri di atas asumsi.
- **14 kolom formula.** Formula itu sel yang menghitung sendiri — jumlah, rata-rata, penyaringan. Mereka bekerja diam-diam, dan begitu satu terhapus atau tersalin salah, hasilnya salah dengan tampilan yang tetap rapi. Kesalahan yang terlihat rapi justru paling lama tidak ketahuan.
- **9 orang edit paralel.** Sembilan orang menyunting file yang sama, sering hampir bersamaan. Spreadsheet punya mekanisme untuk keadaan ini, tapi makin sering bentrok, makin tipis bantalannya.
- **3 kejadian data hilang atau rusak dalam setahun terakhir.** Tiga kali dalam dua belas bulan; dua di antaranya baru ketahuan setelah laporannya dipakai.

Tiga kejadian setahun, sembilan editor, empat belas kolom formula, dua belas ribu baris. Ini bukan cerita tentang orang ceroboh. Ini cerita tentang satu alat yang dipakai melewati ukurannya.

**Kami coba aturan main dulu — tidak menahan**

Sebelum pindah, kami mengobati dengan disiplin. Satu editor dalam satu jam. Penamaan sheet diseragamkan. Kolom total diberi proteksi. Aturan-aturan itu membaikkan keadaan sedikit — cukup untuk membuat kami berpura-pura aman, tidak cukup untuk menahan sembilan orang yang bekerja di file yang sama dengan tenggat yang menggedor. Masalahnya bukan disiplin yang kurang. Masalahnya alat yang dipakai melewati ukurannya.

**Keputusannya: pindah, tanpa menghentikan apa pun**

Database di catatan ini maknanya sederhana: tempat menyimpan data dengan aturan — siapa boleh mengubah apa, dan setiap perubahan tercatat: siapa, kapan, mengubah apa. Kalau spreadsheet itu satu lembar besar yang dipakai bersama, database lebih dekat ke lemari arsip berkunci yang mencatat setiap tamunya. Kenapa kecil, bukan sistem besar: kebutuhan kami memang kecil — laporan yang benar dan jejak yang lengkap — dan kami tidak mau menukarnya dengan proyek enam bulan.

Migrasinya — istilah untuk memindahkan data dan kebiasaan kerja — selesai dalam tiga minggu, tanpa menghentikan layanan satu hari pun. Selama proses, dua sistem jalan paralel: tiket tetap dicatat di tempat lama, sementara salinan di tempat baru diverifikasi silang sampai angkanya cocok. Setelah cocok, tempat lama kami pensiunkan.

**Apa yang berubah**

| Sebelum | Sesudah |
|---|---|
| 9 orang menyunting satu file yang sama | akses per peran; perubahan hanya bisa disimpan oleh yang berhak |
| Kolom total dihitung formula manual yang bisa terhapus | total dihitung sistem; tidak ada kolom yang bisa tertimpa |
| Laporan harian dirakit manual tiap pagi | laporan terkirim otomatis pukul 07.00 |
| Perubahan tidak meninggalkan jejak | setiap perubahan tercatat: siapa, kapan, mengubah apa |

Yang terasa di hari biasa: laporan harian sekarang sudah jadi sebelum siapa pun membuka laptop, terkirim otomatis pukul 07.00. Pagi yang dulu dihabiskan merapikan formula yang rusak semalam sekarang dihabiskan untuk membaca angkanya. Dan kalau ada yang janggal, jejaknya bisa dibuka — bukan ditebak.

**Yang belum selesai**

Agar catatan ini jujur sampai akhir: pekerjaannya belum tuntas. Data tiket dari sebelum migrasi masih tinggal di arsip spreadsheet dan belum semuanya dipindah. Dua laporan bulanan lama masih dirakit manual karena formatnya belum dibuatkan jalur otomatis. Panduan pemakaian untuk tim support masih setengah jadi — ditulis sambil jalan. Dan satu hal yang tidak bisa dibeli oleh database mana pun: kebiasaan melapor kalau angka terasa janggal. Kalau kamu membuka laporan baru dan menemukan angka yang tidak masuk akal, kabari tim engineering. Kepercayaan pada angka tidak datang dari alatnya. Dia dibangun oleh orang-orang yang berani bertanya "ini cocok nggak ya" — dan itu bagian yang masih dalam pengerjaan, bagian yang butuh kamu.

## VERSION 2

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
