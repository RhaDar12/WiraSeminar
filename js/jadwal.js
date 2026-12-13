let seminarAktif = DATA_SEMINAR[0];

document.addEventListener("DOMContentLoaded", function () {

  const idDariUrl = new URLSearchParams(location.search).get("seminar");
  if (idDariUrl && cariSeminar(idDariUrl)) {
    seminarAktif = cariSeminar(idDariUrl);
  }

  buatTab();
  tampilkanJadwal(seminarAktif);

  document.getElementById("cariAgenda").addEventListener("input", function () {
    saringAgenda(this.value);
  });
});

function buatTab() {
  const wadah = document.getElementById("tabJadwal");
  DATA_SEMINAR.forEach(function (s) {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "tab" + (s.id === seminarAktif.id ? " aktif" : "");
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", s.id === seminarAktif.id);
    tab.dataset.id = s.id;
    tab.innerHTML = "<small>" + formatTanggalPendek(s.tanggal) + "</small><strong>" + s.judul + "</strong>";
    wadah.appendChild(tab);
  });

  $("#tabJadwal").on("click", ".tab", function () {
    $(".tab").removeClass("aktif").attr("aria-selected", "false");
    $(this).addClass("aktif").attr("aria-selected", "true");
    seminarAktif = cariSeminar($(this).data("id"));
    $("#cariAgenda").val("");
    $("#timeline, #panelInfo").fadeOut(120, function () {
      tampilkanJadwal(seminarAktif);
      $(this).fadeIn(180);
    });
  });
}

function tampilkanJadwal(s) {
  document.getElementById("panelInfo").innerHTML =
    '<span class="badge badge--abu">' + s.kategori + "</span>" +
    "<h2>" + s.judul + "</h2>" +
    '<ul class="info-baris">' +
      "<li><span>Tanggal</span><span>" + formatTanggal(s.tanggal) + "</span></li>" +
      "<li><span>Waktu</span><span>" + s.jamMulai + " sampai " + s.jamSelesai + " WIB</span></li>" +
      "<li><span>Lokasi</span><span>" + s.lokasi + "</span></li>" +
      "<li><span>Pembicara</span><span>" + s.pembicara + "</span></li>" +
    "</ul>" +
    '<a href="tiket.html?seminar=' + s.id + '" class="tombol tombol--utama tombol--penuh">Pesan Tiket</a>';

  const timeline = document.getElementById("timeline");
  timeline.innerHTML = "";
  s.rundown.forEach(function (acara) {
    const li = document.createElement("li");
    li.innerHTML = '<span class="jam">' + acara.jam + '</span><span class="agenda">' + acara.agenda + "</span>";
    timeline.appendChild(li);
  });
  document.getElementById("agendaKosong").classList.add("tersembunyi");
}

function saringAgenda(kataKunci) {
  const kunci = kataKunci.trim().toLowerCase();
  const semuaBaris = document.querySelectorAll("#timeline li");
  let jumlahTampil = 0;

  for (let i = 0; i < semuaBaris.length; i++) {
    const teks = semuaBaris[i].textContent.toLowerCase();
    if (kunci === "" || teks.includes(kunci)) {
      semuaBaris[i].style.display = "";
      jumlahTampil++;
    } else {
      semuaBaris[i].style.display = "none";
    }
  }

  document.getElementById("agendaKosong").classList.toggle("tersembunyi", jumlahTampil > 0);
}
