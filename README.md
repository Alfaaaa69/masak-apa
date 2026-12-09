# Masak Apa?

Aplikasi web statis untuk membantu memilih menu masakan berdasarkan bahan yang tersedia di dapur.

> Tugas mata kuliah Pemrograman Web 1.

## Fitur

- **Dapur** — centang bahan yang kamu punya, lalu lihat resep yang bisa langsung dimasak.
- **Rekomendasi terdekat** — resep yang bahannya belum lengkap tetap ditampilkan, diurutkan dari yang paling banyak memakai bahanmu (beserta daftar bahan yang kurang).
- **Daftar resep** — tabel resep dengan pencarian berdasarkan nama, jenis, atau bahan.
- **Detail resep** — bahan, takaran, porsi, waktu, tingkat, dan langkah memasak.
- **Saran** — form masukan dengan validasi sisi klien.

## Cara menjalankan

Proyek ini murni HTML/CSS/JS (tanpa build, tanpa dependency).

1. Clone/download repositori ini.
2. Buka `index.html` di browser.  
   Atau jalankan server statis sederhana (opsional), misalnya:

   ```bash
   # Python
   python -m http.server 8000

   # Node (npx)
   npx serve .
   ```

3. Akses `http://localhost:8000` jika memakai server statis.

## Struktur folder

```text
.
├── index.html      # Beranda
├── dapur.html      # Pilih bahan & lihat rekomendasi
├── resep.html      # Daftar/cari resep
├── detail.html     # Detail resep (?id=)
├── saran.html      # Form saran
├── sitemap.html    # Peta situs
├── css/
│   └── style.css
├── js/
│   ├── data.js     # Data resep
│   ├── logika.js   # Pencocokan bahan & daftar bahan unik
│   └── main.js     # Render UI & interaksi halaman
└── images/         # Foto resep
```

## Teknologi

- HTML5
- CSS3
- JavaScript (vanilla)

## Catatan

- Data resep disimpan lokal di [`js/data.js`](js/data.js) (12 resep).
- Pencocokan bahan dilakukan di sisi klien: resep diurutkan berdasarkan jumlah bahan yang cocok, lalu jumlah bahan yang kurang.
- Belum ada backend/penyimpanan; form saran hanya menampilkan konfirmasi di halaman.
