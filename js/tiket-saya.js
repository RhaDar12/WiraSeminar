let filterStatus = "Semua";

$(function () {
  tampilkanTiket();

  $("#filterStatus").on("click", ".chip", function () {
    $("#filterStatus .chip").removeClass("aktif");
    $(this).addClass("aktif");
    filterStatus = $(this).data("status");
    tampilkanTiket();
  });

  $("#daftarTiket").on("click", ".lihat-etiket", function () {
    const kartu = $(this).closest(".tiket");
    kartu.find(".konfirmasi").slideUp(150);
    kartu.find(".e-tiket").slideToggle(250);
    const terbuka = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !terbuka).text(terbuka ? "Lihat E-Tiket" : "Tutup E-Tiket");
  });

  $("#daftarTiket").on("click", ".minta-batal", function () {
    const kartu = $(this).closest(".tiket");
    kartu.find(".e-tiket").slideUp(150);
    kartu.find(".konfirmasi").slideDown(200);
  });

  $("#daftarTiket").on("click", ".tidak-jadi", function () {
    $(this).closest(".konfirmasi").slideUp(150);
  });

  $("#daftarTiket").on("click", ".ya-batal", function () {
    batalkanTiket($(this).data("kode"));
  });
});

function tampilkanTiket() {
  const semua = ambilData(KEY_PESANAN, []);
  const wadah = document.getElementById("daftarTiket");
  wadah.innerHTML = "";

  let jumlahAktif = 0;
  let totalBelanja = 0;
  semua.forEach(function (p) {
    if (p.status === "Aktif") {
      jumlahAktif++;
      totalBelanja += p.total;
    }
  });
  document.getElementById("ringkasTiket").textContent =
    semua.length + " pesanan · " + jumlahAktif + " aktif · total " + formatRupiah(totalBelanja);

  const hasil = semua.filter(function (p) {
    return filterStatus === "Semua" || p.status === filterStatus;
  });

  if (hasil.length === 0) {
    wadah.innerHTML = semua.length === 0
      ? '<div class="kosong"><p style="margin-bottom:14px">Kamu belum memesan tiket apa pun.</p><a href="tiket.html" class="tombol tombol--utama">Pesan Tiket Sekarang</a></div>'
      : '<div class="kosong">Tidak ada tiket dengan status "' + filterStatus + '".</div>';
    return;
  }

  hasil.forEach(function (p) {
    wadah.appendChild(buatKartuTiket(p));
  });
}

function buatKartuTiket(p) {
  const s = cariSeminar(p.idSeminar);
  const aktif = p.status === "Aktif";
  const kartu = document.createElement("article");
  kartu.className = "tiket" + (aktif ? "" : " batal");

  const badge = aktif
    ? '<span class="badge">Aktif</span>'
    : '<span class="badge badge--merah">Dibatalkan</span>';

  const tombol = aktif
    ? '<button type="button" class="tombol tombol--gelap tombol--kecil lihat-etiket" aria-expanded="false">Lihat E-Tiket</button>' +
      '<button type="button" class="tombol tombol--bahaya tombol--kecil minta-batal">Batalkan</button>'
    : "";

  kartu.innerHTML =
    '<div class="tiket-utama">' +
      badge + ' <span class="badge badge--abu">' + JENIS_TIKET[p.jenis].label + "</span>" +
      "<h3>" + s.judul + "</h3>" +
      '<div class="tiket-meta">' +
        "<span>" + formatTanggal(s.tanggal) + "</span>" +
        "<span>" + s.jamMulai + " WIB</span>" +
        "<span>" + p.jumlah + " tiket</span>" +
        "<span>" + p.kode + "</span>" +
      "</div>" +
    "</div>" +
    '<div class="tiket-samping">' +
      "<strong>" + formatRupiah(p.total) + "</strong>" +
      '<div class="tiket-tombol">' + tombol + "</div>" +
    "</div>" +
    '<div class="e-tiket">' +
      '<div class="e-tiket-isi">' +
        buatPolaQR(p.kode) +
        "<dl>" +
          "<dt>Kode</dt><dd>" + p.kode + "</dd>" +
          "<dt>Nama</dt><dd>" + p.nama + "</dd>" +
          "<dt>Email</dt><dd>" + p.email + "</dd>" +
          (p.nim ? "<dt>NIM</dt><dd>" + p.nim + "</dd>" : "") +
          "<dt>Lokasi</dt><dd>" + s.lokasi + "</dd>" +
          "<dt>Pembayaran</dt><dd>" + p.bayar + "</dd>" +
          (p.diskon > 0 ? "<dt>Diskon</dt><dd>" + formatRupiah(p.diskon) + " (" + p.keteranganDiskon + ")</dd>" : "") +
        "</dl>" +
      "</div>" +
    "</div>" +
    '<div class="konfirmasi">' +
      '<div class="konfirmasi-isi">' +
        "<span>Yakin membatalkan tiket <strong>" + p.kode + "</strong>? Kursi akan dikembalikan ke kuota.</span>" +
        '<span style="display:flex;gap:8px">' +
          '<button type="button" class="tombol tombol--garis tombol--kecil tidak-jadi">Tidak</button>' +
          '<button type="button" class="tombol tombol--bahaya tombol--kecil ya-batal" data-kode="' + p.kode + '">Ya, batalkan</button>' +
        "</span>" +
      "</div>" +
    "</div>";

  return kartu;
}

function batalkanTiket(kode) {
  const semua = ambilData(KEY_PESANAN, []);
  for (let i = 0; i < semua.length; i++) {
    if (semua[i].kode === kode) {
      semua[i].status = "Dibatalkan";
      break;
    }
  }
  simpanData(KEY_PESANAN, semua);
  tampilkanTiket();
  tampilkanToast("Tiket " + kode + " dibatalkan.");
}

function buatPolaQR(kode) {
  let angka = 0;
  for (let i = 0; i < kode.length; i++) {
    angka = (angka * 31 + kode.charCodeAt(i)) % 2147483647;
  }
  let sel = "";
  for (let baris = 0; baris < 11; baris++) {
    for (let kolom = 0; kolom < 11; kolom++) {
      const pojok = (baris < 3 && kolom < 3) || (baris < 3 && kolom > 7) || (baris > 7 && kolom < 3);
      angka = (angka * 1103515245 + 12345) % 2147483648;
      const isi = pojok || angka % 3 !== 0;
      sel += isi ? "<i></i>" : '<i class="p"></i>';
    }
  }
  return '<div class="qr" aria-hidden="true">' + sel + "</div>";
}
