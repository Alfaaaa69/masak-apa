
function pasangGradasi(elemen, item) {
  elemen.style.backgroundImage = `linear-gradient(135deg, ${item.warna}, #14262b)`;
}

function buatKartu(item, kurang) {
  const kartu = document.createElement("article");
  kartu.className = "kartu";

  const media = item.foto
    ? `<a class="kartu-foto" href="detail.html?id=${item.id}" tabindex="-1" aria-hidden="true">
         <img src="${item.foto}" alt="" loading="lazy">
       </a>`
    : `<div class="kartu-foto" aria-hidden="true"></div>`;

  kartu.innerHTML = `
    ${media}
    <div class="kartu-isi">
      <span class="label">${item.jenis}</span>
      <h3><a href="detail.html?id=${item.id}">${item.nama}</a></h3>
      <p class="meta">${item.porsi} porsi &middot; ${item.waktu} menit &middot; ${item.tingkat}</p>
      ${kurang && kurang.length ? `<p class="kurang">Kurang: ${kurang.join(", ")}</p>` : ""}
    </div>`;

  if (!item.foto) pasangGradasi(kartu.querySelector(".kartu-foto"), item);
  return kartu;
}

/* ---------- Navigasi (semua halaman) ---------- */

function mulaiNavigasi() {
  const tombol = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");
  if (!tombol || !menu) return;

  tombol.addEventListener("click", () => {
    const terbuka = menu.classList.toggle("buka");
    tombol.setAttribute("aria-expanded", terbuka);
  });

  // Tandai menu halaman yang sedang dibuka.
  let halaman = location.pathname.split("/").pop() || "index.html";
  if (halaman === "detail.html") halaman = "resep.html";
  menu.querySelectorAll("a").forEach(a => {
    if (a.getAttribute("href") === halaman) a.setAttribute("aria-current", "page");
  });
}

/* ---------- Beranda ---------- */

function mulaiBeranda() {
  const wadah = document.getElementById("contoh");
  if (!wadah) return;

  resep.filter(r => r.foto).slice(0, 3)
    .forEach(r => wadah.appendChild(buatKartu(r)));
}

/* ---------- Dapur: centang bahan lalu cocokkan ---------- */

function mulaiDapur() {
  const wadah = document.getElementById("pilih-bahan");
  if (!wadah) return;

  const ringkasan = document.getElementById("ringkasan");
  const hasil = document.getElementById("hasil");
  const tombolBersih = document.getElementById("bersihkan");

  // Checkbox dibuat dari daftar bahan unik, bukan ditulis manual di HTML.
  daftarBahan(resep).forEach(nama => {
    const label = document.createElement("label");
    const kotak = document.createElement("input");
    kotak.type = "checkbox";
    kotak.value = nama;
    label.appendChild(kotak);
    label.appendChild(document.createTextNode(nama));
    wadah.appendChild(label);
  });

  function bahanDipilih() {
    return [...wadah.querySelectorAll("input:checked")].map(k => k.value);
  }

  function buatKelompok(judul, daftar, catatan) {
    const bagian = document.createElement("section");
    bagian.className = "hasil-kelompok";
    bagian.innerHTML = `<h2>${judul}</h2>
      ${catatan ? `<p class="meta">${catatan}</p>` : ""}
      <div class="grid"></div>`;
    const kisi = bagian.querySelector(".grid");
    daftar.forEach(x => kisi.appendChild(buatKartu(x.resep, x.kurang)));
    return bagian;
  }

  function tampilkan() {
    const dipilih = bahanDipilih();
    hasil.innerHTML = "";

    if (dipilih.length === 0) {
      ringkasan.textContent = "";
      hasil.innerHTML = `<p class="pesan-kosong">Centang bahan yang ada di dapurmu untuk mulai.</p>`;
      return;
    }

    const cocok = cocokkanResep(resep, dipilih);
    const siap = cocok.filter(x => x.kurang.length === 0);

    const hampir = cocok.filter(x => x.kurang.length > 0 && x.cocok > 0).slice(0, 6);

    ringkasan.textContent =
      `${dipilih.length} bahan dipilih \u00b7 ${siap.length} resep siap \u00b7 ${hampir.length} terdekat`;

    if (siap.length) hasil.appendChild(buatKelompok("Bisa dimasak sekarang", siap));

    if (hampir.length) {
      hasil.appendChild(buatKelompok(
        "Resep yang memakai bahanmu",
        hampir,
        "Diurutkan dari yang paling banyak memakai bahanmu."
      ));
    }

    if (siap.length === 0 && hampir.length === 0) {
      hasil.innerHTML = `<p class="pesan-kosong">Belum ada resep yang memakai bahan itu. Coba centang bahan lain.</p>`;
    }
  }

  document.getElementById("form-bahan").addEventListener("submit", e => e.preventDefault());


  
  wadah.addEventListener("change", tampilkan);
  tombolBersih.addEventListener("click", () => {
    wadah.querySelectorAll("input").forEach(k => { k.checked = false; });
    tampilkan();
  });

  tampilkan();
}

/* ---------- Resep: tabel dan pencarian ---------- */

