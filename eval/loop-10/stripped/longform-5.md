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
