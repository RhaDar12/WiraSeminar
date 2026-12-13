const MAKS_TIKET = 10;
let promoAktif = null;

document.addEventListener("DOMContentLoaded", function () {
  isiPilihanSeminar();
  isiDataPeserta();
  tampilkanPilihanTiket();
  hitungTotal();
  pasangEvent();
});

function isiPilihanSeminar() {
  const select = document.getElementById("pilihSeminar");
  const idDariUrl = new URLSearchParams(location.search).get("seminar");

  DATA_SEMINAR.forEach(function (s) {
    const opsi = document.createElement("option");
    opsi.value = s.id;
    const sisa = sisaKuota(s.id);
    opsi.textContent = s.judul + " (" + formatTanggalPendek(s.tanggal) + ")" + (sisa <= 0 ? ", HABIS" : "");
    opsi.disabled = sisa <= 0;
    select.appendChild(opsi);
  });

  if (idDariUrl && cariSeminar(idDariUrl)) select.value = idDariUrl;
}

function isiDataPeserta() {
  const peserta = pesertaAktif();
  const info = document.getElementById("infoPeserta");

  if (peserta) {
    document.getElementById("namaPemesan").value = peserta.nama;
    document.getElementById("emailPemesan").value = peserta.email;
    document.getElementById("nimTiket").value = peserta.nim || "";
    info.innerHTML = "Memesan sebagai <strong>" + peserta.nama + "</strong> (" + peserta.status + "). Data diambil dari pendaftaran peserta.";
  } else {
    info.innerHTML = 'Belum terdaftar sebagai peserta? <a href="daftar.html"><u>Daftar dulu</u></a> supaya data terisi otomatis, atau isi manual di bawah.';
  }
}

function tampilkanPilihanTiket() {
  const seminar = cariSeminar(document.getElementById("pilihSeminar").value);
  const wadah = document.getElementById("pilihanTiket");
  const pilihanSebelumnya = jenisTerpilih();
  const peserta = pesertaAktif();
  wadah.innerHTML = "";

  for (const jenis in seminar.harga) {
    const label = document.createElement("label");
    label.className = "opsi";
    label.innerHTML =
      '<input type="radio" name="jenis" value="' + jenis + '">' +
      '<span class="opsi-teks"><strong>' + JENIS_TIKET[jenis].label + "</strong><small>" + JENIS_TIKET[jenis].keterangan + "</small></span>" +
      '<span class="opsi-harga">' + formatRupiah(seminar.harga[jenis]) + "</span>";
    wadah.appendChild(label);
  }

  let pilihAwal = pilihanSebelumnya;
  if (!pilihAwal && peserta) pilihAwal = peserta.status === "Mahasiswa" ? "mahasiswa" : "reguler";
  if (pilihAwal) {
    const radio = wadah.querySelector('input[value="' + pilihAwal + '"]');
    if (radio) radio.checked = true;
  }

  perbaruiTampilanOpsi("jenis");
  aturKolomNim();
  tampilkanInfoKuota(seminar);
}

function tampilkanInfoKuota(seminar) {
  const sisa = sisaKuota(seminar.id);
  document.getElementById("infoKuota").textContent =
    formatTanggal(seminar.tanggal) + ", sisa " + sisa + " dari " + seminar.kuota + " kursi";
}

