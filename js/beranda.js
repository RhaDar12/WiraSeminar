document.addEventListener("DOMContentLoaded", function () {
  tampilkanStatistik();
  buatTombolFilter();
  tampilkanSeminar("Semua");
  mulaiHitungMundur();
  aturModal();
});

function tampilkanStatistik() {
  let totalKuota = 0;
  let totalTerjual = 0;

  for (const seminar of DATA_SEMINAR) {
    totalKuota += seminar.kuota;
    totalTerjual += hitungTerjual(seminar.id);
  }
  document.getElementById("statSeminar").textContent = DATA_SEMINAR.length;
  document.getElementById("statKuota").textContent = totalKuota;
  document.getElementById("statPeserta").textContent = ambilData(KEY_PESERTA, []).length;
  document.getElementById("statTerjual").textContent = totalTerjual;
}

function buatTombolFilter() {
  const wadah = document.getElementById("filterKategori");
  const kategori = ["Semua"];
  DATA_SEMINAR.forEach(function (s) {
    if (!kategori.includes(s.kategori)) kategori.push(s.kategori);
  });

  kategori.forEach(function (nama, i) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "chip" + (i === 0 ? " aktif" : "");
    tombol.textContent = nama;
    tombol.dataset.kategori = nama;
    wadah.appendChild(tombol);
  });

  $("#filterKategori").on("click", ".chip", function () {
    $(".chip").removeClass("aktif");
    $(this).addClass("aktif");
    const pilihan = $(this).data("kategori");
    $("#gridSeminar").fadeOut(150, function () {
      tampilkanSeminar(pilihan);
      $(this).fadeIn(200);
    });
  });
}

function tampilkanSeminar(kategori) {
  const grid = document.getElementById("gridSeminar");
  grid.innerHTML = "";

  const hasil = DATA_SEMINAR.filter(function (s) {
    return kategori === "Semua" || s.kategori === kategori;
  });

  hasil.forEach(function (s) {
    const sisa = sisaKuota(s.id);
    const persen = Math.round(((s.kuota - sisa) / s.kuota) * 100);
    const hargaTermurah = Math.min(s.harga.reguler, s.harga.vip, s.harga.mahasiswa);
    const nomor = DATA_SEMINAR.indexOf(s) + 1;

    let badgeKuota;
    if (sisa <= 0) {
      badgeKuota = '<span class="badge badge--merah">Habis</span>';
    } else if (sisa <= 20) {
      badgeKuota = '<span class="badge badge--kuning">Sisa ' + sisa + ' kursi</span>';
    } else {
      badgeKuota = '<span class="badge">Tersedia</span>';
    }

    const baris = document.createElement("article");
    baris.className = "baris-seminar";
    baris.innerHTML =
      '<span class="bs-no">' + String(nomor).padStart(2, "0") + "</span>" +
      '<div class="bs-utama">' +
        '<span class="bs-kategori">' + s.kategori + "</span>" +
        "<h3>" + s.judul + "</h3>" +
        '<p class="ringkas">' + s.ringkasan + "</p>" +
      "</div>" +
      '<ul class="bs-info">' +
        "<li><span>Tanggal</span>" + formatTanggal(s.tanggal) + "</li>" +
        "<li><span>Waktu</span>" + s.jamMulai + " sampai " + s.jamSelesai + " WIB</li>" +
        "<li><span>Pembicara</span>" + s.pembicara + "</li>" +
      "</ul>" +
      '<div class="bs-aksi">' +
        badgeKuota +
        '<div class="harga-mulai"><small>Mulai dari</small><strong>' + formatRupiah(hargaTermurah) + "</strong></div>" +
        '<div class="bar-kuota" aria-hidden="true"><div style="width:' + persen + '%"></div></div>' +
        '<span class="teks-kuota">' + (s.kuota - sisa) + " / " + s.kuota + " kursi terisi</span>" +
        '<div class="kartu-aksi">' +
          '<button type="button" class="tombol tombol--garis tombol--kecil tombol-detail" data-id="' + s.id + '">Detail</button>' +
          '<a class="tombol tombol--utama tombol--kecil" href="tiket.html?seminar=' + s.id + '">Pesan</a>' +
        "</div>" +
      "</div>";
    grid.appendChild(baris);
  });
}

