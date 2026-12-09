/*
  LOGIKA PENCOCOKAN
*/

// Daftar semua bahan unik dari seluruh resep,
function daftarBahan(daftarResep) {
  const semua = daftarResep.flatMap(r => r.bahan.map(b => b.nama));
  return [...new Set(semua)].sort((a, b) => a.localeCompare(b, "id"));
}


function cocokkanResep(daftarResep, dipilih, jumlah = daftarResep.length) {
  const ada = new Set(dipilih);
  return daftarResep
    .map(r => {
      const bahan = r.bahan.map(b => b.nama);
      return {
        resep: r,
        cocok: bahan.filter(n => ada.has(n)).length,
        kurang: bahan.filter(n => !ada.has(n))
      };
    })
    .sort((a, b) =>
      b.cocok - a.cocok ||
      a.kurang.length - b.kurang.length ||
      a.resep.nama.localeCompare(b.resep.nama, "id")
    )
    .slice(0, jumlah);
}

