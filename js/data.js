/*
  DATA RESEP
*/

const resep = [
  {
    id: 1,
    nama: "Nasi Goreng",
    jenis: "Makanan berat",
    porsi: 2,
    waktu: 20,
    tingkat: "Mudah",
    bahan: [
      { nama: "nasi", takaran: "2 piring" },
      { nama: "telur", takaran: "2 butir" },
      { nama: "bawang merah", takaran: "3 siung" },
      { nama: "bawang putih", takaran: "2 siung" },
      { nama: "kecap manis", takaran: "2 sdm" },
      { nama: "minyak goreng", takaran: "2 sdm" },
      { nama: "garam", takaran: "1/2 sdt" }
    ],
    langkah: [
      "Haluskan bawang merah dan bawang putih, lalu tumis sampai harum.",
      "Masukkan telur, orak-arik sampai matang.",
      "Tambahkan nasi, kecap manis, dan garam. Aduk rata.",
      "Masak sebentar dengan api besar agar nasi tidak lembap, lalu sajikan."
    ],
    foto: "images/nasi goreng.jpg",
    video: "https://www.youtube.com/watch?v=V8xOJVq43As",
  },
  {
    id: 2,
    nama: "Mie Goreng",
    jenis: "Makanan berat",
    porsi: 2,
    waktu: 15,
    tingkat: "Mudah",
    bahan: [
      { nama: "mie instan", takaran: "2 bungkus" },
      { nama: "telur", takaran: "1 butir" },
      { nama: "bawang putih", takaran: "2 siung" },
      { nama: "kecap manis", takaran: "1 sdm" },
      { nama: "minyak goreng", takaran: "2 sdm" },
      { nama: "air", takaran: "400 ml" }
    ],
    langkah: [
      "Rebus mie dalam air sampai setengah matang, tiriskan.",
      "Tumis bawang putih cincang sampai harum, masukkan telur dan orak-arik.",
      "Masukkan mie, bumbu bawaan, dan kecap manis. Aduk rata.",
      "Masak satu menit lagi, lalu angkat."
    ],
    foto: "images/mie goreng1.avif",
    video: "https://www.youtube.com/watch?v=o-u5BbWmxxY",
  },
  {
    id: 3,
    nama: "Telur Balado",
    jenis: "Makanan berat",
    porsi: 3,
    waktu: 20,
    tingkat: "Mudah",
    bahan: [
      { nama: "telur", takaran: "4 butir" },
      { nama: "cabai merah", takaran: "8 buah" },
      { nama: "bawang merah", takaran: "4 siung" },
      { nama: "bawang putih", takaran: "2 siung" },
      { nama: "gula", takaran: "1 sdt" },
      { nama: "garam", takaran: "1/2 sdt" },
      { nama: "minyak goreng", takaran: "3 sdm" },
      { nama: "air", takaran: "1 liter" }
    ],
    langkah: [
      "Rebus telur, kupas, lalu goreng sebentar sampai berkulit.",
      "Haluskan cabai, bawang merah, dan bawang putih.",
      "Tumis bumbu halus sampai matang dan tidak langu.",
      "Masukkan gula, garam, dan telur. Aduk rata dan masak sebentar."
    ],
    foto: "images/telur balado.webp",
    video: "https://www.youtube.com/watch?v=dr_DaQczQWg",
  },
  {
    id: 4,
    nama: "Tumis Kangkung",
    jenis: "Makanan berat",
    porsi: 3,
    waktu: 15,
    tingkat: "Mudah",
    bahan: [
      { nama: "kangkung", takaran: "1 ikat" },
      { nama: "bawang merah", takaran: "2 siung" },
      { nama: "bawang putih", takaran: "2 siung" },
      { nama: "cabai rawit", takaran: "5 buah" },
      { nama: "minyak goreng", takaran: "2 sdm" },
      { nama: "garam", takaran: "1/2 sdt" }
    ],
    langkah: [
      "Petik dan cuci kangkung, tiriskan.",
      "Tumis bawang dan cabai rawit sampai harum.",
      "Masukkan kangkung dan garam, aduk cepat dengan api besar.",
      "Angkat begitu kangkung layu agar tetap renyah."
    ],
    foto: "images/tumis kangkung.jpg",
    video: "https://www.youtube.com/watch?v=hevXi1zbKgI",
  },
  {
    id: 5,
    nama: "Sate Ayam",
    jenis: "Makanan berat",
    porsi: 4,
    waktu: 45,
    tingkat: "Sedang",
    bahan: [
      { nama: "ayam", takaran: "500 g" },
      { nama: "bawang putih", takaran: "3 siung" },
      { nama: "kecap manis", takaran: "3 sdm" },
      { nama: "kacang tanah", takaran: "100 g" },
      { nama: "gula", takaran: "1 sdm" },
      { nama: "minyak goreng", takaran: "2 sdm" },
      { nama: "garam", takaran: "1/2 sdt" },
      { nama: "air", takaran: "100 ml" }
    ],
    langkah: [
      "Potong ayam dadu, lumuri bawang putih, garam, dan sedikit kecap. Diamkan 20 menit.",
      "Tusuk ayam, bakar sambil diolesi kecap sampai matang.",
      "Goreng kacang tanah, haluskan bersama gula dan air secukupnya.",
      "Sajikan sate dengan bumbu kacang dan kecap."
    ],
    foto: "images/sate ayam.jpg",
    video: "https://www.youtube.com/watch?v=74Du4Efv6KU",
  },
  {
    id: 6,
    nama: "Pisang Goreng",
    jenis: "Camilan",
    porsi: 4,
    waktu: 20,
    tingkat: "Mudah",
    bahan: [
      { nama: "pisang", takaran: "6 buah" },
      { nama: "tepung terigu", takaran: "250 g" },
      { nama: "gula", takaran: "2 sdm" },
      { nama: "minyak goreng", takaran: "500 ml" },
      { nama: "air", takaran: "200 ml" }
    ],
    langkah: [
      "Campur tepung, gula, dan air sampai menjadi adonan kental.",
      "Kupas pisang, celupkan ke adonan.",
      "Goreng dalam minyak panas sampai keemasan.",
      "Tiriskan dan sajikan selagi hangat."
    ],
    foto: "images/pisang goreng.webp",
    video: "https://www.youtube.com/watch?v=I9bgycGQzKQ",
  },
  {
    id: 7,
    nama: "Tempe Orek",
    jenis: "Makanan berat",
    porsi: 3,
    waktu: 20,
    tingkat: "Mudah",
    bahan: [
      { nama: "tempe", takaran: "1 papan" },
      { nama: "bawang merah", takaran: "3 siung" },
      { nama: "bawang putih", takaran: "2 siung" },
      { nama: "cabai merah", takaran: "3 buah" },
      { nama: "kecap manis", takaran: "3 sdm" },
      { nama: "gula", takaran: "1 sdt" },
      { nama: "minyak goreng", takaran: "3 sdm" }
    ],
    langkah: [
      "Potong tempe kecil memanjang, goreng sampai kering.",
      "Tumis bawang merah, bawang putih, dan cabai sampai harum.",
      "Masukkan kecap dan gula, aduk sebentar.",
      "Masukkan tempe, aduk rata sampai bumbu meresap."
    ],
    foto: "images/tempe orek1.webp",
    video: "https://www.youtube.com/watch?v=I1mgP20o730",
  },
  {
    id: 8,
    nama: "Sup Ayam",
    jenis: "Makanan berat",
    porsi: 4,
    waktu: 40,
    tingkat: "Sedang",
    bahan: [
      { nama: "ayam", takaran: "500 g" },
      { nama: "wortel", takaran: "2 buah" },
      { nama: "kentang", takaran: "2 buah" },
      { nama: "bawang putih", takaran: "3 siung" },
      { nama: "daun bawang", takaran: "1 batang" },
      { nama: "garam", takaran: "1 sdt" },
      { nama: "air", takaran: "1 liter" }
    ],
    langkah: [
      "Rebus ayam dalam air sampai mendidih, buang buihnya.",
      "Masukkan bawang putih dan garam, masak sampai ayam empuk.",
      "Tambahkan wortel dan kentang, masak sampai lunak.",
      "Taburi daun bawang sebelum diangkat."
    ],
    foto: "images/sup ayam.webp",
    video: "https://www.youtube.com/watch?v=IzsIZ4CwyXs",
  },
  {
    id: 9,
    nama: "Perkedel Kentang",
    jenis: "Camilan",
    porsi: 4,
    waktu: 30,
    tingkat: "Sedang",
    bahan: [
      { nama: "kentang", takaran: "500 g" },
      { nama: "telur", takaran: "1 butir" },
      { nama: "bawang putih", takaran: "2 siung" },
      { nama: "daun bawang", takaran: "1 batang" },
      { nama: "garam", takaran: "1/2 sdt" },
      { nama: "minyak goreng", takaran: "500 ml" }
    ],
    langkah: [
      "Kukus atau goreng kentang, lalu haluskan.",
      "Campur kentang dengan bawang putih, daun bawang, dan garam.",
      "Bentuk bulat pipih, celup ke telur kocok.",
      "Goreng sampai keemasan, tiriskan."
    ],
    foto: "images/perkedel.webp",
    video: "https://www.youtube.com/watch?v=Zk-TgWBPWVg",
  },
  {
    id: 10,
    nama: "Es Teh Manis",
    jenis: "Minuman",
    porsi: 2,
    waktu: 5,
    tingkat: "Mudah",
    bahan: [
      { nama: "teh", takaran: "2 kantong" },
      { nama: "gula", takaran: "3 sdm" },
      { nama: "air", takaran: "500 ml" },
      { nama: "es batu", takaran: "secukupnya" }
    ],
    langkah: [
      "Seduh teh dengan air panas, tambahkan gula, aduk sampai larut.",
      "Saring ampas teh, dinginkan sebentar.",
      "Tuang ke gelas berisi es batu dan sajikan."
    ],
    foto: "images/es teh manis.jpeg",
    video: "https://www.youtube.com/watch?v=fpgjX5X5rSY",
  },
  {
    id: 11,
    nama: "Wedang Jahe",
    jenis: "Minuman",
    porsi: 2,
    waktu: 15,
    tingkat: "Mudah",
    bahan: [
      { nama: "jahe", takaran: "3 cm" },
      { nama: "gula", takaran: "2 sdm" },
      { nama: "air", takaran: "400 ml" }
    ],
    langkah: [
      "Bakar jahe sebentar, lalu memarkan.",
      "Rebus jahe dengan air dan gula selama 10 menit.",
      "Saring dan sajikan hangat."
    ],
    foto: "images/wedang jahe.avif",
    video: "https://www.youtube.com/watch?v=hqpCxKsvO78",
  },
  {
    id: 12,
    nama: "Rendang Daging",
    jenis: "Makanan berat",
    porsi: 4,
    waktu: 120,
    tingkat: "Sulit",
    bahan: [
      { nama: "daging sapi", takaran: "500 g" },
      { nama: "santan", takaran: "400 ml" },
      { nama: "cabai merah", takaran: "10 buah" },
      { nama: "bawang merah", takaran: "6 siung" },
      { nama: "bawang putih", takaran: "4 siung" },
      { nama: "garam", takaran: "1 sdt" },
      { nama: "gula", takaran: "1 sdt" }
    ],
    langkah: [
      "Haluskan cabai, bawang merah, dan bawang putih.",
      "Masak santan bersama bumbu halus sampai mendidih.",
      "Masukkan daging, garam, dan gula. Masak dengan api kecil.",
      "Aduk sesekali sampai kuah menyusut dan daging empuk."
    ],
    foto: "images/rendang1.jpeg",
    video: "https://www.youtube.com/watch?v=DMcFqtm1lfY",
  }
];
