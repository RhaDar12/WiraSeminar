<div align="center">

# WiraSeminar

**Aplikasi web pengelolaan seminar kewirausahaan: informasi seminar, pendaftaran peserta, pemesanan tiket, dan jadwal kegiatan.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![jQuery](https://img.shields.io/badge/jQuery_3.7.1-0769AD?style=flat-square&logo=jquery&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

[**Lihat Demo**](https://rhadar12.github.io/wiraseminar/) | [Penjelasan Kode](PENJELASAN-KODE.md)

![Beranda WiraSeminar](docs/beranda.jpg)

</div>

---

## Tentang Proyek

WiraSeminar adalah proyek **Ujian Akhir Semester (UAS) Pemrograman Web 1**, Program Studi Sistem Informasi, Universitas Pamulang Kampus Serang, Semester Ganjil 2026/2027.

| | |
|---|---|
| **Nama** | Rhafa Darma Nakaula |
| **NIM** | 241091700657 |
| **Kelas** | 05SISP009 |
| **Paket soal** | D (Project) |
| **No. absen** | 25 |
| **Tema** | Event & Ticket Management |
| **Studi kasus** | Seminar Kewirausahaan |

Website ini dipakai panitia seminar kewirausahaan untuk menampilkan informasi seminar, menerima pendaftaran peserta, menjual tiket, dan menampilkan jadwal kegiatan. Semuanya berjalan di browser tanpa backend; data peserta dan pesanan disimpan di **LocalStorage**.

## Fitur Utama

| No | Fitur | Halaman | Yang bisa dilakukan |
|:--:|-------|---------|---------------------|
| 1 | **Informasi Seminar** | `index.html` | Melihat daftar seminar, menyaring per kategori, membuka detail (materi, pembicara, harga), dan melihat hitung mundur ke seminar terdekat. |
| 2 | **Pendaftaran Peserta** | `daftar.html` | Mendaftar sebagai peserta umum atau mahasiswa dengan validasi form lengkap. |
| 3 | **Pemesanan Tiket** | `tiket.html` | Memilih seminar dan jenis tiket, mengatur jumlah, memakai kode promo, melihat total yang dihitung otomatis, dan memesan dengan pengecekan kuota. |
| 4 | **Jadwal Kegiatan** | `jadwal.html` | Melihat rundown tiap seminar lewat tab dan mencari agenda tertentu. |
| 5 | **Riwayat Tiket** | `tiket-saya.html` | Melihat e-tiket, menyaring status pesanan, dan membatalkan tiket (kursi kembali ke kuota). |

Fitur pendukung: statistik real-time (peserta & tiket terjual), FAQ, notifikasi toast, menu responsif untuk HP, dan dukungan *reduced motion*.

## Tangkapan Layar

<table>
  <tr>
    <td width="50%"><img src="docs/daftar-seminar.jpg" alt="Daftar seminar bernomor dengan filter kategori"><br><sub><b>Informasi Seminar</b>: daftar bernomor + filter kategori</sub></td>
    <td width="50%"><img src="docs/pesan-tiket.jpg" alt="Form pemesanan tiket dengan ringkasan harga"><br><sub><b>Pesan Tiket</b>: total dihitung otomatis dengan diskon</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/jadwal.jpg" alt="Halaman jadwal kegiatan dengan tab dan timeline"><br><sub><b>Jadwal Kegiatan</b>: tab per seminar + pencarian agenda</sub></td>
    <td width="50%"><img src="docs/tiket-saya.jpg" alt="Halaman riwayat tiket dengan e-tiket"><br><sub><b>Tiket Saya</b>: e-tiket dan pembatalan</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/mobile.jpg" alt="Tampilan di HP: menu, daftar seminar, dan detail seminar" width="85%"><br><sub>Tampilan di HP: menu layar penuh, daftar seminar, dan detail seminar</sub></p>

## Teknologi

- **HTML5**: struktur semantik (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
- **CSS3**: variabel CSS, Grid & Flexbox, `@media` query untuk tampilan responsif, animasi `@keyframes`.
- **JavaScript**: function, selection (`if/else`, `switch`), looping (`for`, `for...of`, `for...in`, `forEach`), object, manipulasi DOM, dan `addEventListener`.
- **jQuery 3.7.1** (via CDN): filter kategori, accordion FAQ, tab jadwal, serta e-tiket dan konfirmasi pembatalan.
- **LocalStorage**: menyimpan data peserta dan pesanan dalam format JSON.
- **Google Fonts**: Inter Tight & Instrument Serif.

## Pemenuhan Ketentuan UAS

| Ketentuan | Implementasi |
|-----------|--------------|
| Dikerjakan individu | Proyek individu |
| Minimal 3 halaman HTML saling terhubung | 5 halaman dengan navigasi yang sama dan tautan antarhalaman (`tiket.html?seminar=s2`) |
| Minimal 5 fitur utama sesuai tema | Lihat tabel [Fitur Utama](#fitur-utama) |
| HTML5 & Semantic HTML | Semua halaman |
| CSS responsif | Breakpoint 1100px, 960px, 760px, 420px |
| JavaScript: function, selection, looping, object | `js/app.js`, `js/tiket.js` (`switch` jenis tiket), `js/data.js` (array of object) |
| DOM & EventListener | Daftar seminar, opsi tiket, timeline, dan kartu tiket dibuat dari data lewat DOM |
| jQuery minimal pada satu fitur | 4 fitur memakai jQuery |
| Validasi form | Form pendaftaran & pemesanan (wajib isi, regex email/HP/NIM, cek kuota) |
| LocalStorage | `wira_peserta`, `wira_peserta_aktif`, `wira_pesanan` |
| Dapat dijalankan melalui browser | Buka `index.html` atau link demo |

Pemetaan yang lebih rinci, termasuk letak tiap konsep di kode, ada di [PENJELASAN-KODE.md](PENJELASAN-KODE.md).

## Struktur Folder

```
wiraseminar/
├── index.html          # Beranda: hitung mundur, statistik, daftar seminar, FAQ
├── jadwal.html         # Jadwal kegiatan per seminar
├── daftar.html         # Form pendaftaran peserta
├── tiket.html          # Form pemesanan tiket + ringkasan harga
├── tiket-saya.html     # Riwayat tiket, e-tiket, pembatalan
├── css/
│   └── style.css       # Seluruh tampilan + aturan responsif
├── js/
│   ├── data.js         # Data seminar, jenis tiket, kode promo
│   ├── app.js          # Fungsi bersama: LocalStorage, format, navbar, toast
│   ├── beranda.js      # Logika Beranda
│   ├── jadwal.js       # Logika Jadwal
│   ├── daftar.js       # Logika Daftar Peserta
│   ├── tiket.js        # Logika Pesan Tiket
│   └── tiket-saya.js   # Logika Tiket Saya
├── docs/               # Tangkapan layar untuk README
├── PENJELASAN-KODE.md  # Penjelasan kode untuk video UAS
└── README.md
```

## Cara Menjalankan

**Online:** buka https://rhadar12.github.io/wiraseminar/

**Lokal:**

```bash
git clone https://github.com/RhaDar12/wiraseminar.git
cd wiraseminar
```

Lalu buka `index.html` langsung di browser. Tidak perlu instalasi apa pun. Koneksi internet dibutuhkan untuk memuat jQuery dan Google Fonts dari CDN.

## Alur Penggunaan

1. **Daftar Peserta**: isi data diri. Pilih *Mahasiswa* untuk memunculkan kolom NIM.
2. **Pesan Tiket**: data peserta terisi otomatis. Pilih seminar, jenis tiket, jumlah, dan metode pembayaran.
3. **Tiket Saya**: lihat e-tiket dengan kode `WIRA-XXXXXX`, atau batalkan jika berhalangan hadir.

### Aturan harga

| Kondisi | Potongan |
|---------|---------|
| Kode promo `WIRA10` | 10% |
| Kode promo `UNPAM15` | 15% |
| Membeli ≥ 5 tiket dalam satu pesanan | 5% tambahan |

Tiket **Mahasiswa** wajib mencantumkan NIM (8 sampai 15 digit angka). Maksimal 10 tiket per pesanan.

> **Catatan:** data tersimpan di LocalStorage browser masing-masing pengguna. Untuk mengulang dari awal, buka DevTools, masuk ke tab Application, pilih Local Storage, lalu hapus data situs ini.

## Desain

Tampilan mengikuti gaya *editorial* yang banyak dipakai situs pemenang [Awwwards](https://www.awwwards.com/): tipografi besar yang memadukan sans-serif dan serif miring, palet terbatas, garis tipis sebagai pemisah, daftar bernomor, dan teks berjalan (*marquee*).

| Warna | Kode | Dipakai untuk |
|-------|------|---------------|
| Kertas | `#f1ece3` | Latar utama |
| Tinta | `#151310` | Teks, tombol gelap, footer |
| Oranye | `#ff5a1f` | Aksen, tombol utama, penekanan |

Seluruh nama seminar, pembicara, dan lokasi pada aplikasi ini adalah data contoh fiktif untuk keperluan tugas.

---

<div align="center">
<sub>Dibuat untuk UAS Pemrograman Web 1, Universitas Pamulang Kampus Serang, 2026</sub>
</div>