function pasangEvent() {
  const inputJumlah = document.getElementById("jumlah");

  document.getElementById("pilihSeminar").addEventListener("change", function () {
    tampilkanPilihanTiket();
    hitungTotal();
  });

  document.getElementById("pilihanTiket").addEventListener("change", function () {
    perbaruiTampilanOpsi("jenis");
    aturKolomNim();
    hitungTotal();
  });

  document.getElementById("tambah").addEventListener("click", function () {
    ubahJumlah(1);
  });
  document.getElementById("kurang").addEventListener("click", function () {
    ubahJumlah(-1);
  });
  inputJumlah.addEventListener("change", function () {
    ubahJumlah(0);
  });

  document.getElementById("pakaiPromo").addEventListener("click", terapkanPromo);
  document.getElementById("promo").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      terapkanPromo();
    }
  });

  document.querySelectorAll('input[name="bayar"]').forEach(function (r) {
    r.addEventListener("change", function () { perbaruiTampilanOpsi("bayar"); });
  });

  ["namaPemesan", "emailPemesan", "nimTiket"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () { this.classList.remove("salah"); });
  });

  document.getElementById("formTiket").addEventListener("submit", function (e) {
    e.preventDefault();
    prosesPesanan();
  });

  document.getElementById("pesanLagi").addEventListener("click", function () {
    document.getElementById("modalSukses").classList.remove("tampil");
    document.getElementById("jumlah").value = 1;
    promoAktif = null;
    document.getElementById("promo").value = "";
    document.getElementById("infoPromo").textContent = "";
    tampilkanPilihanTiket();
    hitungTotal();
    window.scrollTo(0, 0);
  });
}

function ubahJumlah(delta) {
  const input = document.getElementById("jumlah");
  let nilai = parseInt(input.value, 10) || 1;
  nilai += delta;
  if (nilai < 1) nilai = 1;
  if (nilai > MAKS_TIKET) {
    nilai = MAKS_TIKET;
    tampilkanToast("Maksimal " + MAKS_TIKET + " tiket per pesanan.", "gagal");
  }
  input.value = nilai;
  hitungTotal();
}

function terapkanPromo() {
  const kode = document.getElementById("promo").value.trim().toUpperCase();
  const info = document.getElementById("infoPromo");

  if (kode === "") {
    promoAktif = null;
    info.textContent = "";
  } else if (KODE_PROMO[kode]) {
    promoAktif = { kode: kode, persen: KODE_PROMO[kode] };
    info.textContent = "Kode " + kode + " dipakai: diskon " + KODE_PROMO[kode] + "%.";
    info.style.color = "var(--hijau)";
  } else {
    promoAktif = null;
    info.textContent = "Kode promo tidak dikenal.";
    info.style.color = "var(--merah)";
  }
  hitungTotal();
}

function jenisTerpilih() {
  const r = document.querySelector('input[name="jenis"]:checked');
  return r ? r.value : null;
}

function hitungPesanan() {
  const seminar = cariSeminar(document.getElementById("pilihSeminar").value);
  const jenis = jenisTerpilih();
  const jumlah = parseInt(document.getElementById("jumlah").value, 10) || 1;

  let hargaSatuan = 0;
  switch (jenis) {
    case "reguler":
      hargaSatuan = seminar.harga.reguler;
      break;
    case "vip":
      hargaSatuan = seminar.harga.vip;
      break;
    case "mahasiswa":
      hargaSatuan = seminar.harga.mahasiswa;
      break;
    default:
      hargaSatuan = 0;
  }

  const subtotal = hargaSatuan * jumlah;
  let persenDiskon = 0;
  const keteranganDiskon = [];

  if (promoAktif) {
    persenDiskon += promoAktif.persen;
    keteranganDiskon.push(promoAktif.kode + " " + promoAktif.persen + "%");
  }
  if (jumlah >= 5) {
    persenDiskon += 5;
    keteranganDiskon.push("Rombongan 5%");
  }

  const diskon = Math.round(subtotal * persenDiskon / 100);
  const total = subtotal - diskon;

  return {
    seminar: seminar,
    jenis: jenis,
    jumlah: jumlah,
    hargaSatuan: hargaSatuan,
    subtotal: subtotal,
    persenDiskon: persenDiskon,
    keteranganDiskon: keteranganDiskon.join(" + "),
    diskon: diskon,
    total: total
  };
}

function hitungTotal() {
  const h = hitungPesanan();
  document.getElementById("rSeminar").textContent = h.seminar.judul;
  document.getElementById("rTanggal").textContent = formatTanggalPendek(h.seminar.tanggal);
  document.getElementById("rJenis").textContent = h.jenis ? JENIS_TIKET[h.jenis].label : "-";
  document.getElementById("rHarga").textContent = h.jenis ? formatRupiah(h.hargaSatuan) : "-";
  document.getElementById("rJumlah").textContent = h.jumlah + " tiket";
  document.getElementById("rSubtotal").textContent = formatRupiah(h.subtotal);
  document.getElementById("rDiskon").textContent = "-" + formatRupiah(h.diskon) + (h.persenDiskon ? " (" + h.keteranganDiskon + ")" : "");
  document.getElementById("rTotal").textContent = formatRupiah(h.total);
}

