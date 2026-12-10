const DATA_SEMINAR = [
  {
    id: "s1",
    judul: "Memulai Bisnis dari Nol",
    kategori: "Pemula",
    tanggal: "2027-01-16",
    jamMulai: "08:00",
    jamSelesai: "12:00",
    lokasi: "Aula Utama, Gedung Wira Convention, Serang",
    pembicara: "Dimas Prasetyo",
    jabatanPembicara: "Founder Kopi Lokal Nusantara",
    kuota: 150,
    harga: { reguler: 75000, vip: 150000, mahasiswa: 50000 },
    ringkasan: "Langkah praktis dari ide sampai penjualan pertama: validasi ide, modal kecil, dan cara menemukan pelanggan awal.",
    materi: ["Validasi ide bisnis", "Menghitung modal awal", "Mencari 10 pelanggan pertama", "Kesalahan umum pebisnis pemula"],
    rundown: [
      { jam: "07:30", agenda: "Registrasi ulang & pembagian ID card" },
      { jam: "08:00", agenda: "Pembukaan oleh panitia" },
      { jam: "08:15", agenda: "Sesi 1: Dari ide ke model bisnis" },
      { jam: "09:45", agenda: "Coffee break & networking" },
      { jam: "10:15", agenda: "Sesi 2: Modal kecil, langkah besar" },
      { jam: "11:30", agenda: "Tanya jawab & doorprize" },
      { jam: "12:00", agenda: "Penutupan & foto bersama" }
    ]
  },
  {
    id: "s2",
    judul: "Digital Marketing untuk UMKM",
    kategori: "Marketing",
    tanggal: "2027-01-23",
    jamMulai: "09:00",
    jamSelesai: "15:00",
    lokasi: "Ruang Seminar 2, Gedung Wira Convention, Serang",
    pembicara: "Ayu Lestari",
    jabatanPembicara: "Digital Marketing Strategist",
    kuota: 120,
    harga: { reguler: 100000, vip: 200000, mahasiswa: 65000 },
    ringkasan: "Strategi konten media sosial, iklan berbiaya rendah, dan cara membaca data penjualan online untuk UMKM.",
    materi: ["Menentukan target pasar", "Kalender konten media sosial", "Iklan berbayar dengan budget kecil", "Membaca insight & data penjualan"],
    rundown: [
      { jam: "08:30", agenda: "Registrasi ulang" },
      { jam: "09:00", agenda: "Pembukaan" },
      { jam: "09:15", agenda: "Sesi 1: Mengenal pelanggan digital" },
      { jam: "10:45", agenda: "Sesi 2: Konten yang menjual" },
      { jam: "12:00", agenda: "Ishoma" },
      { jam: "13:00", agenda: "Workshop: Bikin iklan pertama" },
      { jam: "14:30", agenda: "Tanya jawab" },
      { jam: "15:00", agenda: "Penutupan" }
    ]
  },
  {
    id: "s3",
    judul: "Strategi Pendanaan & Pitching",
    kategori: "Keuangan",
    tanggal: "2027-01-30",
    jamMulai: "13:00",
    jamSelesai: "17:00",
    lokasi: "Aula Utama, Gedung Wira Convention, Serang",
    pembicara: "Rizky Hidayat",
    jabatanPembicara: "Angel Investor & Mentor Startup",
    kuota: 100,
    harga: { reguler: 120000, vip: 250000, mahasiswa: 80000 },
    ringkasan: "Mengenal sumber pendanaan usaha, menyusun pitch deck, dan simulasi pitching di depan investor.",
    materi: ["Jenis-jenis pendanaan usaha", "Menyusun pitch deck 10 slide", "Valuasi sederhana", "Simulasi pitching"],
    rundown: [
      { jam: "12:30", agenda: "Registrasi ulang" },
      { jam: "13:00", agenda: "Pembukaan" },
      { jam: "13:15", agenda: "Sesi 1: Peta sumber pendanaan" },
      { jam: "14:30", agenda: "Coffee break" },
      { jam: "14:45", agenda: "Sesi 2: Pitch deck yang meyakinkan" },
      { jam: "16:00", agenda: "Simulasi pitching 3 peserta terpilih" },
      { jam: "17:00", agenda: "Penutupan" }
    ]
  },
  {
    id: "s4",
    judul: "Membangun Brand yang Dipercaya",
    kategori: "Branding",
    tanggal: "2027-02-06",
    jamMulai: "08:30",
    jamSelesai: "12:30",
    lokasi: "Ruang Seminar 1, Gedung Wira Convention, Serang",
    pembicara: "Nadia Putri",
    jabatanPembicara: "Brand Consultant",
    kuota: 80,
    harga: { reguler: 85000, vip: 170000, mahasiswa: 55000 },
    ringkasan: "Cara membangun identitas merek, cerita brand, dan kepercayaan pelanggan tanpa biaya besar.",
    materi: ["Identitas visual sederhana", "Brand story", "Membangun kepercayaan lewat ulasan", "Studi kasus brand lokal"],
    rundown: [
      { jam: "08:00", agenda: "Registrasi ulang" },
      { jam: "08:30", agenda: "Pembukaan" },
      { jam: "08:45", agenda: "Sesi 1: Apa itu brand?" },
      { jam: "10:00", agenda: "Coffee break" },
      { jam: "10:15", agenda: "Sesi 2: Cerita di balik merek" },
      { jam: "11:30", agenda: "Studi kasus & tanya jawab" },
      { jam: "12:30", agenda: "Penutupan" }
    ]
  }
];

const JENIS_TIKET = {
  reguler: { label: "Reguler", keterangan: "Akses seminar + e-sertifikat" },
  vip: { label: "VIP", keterangan: "Kursi depan, makan siang, sesi foto dengan pembicara" },
  mahasiswa: { label: "Mahasiswa", keterangan: "Harga khusus, wajib menunjukkan KTM" }
};

const KODE_PROMO = {
  WIRA10: 10,
  UNPAM15: 15
};
