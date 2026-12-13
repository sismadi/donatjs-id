// landing.data.js - data landing donat.id (gerbang kerangka DonatJS).
// Hanya 5 contoh aplikasi; katalog lengkap (127 aplikasi) ada di app.donat.id. Baris disalin dari katalog web.donat.id (slug sama dengan folder demo).
// Ganti pilihan 5 aplikasi sesuai aplikasi unggulan yang sudah punya studi kasus. Naikkan datasetVersi bila isi berubah.
var datasetVersi = "2026-12-13a";

var dataset = {
  aplikasi: _T("slug|nama|kelompok|deskripsi", [
    ["kasir", "Kasir Toko", "Usaha & Perdagangan", "Aplikasi kasir sederhana: produk, penjualan beralur status, struk, laporan, dan dashboard dari satu dataset."],
    ["koperasi", "Koperasi dan Simpan Pinjam", "Keuangan & Pembayaran", "Anggota, simpanan, pinjaman, dan angsuran. Bunga dan saldo otomatis belum dihitung."],
    ["manajemen-sekolah", "Manajemen Sekolah", "Pendidikan & Riset", "Kelas, siswa, nilai, dan absensi harian."],
    ["booking-klinik", "Booking Klinik dan Janji Medis", "Booking & Reservasi", "Janji temu pasien dengan dokter, kehadiran, dan biaya konsultasi. Data contoh fiktif."],
    ["portal-desa", "Portal Desa dan Smart Village", "Kesehatan, Sosial & SDM", "Layanan administrasi desa: permohonan warga, prioritas, dan tindak lanjut."]
  ])
};
