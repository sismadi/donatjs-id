/* Konfigurasi landing donat.id (gerbang kerangka DonatJS). Data saja; tanpa kode.
   Dasar: templat web.donat.id (github.com/sismadi/donatjs-landing). Skema blok dan opsi: lihat INSTRUKSI.md di repo templat.
   Dibaca kit: script.js (appInfo) dan landing.js (appLanding). Katalog contoh: landing.data.js.
   Blok yang tidak dipakai di halaman ini: sim, harga (toko ditunda; harga dan lisensi menyusul di app atau dev).
   Sebelum terbit, isi: (1) tautan DOI Zenodo, (2) alamat dev.donat.id bila sudah aktif, (3) angka terukur untuk blok "Bukti". */
var appInfo = {
  "nama": "DonatJS",
  "organisasi": "DonatJS",
  "deskripsi": "Kerangka web nol-dependensi yang merender antarmuka dari data JSON di peramban. Tanpa build step, tanpa server. Demo gratis di app.donat.id.",
  "prefix": "donatid",
  "warna": {"Dipilih":"#e0a100","Disesuaikan":"#2b9fc9","Diunduh":"#2e9e5b"}
};

var appLanding = {
  "merek": "DonatJS",
  "demo": "https://app.donat.id/",
  "kontak": "https://dev.donat.id/",
  "rpp": 5,
  "detik": 8,
  "logo": "donat",
  "ikonPos": "kb",
  "ikonOpasitas": 0.12,
  "tema": {"palet":"laut","font":"sans","sudut":"bulat","kartu":"bayangan"},
  "hero": {"layout":"split"},
  "gerak": {"latar":"geser","kartu":"angkat"},
  "nav": {
    "tautan": [["Fitur","fitur"],["Cara kerja","cara"],["Bukti","bukti"],["Contoh","katalog"],["Batasan","batas"],["Tanya jawab","faq"]],
    "tombol": ["Coba demo","https://app.donat.id/"]
  },
  "slides": [
    {"kelas":"v0","art":"design","ikonPos":"ka","pill":"Kerangka web DonatJS","judul":"Aplikasi web tanpa server dan tanpa build step. [[Tiga berkas, selesai.]]","teks":"DonatJS merender antarmuka dari data JSON langsung di peramban. Tanpa npm, tanpa bundler, tanpa konfigurasi build. Satu aplikasi cukup index.html, config.js, dan satu berkas data.","tombol":[["Coba demo","https://app.donat.id/"],["Lihat cara kerja","#cara"]]},
    {"kelas":"v1","art":"donat","ikonPos":"kb","pill":"Bisa diperiksa","judul":"Klaim di sini [[punya tautan buktinya.]]","teks":"Merek terdaftar, hak cipta tercatat, paten sederhana dalam proses. Kami tulis juga apa yang belum bisa dilakukan, supaya Anda tidak perlu menemukannya sendiri.","tombol":[["Lihat bukti","#bukti"],["Baca batasannya","#batas"]]},
    {"kelas":"v2","art":"koin","ikonPos":"ki","pill":"Tiga jalur","judul":"Pakai, sesuaikan, atau [[pelajari sendiri.]]","teks":"Butuh aplikasi jadi? Coba di app.donat.id. Butuh yang disesuaikan? Ada jalur kustomisasi. Ingin merakit sendiri? Mulai dari kit dan materi belajar.","tombol":[["Coba aplikasi","https://app.donat.id/"],["Belajar dan membangun","https://learn.donat.id/"]]}
  ],
  "bagian": [

    {"tipe":"angka","item":[
      {"nama":"Dependensi","icon":"lock","isi":"0","info":"tanpa npm, bundler, atau build step"},
      {"nama":"Berkas per aplikasi","icon":"file","isi":"3","info":"index.html, config.js, dan data.js"},
      {"nama":"Aplikasi demo","icon":"database","isi":"127","info":"bisa dicoba di app.donat.id"},
      {"nama":"Server","icon":"check","isi":"0","info":"hosting statis saja"}
    ]},

    {"tipe":"slide","jarak":["20","0"]},

    {"tipe":"banding","id":"beda","eyebrow":"Kenapa kerangka ini","judul":"Banyak aplikasi tidak butuh tumpukan alat sebesar itu.","teks":"Kebanyakan aplikasi kecil dan menengah berupa formulir, tabel, status, dan laporan. DonatJS menjawab kebutuhan itu dengan sedikit bagian bergerak.",
     "kiri":{"judul":"Setup yang biasa","ikon":"x","coret":1,"item":["Pasang toolchain: npm, bundler, konfigurasi build","Pantau pembaruan dependensi dan celah keamanannya","Siapkan server atau layanan hosting aplikasi","Pindah versi kerangka berarti migrasi"]},
     "kanan":{"judul":"Dengan DonatJS","ikon":"check","item":["Buka berkas, ubah, unggah; tanpa build step","Antarmuka dideklarasikan sebagai data JSON","Cukup hosting statis","Satu mesin untuk banyak jenis blok"]}},

    {"tipe":"kartu","id":"fitur","eyebrow":"Fitur inti","judul":"Yang dikerjakan mesinnya.","teks":"Ini fitur kerangka. Fitur aplikasi seperti kasir atau antrean ada di app.donat.id, bukan di sini.","kolom":3,"ikonOpasitas":0.3,"item":[
      {"ikon":"lock","judul":"Nol-dependensi","teks":"Tidak ada paket pihak ketiga untuk dipasang, dan tidak ada build step. Yang Anda unggah adalah yang dijalankan."},
      {"ikon":"file","judul":"Rendering dari data JSON","teks":"Halaman dan aplikasi dideskripsikan sebagai dokumen data terstruktur, lalu dirender di sisi klien."},
      {"ikon":"code","judul":"Pengiriman polimorfik","teks":"Satu mesin menangani banyak jenis blok, sehingga menambah jenis tampilan tidak berarti menulis ulang mesin."},
      {"ikon":"geo","judul":"Routing lewat query string","teks":"Alamat dipetakan ke pengendali berdasarkan konvensi nama, tanpa tabel rute yang harus dirawat."},
      {"ikon":"bar","judul":"Status terisolasi per blok","teks":"Pencarian, filter, dan halaman tiap blok berdiri sendiri, jadi dua tabel di satu layar tidak saling mengganggu."},
      {"ikon":"database","judul":"Penyimpanan di sisi klien","teks":"Data tersimpan di peramban (localStorage atau IndexedDB). Praktis untuk satu perangkat; lihat bagian Batasan."}
    ]},

    {"tipe":"langkah","id":"cara","eyebrow":"Cara kerja","judul":"Tulis data, unggah, buka.",
     "tree":["aplikasi/","├─ index.html","├─ config.js","└─ aplikasi.data.js","","CSS dan JS bersama dimuat dari","https://kit.donat.id/"],
     "kode":["var appLanding = {","  \"merek\": \"Kasir Toko\",","  \"tema\": {\"palet\":\"laut\",\"font\":\"sans\"},","  \"bagian\": [","    {\"tipe\":\"angka\",\"item\":[","      {\"nama\":\"Produk\",\"icon\":\"database\",\"isi\":\"120\"}","    ]}","  ]","};"],
     "langkah":[["Tulis datanya","Isi config.js dan berkas data. Isinya hanya data; tidak ada kode yang perlu Anda tulis untuk halaman dasar."],["Kerangka merender","Kerangka dari kit.donat.id membaca data itu dan menyusun halaman di peramban."],["Unggah dan buka","Taruh tiga berkas di hosting statis apa saja. Tidak ada langkah build."]]},

    {"tipe":"kartu","id":"bukti","eyebrow":"Bukti","judul":"Yang bisa diperiksa, bukan hanya diklaim.","teks":"Tiga generasi kerangka: Ktupad (2019), BayamJS (2023), DonatJS (2024). Nomor di bawah bisa dicek di pangkalan data DJKI.","kolom":3,"ikonOpasitas":0.3,"item":[
      {"ikon":"check","judul":"Merek terdaftar","teks":"DonatJS, No. IDM001514641."},
      {"ikon":"file","judul":"Hak cipta tercatat","teks":"Ktupad EC00201952487, BayamJS EC00202367008, DonatJS EC00202414144, dan DonatJS LMS No. Pencatatan 001201606."},
      {"ikon":"design","judul":"Paten sederhana: dalam proses","teks":"S00202603129, No. Pengumuman 2026/S/01193. Statusnya permohonan; belum diberikan."}
    ]},

    {"tipe":"katalog","id":"katalog","eyebrow":"Contoh","judul":"Lima aplikasi untuk dicoba sekarang.","tb":"aplikasi","kunci":"slug","per":"kelompok","desk":"deskripsi","cari":"Cari contoh aplikasi","tombol":"Buka demo","ikonBawaan":"database",
     "ikon":{"Usaha & Perdagangan":"cart","Booking & Reservasi":"calendar","Pendidikan & Riset":"edu","Keuangan & Pembayaran":"koin","Kesehatan, Sosial & SDM":"person"}},

    {"tipe":"kartu","eyebrow":"Pilih jalur Anda","judul":"Tiga pintu, tiga kebutuhan.","kolom":3,"ikonOpasitas":0.3,"item":[
      {"ikon":"cart","judul":"Saya butuh aplikasi","teks":"Coba aplikasi jadi di app.donat.id, langsung di peramban, tanpa daftar."},
      {"ikon":"code","judul":"Saya butuh yang disesuaikan","teks":"Perubahan alur, integrasi, atau backend dikerjakan lewat jalur kustomisasi. Ini bukan bawaan kerangka."},
      {"ikon":"edu","judul":"Saya mau belajar dan membangun","teks":"Fundamental web murni di learn.donat.id, komponen dan templat di kit.donat.id."}
    ]},

    {"tipe":"banding","id":"batas","eyebrow":"Sebelum Anda memakai","judul":"Cocok untuk apa, dan belum cocok untuk apa.","teks":"Kerangka ini memilih kesederhanaan. Pilihan itu punya harga, dan kami tulis di sini.",
     "kiri":{"judul":"Cocok untuk","ikon":"check","item":["Aplikasi untuk satu perangkat atau satu unit kerja","Prototipe yang harus jadi cepat","Institusi dengan perangkat sederhana dan anggaran server nol","Belajar dasar web tanpa kerangka besar","Hosting statis seperti Netlify, GitHub Pages, atau cPanel"]},
     "kanan":{"judul":"Belum ada","ikon":"x","item":["Sinkronisasi data antar pengguna dan perangkat: data ada di peramban masing-masing","Backend dan multi-pengguna bawaan: bisa ditambahkan lewat kustomisasi, bukan bawaan kerangka","Perlindungan data sensitif: aplikasi seperti rekam medis tidak memakai login atau enkripsi, jangan isi data nyata","Kepatuhan regulasi (pajak, kesehatan, pengadaan): tidak dimodelkan","Tampil tanpa internet: kerangka dimuat dari kit.donat.id"]}},

    {"tipe":"faq","id":"faq","eyebrow":"Tanya jawab","judul":"Yang sering ditanyakan.","item":[
      ["Apa bedanya donat.id, app, kit, dan learn?","donat.id menjelaskan kerangka dan buktinya. app.donat.id berisi aplikasi jadi untuk dicoba. kit.donat.id berisi templat dan komponen untuk merakit sendiri. learn.donat.id berisi materi belajarnya."],
      ["Perlu server atau database?","Tidak untuk aplikasi dasar. Cukup hosting statis. Pengunjung perlu internet karena kerangka dimuat dari kit.donat.id."],
      ["Cocok untuk aplikasi dengan banyak pengguna?","Belum secara bawaan. Data tersimpan per peramban. Untuk banyak pengguna dengan data bersama dibutuhkan backend, yang dikerjakan sebagai kustomisasi."],
      ["Apa hubungannya dengan Sismadi dan Piawai?","DonatJS adalah kerangkanya. Sismadi dan Piawai adalah merek produk yang dibangun di atasnya, masing-masing dengan situs sendiri."],
      ["Bagaimana cara mencoba?","Buka app.donat.id, pilih satu aplikasi, dan pakai langsung. Tidak ada pendaftaran."]
    ]},

    {"tipe":"cta","id":"pesan","ikon":"donat","ikonPos":"kb","judul":"Coba satu aplikasi. Sepuluh menit cukup untuk tahu cocok atau tidak.","teks":"Itu lebih cepat daripada membaca dokumentasi kami, dan kami tidak keberatan.","tombol":[["Coba demo","https://app.donat.id/"],["Minta kustomisasi","https://dev.donat.id/"]]}
  ],
  "footer": {"tautan":[["Aplikasi","https://app.donat.id/"],["Belajar","https://learn.donat.id/"],["Kit","https://kit.donat.id/"],["Kode di GitHub","https://github.com/sismadi/donatjs-kit"]]}
};
