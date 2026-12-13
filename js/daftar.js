document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formDaftar");
  const selectMinat = document.getElementById("minat");

  for (const s of DATA_SEMINAR) {
    const opsi = document.createElement("option");
    opsi.value = s.id;
    opsi.textContent = s.judul + " (" + formatTanggalPendek(s.tanggal) + ")";
    selectMinat.appendChild(opsi);
  }

  tampilkanJumlahPeserta();

  document.querySelectorAll('input[name="status"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      tandaiOpsiDipilih("status");
      const grupNim = document.getElementById("grupNim");
      if (this.value === "Mahasiswa") {
        grupNim.classList.remove("tersembunyi");
      } else {
        grupNim.classList.add("tersembunyi");
        bersihkanSalah("nim");
      }
    });
  });

  form.querySelectorAll(".input").forEach(function (input) {
    input.addEventListener("input", function () {
      bersihkanSalah(this.id);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = ambilNilaiForm();
    const daftarSalah = validasi(data);

    if (Object.keys(daftarSalah).length > 0) {

      for (const kolom in daftarSalah) {
        tampilkanSalah(kolom, daftarSalah[kolom]);
      }
      const pertama = document.getElementById(Object.keys(daftarSalah)[0]);
      if (pertama && pertama.focus) pertama.focus();
      tampilkanToast("Periksa kembali data yang belum benar.", "gagal");
      return;
    }

    simpanPeserta(data);
  });
});

function ambilNilaiForm() {
  const status = document.querySelector('input[name="status"]:checked');
  return {
    nama: document.getElementById("nama").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    hp: document.getElementById("hp").value.trim(),
    status: status ? status.value : "",
    nim: document.getElementById("nim").value.trim(),
    instansi: document.getElementById("instansi").value.trim(),
    minat: document.getElementById("minat").value,
    setuju: document.getElementById("setuju").checked
  };
}

function validasi(d) {
  const salah = {};
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const polaHp = /^08[0-9]{8,11}$/;
  const polaNim = /^[0-9]{8,15}$/;

  if (d.nama === "") {
    salah.nama = "Nama wajib diisi.";
  } else if (d.nama.length < 3) {
    salah.nama = "Nama minimal 3 huruf.";
  } else if (/[0-9]/.test(d.nama)) {
    salah.nama = "Nama tidak boleh berisi angka.";
  }

  if (d.email === "") salah.email = "Email wajib diisi.";
  else if (!polaEmail.test(d.email)) salah.email = "Format email belum benar.";

  if (d.hp === "") salah.hp = "Nomor HP wajib diisi.";
  else if (!polaHp.test(d.hp)) salah.hp = "Gunakan format 08xxxxxxxxxx (10 sampai 13 digit).";

  if (d.status === "") salah.status = "Pilih salah satu status.";

  if (d.status === "Mahasiswa") {
    if (d.nim === "") salah.nim = "NIM wajib diisi untuk mahasiswa.";
    else if (!polaNim.test(d.nim)) salah.nim = "NIM hanya angka, 8 sampai 15 digit.";
  }

  if (d.minat === "") salah.minat = "Pilih seminar yang diminati.";
  if (!d.setuju) salah.setuju = "Centang persetujuan untuk melanjutkan.";

  return salah;
}

function tampilkanSalah(kolom, pesan) {
  const slot = document.getElementById("salah-" + kolom);
  if (slot) slot.textContent = pesan;
  const input = document.getElementById(kolom);
  if (input && input.classList.contains("input")) input.classList.add("salah");
}

function bersihkanSalah(kolom) {
  const slot = document.getElementById("salah-" + kolom);
  if (slot) slot.textContent = "";
  const input = document.getElementById(kolom);
  if (input) input.classList.remove("salah");
}

function tandaiOpsiDipilih(namaRadio) {
  document.querySelectorAll('input[name="' + namaRadio + '"]').forEach(function (r) {
    r.closest(".opsi").classList.toggle("dipilih", r.checked);
  });
  bersihkanSalah(namaRadio);
}

function simpanPeserta(data) {
  const semua = ambilData(KEY_PESERTA, []);
  const indeksLama = semua.findIndex(function (p) { return p.email === data.email; });

  const peserta = {
    nama: data.nama,
    email: data.email,
    hp: data.hp,
    status: data.status,
    nim: data.status === "Mahasiswa" ? data.nim : "",
    instansi: data.instansi,
    minat: data.minat,
    tanggalDaftar: new Date().toISOString()
  };

  let pesan;
  if (indeksLama >= 0) {
    semua[indeksLama] = peserta;
    pesan = "Data peserta dengan email " + data.email + " berhasil diperbarui.";
  } else {
    semua.push(peserta);
    pesan = "Selamat datang, " + data.nama + "! Kamu terdaftar sebagai peserta " + data.status.toLowerCase() + ".";
  }

  simpanData(KEY_PESERTA, semua);
  simpanData(KEY_PESERTA_AKTIF, data.email);

  document.getElementById("kotakForm").classList.add("tersembunyi");
  const sukses = document.getElementById("kotakSukses");
  document.getElementById("teksSukses").textContent = pesan;
  sukses.classList.remove("tersembunyi");
  sukses.focus();

  const slotNav = document.getElementById("navPeserta");
  slotNav.textContent = "Hai, " + data.nama.split(" ")[0];
  slotNav.hidden = false;

  tampilkanJumlahPeserta();
  tampilkanToast("Pendaftaran berhasil disimpan.");
}

function tampilkanJumlahPeserta() {
  const jumlah = ambilData(KEY_PESERTA, []).length;
  document.getElementById("jumlahPeserta").textContent = "Peserta terdaftar saat ini: " + jumlah + " orang.";
}
