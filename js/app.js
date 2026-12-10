const KEY_PESERTA = "wira_peserta";
const KEY_PESERTA_AKTIF = "wira_peserta_aktif";
const KEY_PESANAN = "wira_pesanan";

function ambilData(key, nilaiAwal) {
  try {
    const teks = localStorage.getItem(key);
    return teks ? JSON.parse(teks) : nilaiAwal;
  } catch (e) {
    return nilaiAwal;
  }
}

function simpanData(key, nilai) {
  localStorage.setItem(key, JSON.stringify(nilai));
}

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function formatTanggal(isoTanggal) {
  const tgl = new Date(isoTanggal + "T00:00:00");
  return tgl.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function formatTanggalPendek(isoTanggal) {
  const tgl = new Date(isoTanggal + "T00:00:00");
  return tgl.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function cariSeminar(id) {
  return DATA_SEMINAR.find(function (s) { return s.id === id; });
}

function hitungTerjual(idSeminar) {
  const semuaPesanan = ambilData(KEY_PESANAN, []);
  let total = 0;
  for (let i = 0; i < semuaPesanan.length; i++) {
    const p = semuaPesanan[i];
    if (p.idSeminar === idSeminar && p.status !== "Dibatalkan") {
      total += p.jumlah;
    }
  }
  return total;
}

function sisaKuota(idSeminar) {
  const seminar = cariSeminar(idSeminar);
  return seminar.kuota - hitungTerjual(idSeminar);
}

function seminarTerdekat() {
  const sekarang = new Date();
  const akanDatang = DATA_SEMINAR
    .filter(function (s) { return new Date(s.tanggal + "T" + s.jamMulai) > sekarang; })
    .sort(function (a, b) { return new Date(a.tanggal) - new Date(b.tanggal); });
  return akanDatang.length > 0 ? akanDatang[0] : null;
}

function pesertaAktif() {
  const email = ambilData(KEY_PESERTA_AKTIF, null);
  if (!email) return null;
  const semua = ambilData(KEY_PESERTA, []);
  return semua.find(function (p) { return p.email === email; }) || null;
}

function tampilkanToast(pesan, jenis) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = pesan;
  toast.className = "toast tampil " + (jenis === "gagal" ? "toast--gagal" : "toast--sukses");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(function () {
    toast.className = "toast";
  }, 3000);
}

document.addEventListener("DOMContentLoaded", function () {
  const tombolMenu = document.getElementById("tombolMenu");
  const menu = document.getElementById("menuNav");

  if (tombolMenu && menu) {
    tombolMenu.addEventListener("click", function () {
      const terbuka = menu.classList.toggle("terbuka");
      tombolMenu.setAttribute("aria-expanded", terbuka);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("terbuka");
        tombolMenu.setAttribute("aria-expanded", "false");
      });
    });
  }

  const halaman = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(function (link) {
    if (link.getAttribute("href") === halaman) {
      link.classList.add("aktif");
      link.setAttribute("aria-current", "page");
    }
  });

  const slotPeserta = document.getElementById("navPeserta");
  const peserta = pesertaAktif();
  if (slotPeserta && peserta) {
    slotPeserta.textContent = "Hai, " + peserta.nama.split(" ")[0];
    slotPeserta.hidden = false;
  }

  const tahun = document.getElementById("tahun");
  if (tahun) tahun.textContent = new Date().getFullYear();
});