function perbaruiTampilanOpsi(namaRadio) {
  document.querySelectorAll('input[name="' + namaRadio + '"]').forEach(function (r) {
    r.closest(".opsi").classList.toggle("dipilih", r.checked);
  });
  const slot = document.getElementById("salah-" + namaRadio);
  if (slot) slot.textContent = "";
}

function aturKolomNim() {
  const grup = document.getElementById("grupNimTiket");
  grup.classList.toggle("tersembunyi", jenisTerpilih() !== "mahasiswa");
}

function tulisSalah(id, pesan, idInput) {
  document.getElementById("salah-" + id).textContent = pesan;
  if (idInput) document.getElementById(idInput).classList.add("salah");
}

function prosesPesanan() {
  document.querySelectorAll("#formTiket .pesan-salah").forEach(function (el) { el.textContent = ""; });

  const h = hitungPesanan();
  const nama = document.getElementById("namaPemesan").value.trim();
  const email = document.getElementById("emailPemesan").value.trim().toLowerCase();
  const nim = document.getElementById("nimTiket").value.trim();
  const bayar = document.querySelector('input[name="bayar"]:checked');
  let valid = true;

  if (sisaKuota(h.seminar.id) < h.jumlah) {
    tulisSalah("seminar", "Kursi tidak cukup. Sisa " + sisaKuota(h.seminar.id) + " kursi.");
    valid = false;
  }
  if (!h.jenis) {
    tulisSalah("jenis", "Pilih jenis tiket.");
    valid = false;
  }
  if (h.jenis === "mahasiswa" && !/^[0-9]{8,15}$/.test(nim)) {
    tulisSalah("nim", "Tiket mahasiswa wajib NIM (angka, 8 sampai 15 digit).", "nimTiket");
    valid = false;
  }
  if (nama.length < 3) {
    tulisSalah("nama", "Nama pemesan minimal 3 huruf.", "namaPemesan");
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    tulisSalah("email", "Format email belum benar.", "emailPemesan");
    valid = false;
  }
  if (!bayar) {
    tulisSalah("bayar", "Pilih metode pembayaran.");
    valid = false;
  }

  if (!valid) {
    tampilkanToast("Masih ada data yang perlu diperbaiki.", "gagal");
    const pertama = document.querySelector("#formTiket .pesan-salah:not(:empty)");
    if (pertama) pertama.closest(".grup").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const pesanan = {
    kode: buatKodePesanan(),
    idSeminar: h.seminar.id,
    jenis: h.jenis,
    jumlah: h.jumlah,
    hargaSatuan: h.hargaSatuan,
    subtotal: h.subtotal,
    diskon: h.diskon,
    keteranganDiskon: h.keteranganDiskon,
    total: h.total,
    nama: nama,
    email: email,
    nim: h.jenis === "mahasiswa" ? nim : "",
    bayar: bayar.value,
    status: "Aktif",
    tanggalPesan: new Date().toISOString()
  };

  const semua = ambilData(KEY_PESANAN, []);
  semua.unshift(pesanan);
  simpanData(KEY_PESANAN, semua);

  document.getElementById("teksPesanan").textContent =
    pesanan.jumlah + " tiket " + JENIS_TIKET[pesanan.jenis].label + " untuk \"" + h.seminar.judul + "\". Total " + formatRupiah(pesanan.total) + " via " + pesanan.bayar + ".";
  document.getElementById("kodePesanan").textContent = pesanan.kode;
  document.getElementById("modalSukses").classList.add("tampil");
  tampilkanInfoKuota(h.seminar);
}

function buatKodePesanan() {
  const huruf = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let kode = "WIRA-";
  for (let i = 0; i < 6; i++) {
    kode += huruf.charAt(Math.floor(Math.random() * huruf.length));
  }
  return kode;
}