function mulaiResep() {
  const tabel = document.getElementById("tabel-resep");
  if (!tabel) return;

  const tbody = tabel.querySelector("tbody");
  const kolomCari = document.getElementById("cari");
  const info = document.getElementById("info-tabel");

  function tampilkan() {
    const kata = kolomCari.value.trim().toLowerCase();
    const hasil = resep.filter(r =>
      r.nama.toLowerCase().includes(kata) ||
      r.jenis.toLowerCase().includes(kata) ||
      r.bahan.some(b => b.nama.toLowerCase().includes(kata))
    );

    tbody.innerHTML = hasil.map(r => {
      const bahan = r.bahan.map(b => b.nama);
      const cocokBahan = kata ? bahan.filter(n => n.toLowerCase().includes(kata)) : [];

      const tampil = [...cocokBahan, ...bahan.filter(n => !cocokBahan.includes(n))].slice(0, 3);

      return `
        <tr>
          <td><a href="detail.html?id=${r.id}">${r.nama}</a></td>
          <td>${r.jenis}</td>
          <td>${r.porsi}</td>
          <td>${r.waktu} menit</td>
          <td>${tampil.join(", ")}</td>
        </tr>`;
    }).join("");

    info.textContent = hasil.length
      ? `Menampilkan ${hasil.length} dari ${resep.length} resep.`
      : "Tidak ada resep yang cocok. Coba kata lain.";
  }

  kolomCari.addEventListener("input", tampilkan);
  tampilkan();
}

/* ---------- Detail: resep diambil dari ?id= ---------- */

function mulaiDetail() {
  const wadah = document.getElementById("detail");
  if (!wadah) return;

  const id = Number(new URLSearchParams(location.search).get("id"));
  const r = resep.find(x => x.id === id);

  if (!r) {
    document.title = "Resep tidak ditemukan | Masak Apa?";
    wadah.innerHTML = `
      <h1>Resep tidak ditemukan</h1>
      <p>Resep yang kamu cari tidak ada. Kembali ke <a href="resep.html">daftar resep</a>.</p>`;
    return;
  }

  const media = r.foto
    ? `<img class="detail-foto" src="${r.foto}" alt="Foto ${r.nama}">`
    : `<div class="detail-foto" role="img" aria-label="Ilustrasi warna untuk ${r.nama}"></div>`;

  const videoId = r.video && (r.video.match(/(?:v=|youtu\.be\/)([\w-]{11})/) || [])[1];
  const video = videoId
    ? `<a class="video-kartu" href="${r.video}" target="_blank" rel="noopener" aria-label="Tonton video ${r.nama} di YouTube">
         <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="" loading="lazy">
         <span>Tonton video</span>
       </a>`
    : "";

  document.title = `${r.nama} | Masak Apa?`;
  wadah.innerHTML = `
    <p><a href="resep.html">&larr; Kembali ke daftar resep</a></p>
    ${media}
    <div class="detail-grid">
      <div>
        <span class="label">${r.jenis}</span>
        <h1>${r.nama}</h1>
        <p class="meta">${r.porsi} porsi &middot; ${r.waktu} menit &middot; Tingkat ${r.tingkat}</p>
        ${video}
        <h2>Langkah memasak</h2>
        <ol class="langkah-masak">${r.langkah.map(l => `<li>${l}</li>`).join("")}</ol>
      </div>
      <aside class="info">
        <h2>Bahan</h2>
        <ul>${r.bahan.map(b => `<li>${b.nama}: ${b.takaran}</li>`).join("")}</ul>
        <h2>Info</h2>
        <table>
          <tr><th scope="row">Porsi</th><td>${r.porsi} porsi</td></tr>
          <tr><th scope="row">Waktu</th><td>${r.waktu} menit</td></tr>
          <tr><th scope="row">Tingkat</th><td>${r.tingkat}</td></tr>
        </table>
      </aside>
    </div>`;

  if (!r.foto) pasangGradasi(wadah.querySelector(".detail-foto"), r);
}

/* ---------- Saran: validasi form ---------- */

function mulaiSaran() {
  const form = document.getElementById("form-saran");
  if (!form) return;

  const aturan = [
    { id: "nama", cek: v => v.trim().length >= 3, pesan: "Nama minimal 3 huruf." },
    { id: "email", cek: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), pesan: "Tulis email dengan format nama@contoh.com." },
    { id: "saran", cek: v => v.trim().length >= 10, pesan: "Saran minimal 10 karakter." }
  ];
  const hasil = document.getElementById("hasil-form");

  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;
    let pertamaSalah = null;

    aturan.forEach(a => {
      const input = document.getElementById(a.id);
      const galat = document.getElementById("galat-" + a.id);
      const ok = a.cek(input.value);
      galat.textContent = ok ? "" : a.pesan;
      input.setAttribute("aria-invalid", !ok);
      if (!ok) {
        valid = false;
        if (!pertamaSalah) pertamaSalah = input;
      }
    });

    if (!valid) {
      hasil.textContent = "";
      if (pertamaSalah) pertamaSalah.focus();
      return;
    }

    const nama = document.getElementById("nama").value.trim();
    hasil.textContent = `Terima kasih, ${nama}. Saranmu sudah kami catat.`;
    form.reset();
    aturan.forEach(a => document.getElementById(a.id).removeAttribute("aria-invalid"));
  });
}

/* ---------- Jalankan ---------- */

mulaiNavigasi();
mulaiBeranda();
mulaiDapur();
mulaiResep();
mulaiDetail();
mulaiSaran();