function mulaiHitungMundur() {
  const seminar = seminarTerdekat();
  if (!seminar) {
    document.getElementById("hitungJudul").textContent = "Belum ada seminar terjadwal";
    document.getElementById("hitungMundur").classList.add("tersembunyi");
    return;
  }

  document.getElementById("hitungJudul").textContent = seminar.judul;
  document.getElementById("hitungMeta").textContent = formatTanggal(seminar.tanggal) + ", pukul " + seminar.jamMulai + " WIB";
  document.getElementById("hitungTombol").href = "tiket.html?seminar=" + seminar.id;

  const target = new Date(seminar.tanggal + "T" + seminar.jamMulai + ":00").getTime();

  function perbarui() {
    let selisih = Math.max(0, target - Date.now());
    const hari = Math.floor(selisih / 86400000);
    const jam = Math.floor((selisih % 86400000) / 3600000);
    const menit = Math.floor((selisih % 3600000) / 60000);
    const detik = Math.floor((selisih % 60000) / 1000);
    document.getElementById("hHari").textContent = hari;
    document.getElementById("hJam").textContent = String(jam).padStart(2, "0");
    document.getElementById("hMenit").textContent = String(menit).padStart(2, "0");
    document.getElementById("hDetik").textContent = String(detik).padStart(2, "0");
  }

  perbarui();
  setInterval(perbarui, 1000);
}

function aturModal() {
  const modal = document.getElementById("modalDetail");
  const konten = document.getElementById("modalKonten");
  let tombolAsal = null;

  document.getElementById("gridSeminar").addEventListener("click", function (e) {
    const tombol = e.target.closest(".tombol-detail");
    if (!tombol) return;
    tombolAsal = tombol;
    bukaModal(tombol.dataset.id);
  });

  function bukaModal(id) {
    const s = cariSeminar(id);
    let daftarMateri = "";
    for (let i = 0; i < s.materi.length; i++) {
      daftarMateri += "<li>" + s.materi[i] + "</li>";
    }
    let barisHarga = "";
    for (const jenis in s.harga) {
      barisHarga += "<tr><td>" + JENIS_TIKET[jenis].label + "<br><small style=\"color:#5d6b6c\">" + JENIS_TIKET[jenis].keterangan + "</small></td><td>" + formatRupiah(s.harga[jenis]) + "</td></tr>";
    }

    konten.innerHTML =
      '<span class="badge badge--abu">' + s.kategori + "</span>" +
      '<h3 id="modalJudul">' + s.judul + "</h3>" +
      '<p style="color:#5d6b6c">' + s.ringkasan + "</p>" +
      '<h4>Waktu & tempat</h4><ul class="info-baris">' +
        "<li><span>Waktu</span><span>" + formatTanggal(s.tanggal) + ", " + s.jamMulai + " sampai " + s.jamSelesai + " WIB</span></li>" +
        "<li><span>Lokasi</span><span>" + s.lokasi + "</span></li>" +
        "<li><span>Pembicara</span><span>" + s.pembicara + " (" + s.jabatanPembicara + ")</span></li>" +
        "<li><span>Kuota</span><span>Sisa " + sisaKuota(s.id) + " dari " + s.kuota + " kursi</span></li>" +
      "</ul>" +
      '<h4>Materi</h4><ul class="daftar-materi">' + daftarMateri + "</ul>" +
      '<h4>Harga tiket</h4><table class="tabel-harga">' + barisHarga + "</table>" +
      '<div class="hero-aksi" style="margin-top:22px">' +
        '<a href="tiket.html?seminar=' + s.id + '" class="tombol tombol--utama">Pesan Tiket</a>' +
        '<a href="jadwal.html?seminar=' + s.id + '" class="tombol tombol--garis">Lihat Rundown</a>' +
      "</div>";

    modal.classList.add("tampil");
    document.getElementById("modalTutup").focus();
  }

  function tutupModal() {
    modal.classList.remove("tampil");
    if (tombolAsal) tombolAsal.focus();
  }

  document.getElementById("modalTutup").addEventListener("click", tutupModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) tutupModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("tampil")) tutupModal();
  });
}

$(function () {
  $(".faq-tanya").on("click", function () {
    const item = $(this).closest(".faq-item");
    const sedangBuka = item.hasClass("buka");

    $(".faq-item").removeClass("buka").find(".faq-jawab").slideUp(200);
    $(".faq-tanya").attr("aria-expanded", "false");

    if (!sedangBuka) {
      item.addClass("buka").find(".faq-jawab").slideDown(200);
      $(this).attr("aria-expanded", "true");
    }
  });
});
