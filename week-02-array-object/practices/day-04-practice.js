// ============================================================
// DAY 4 — PRACTICE: Array, Object, Array of Objects
// Kasus: Data produk toko elektronik
// Jalankan: node week-02-array-object/practices/day-04-practice.js
// ============================================================

// Data produk — JANGAN DIUBAH (dipakai TES OTOMATIS)
const daftarProduk = [
  {
    id: 1,
    nama: "Mouse Wireless",
    harga: 85000,
    stok: 12,
    kategori: { nama: "Aksesoris", rak: "A1" },
  },
  {
    id: 2,
    nama: "Keyboard Mekanik",
    harga: 450000,
    stok: 5,
    kategori: { nama: "Aksesoris", rak: "A2" },
  },
  {
    id: 3,
    nama: "Monitor 24 Inch",
    harga: 1750000,
    stok: 0,
    kategori: { nama: "Display", rak: "B1" },
  },
  {
    id: 4,
    nama: "Laptop Stand",
    harga: 120000,
    stok: 8,
    kategori: { nama: "Aksesoris", rak: "A3" },
  },
  {
    id: 5,
    nama: "Webcam HD",
    harga: 275000,
    stok: 3,
    kategori: { nama: "Aksesoris", rak: "A4" },
  },
];

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — infoSingkat(produk)
// ------------------------------------------------------------
// Kembalikan string dengan format:
//   '<nama> | <nama kategori> | Rak <rak>'
//
// Contoh:
//   infoSingkat(daftarProduk[0]) -> 'Mouse Wireless | Aksesoris | Rak A1'
// ------------------------------------------------------------

console.log("\n");

function infoSingkat(produk) {
  // TODO: tulis kode kamu di sini (pakai nested property)
  return `${produk.nama} | ${produk.kategori.nama} | Rak ${produk.kategori.rak}`;
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — tambahStok(daftar, id, jumlah)
// ------------------------------------------------------------
// Ketentuan:
//   - Cari produk di 'daftar' yang id-nya sama dengan 'id'
//   - Kalau ketemu: tambah 'stok' produk itu sebanyak 'jumlah',
//     lalu kembalikan true
//   - Kalau tidak ketemu: kembalikan false (data tidak berubah)
//
// Contoh:
//   tambahStok(data, 1, 5) -> true, dan stok produk id 1 bertambah 5
// ------------------------------------------------------------
function tambahStok(daftar, id, jumlah) {
  // TODO: tulis kode kamu di sini (pakai loop + ubah properti object)
  for (const produk of daftar) {
    if (produk.id === id) {
      produk.stok += jumlah;
      return true;
    }
  }

  return false;

  // ini jujur gw butuh penjelasan tambahn kenapa pake forof dan kenapa return false nya harus di luar for of baru berhasil
}

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — ubahHarga(daftar, id, hargaBaru)
// ------------------------------------------------------------
// Ketentuan:
//   - Cari produk ber-id 'id' di 'daftar'
//   - Kalau ketemu: ubah properti harga menjadi 'hargaBaru',
//     lalu kembalikan object produk itu
//   - Kalau tidak ketemu: kembalikan null
//
// Contoh:
//   ubahHarga(data, 2, 475000) -> object Keyboard Mekanik dengan harga 475000
// ------------------------------------------------------------
function ubahHarga(daftar, id, hargaBaru) {
  // TODO: tulis kode kamu di sini

  // daftar.forEach((produk) => {
  //   const ubahProperty = produk.id === id ? produk.harga = hargaBaru produk : null ;

  //   return ubahProperty
  //   });

  // NAnti masukin cara pake forEach nya dong versi ini

  for (const produk of daftar) {
    if (produk.id === id) {
      produk.harga = hargaBaru;
      return produk;
    }
  }
  return null;
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — totalNilaiStok(daftar)
// ------------------------------------------------------------
// Kembalikan total nilai stok = jumlah dari (harga * stok) semua produk.
//
// Contoh:
//   totalNilaiStok(daftarProduk) -> 5055000
//   totalNilaiStok([])           -> 0
// ------------------------------------------------------------
function totalNilaiStok(daftar) {
  // TODO: tulis kode kamu di sini (pakai loop + akumulator)
  let totalNilai = 0;
  // daftar.forEach((produk) => {
  //   totalNilai += produk.harga * produk.stok;
  // });

  for (const produk of daftar) {
    totalNilai += produk.harga * produk.stok;
  }

  return totalNilai;
}

// ------------------------------------------------------------
// TUGAS 5 (WAJIB) — tambahProduk(daftar, produkBaru)
// ------------------------------------------------------------
// Ketentuan:
//   - Tambahkan 'produkBaru' ke akhir array 'daftar' (push)
//   - Kembalikan panjang array setelah ditambah
//
// Contoh:
//   tambahProduk(data, { id: 6, nama: 'Hub USB', ... }) -> 6
// ------------------------------------------------------------
function tambahProduk(daftar, produkBaru) {
  // TODO: tulis kode kamu di sini
  daftar.push(produkBaru);
  return daftar.length;
}

// ------------------------------------------------------------
// TUGAS 6 (BONUS) — ringkasStokKategori(daftar)
// ------------------------------------------------------------
// Kembalikan object berisi total stok per kategori, contoh:
//   { Aksesoris: 28, Display: 0 }
// Urutan key mengikuti kemunculan kategori pertama kali.
//
// Contoh:
//   ringkasStokKategori(daftarProduk) -> { Aksesoris: 28, Display: 0 }
// ------------------------------------------------------------
function ringkasStokKategori(daftar) {
  // TODO (bonus): tulis kode kamu di sini
  const hasil = {};

  for (const produk of daftar) {
    const namaKategori = produk.kategori.nama;
    if (hasil[namaKategori] === undefined) {
      hasil[namaKategori] = 0;
    }

    hasil[namaKategori] = hasil[namaKategori] + produk.stok;
  }

  return hasil;
}

// ============================================================
// TES OTOMATIS — JANGAN DIUBAH
// ============================================================
const skor = {
  wajib: { lulus: 0, total: 0 },
  bonus: { lulus: 0, total: 0 },
};

function salinan(data) {
  return JSON.parse(JSON.stringify(data));
}

function sama(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function uji(label, fn, harapan, jenis = "wajib") {
  let keluaran;
  try {
    keluaran = fn();
  } catch (error) {
    keluaran = "ERROR: " + error.message;
  }
  const lulus = sama(keluaran, harapan);
  skor[jenis].total++;
  if (lulus) skor[jenis].lulus++;

  const tanda = lulus ? "LULUS" : "BELUM";
  console.log(
    `${tanda} | ${label} | hasil: ${JSON.stringify(keluaran)} | harapan: ${JSON.stringify(harapan)}`,
  );
}

console.log("--- Tugas 1: infoSingkat ---");
uji(
  "infoSingkat(daftarProduk[0])",
  () => infoSingkat(daftarProduk[0]),
  "Mouse Wireless | Aksesoris | Rak A1",
);
uji(
  "infoSingkat(daftarProduk[2])",
  () => infoSingkat(daftarProduk[2]),
  "Monitor 24 Inch | Display | Rak B1",
);

console.log("\n--- Tugas 2: tambahStok ---");
const dataTugas2 = salinan(daftarProduk);
uji(
  "tambahStok(data, 1, 5) [return]",
  () => tambahStok(dataTugas2, 1, 5),
  true,
);
uji("tambahStok(data, 1, 5) [stok id 1 jadi 17]", () => dataTugas2[0].stok, 17);
uji(
  "tambahStok(data, 2, 1) [stok id 2 jadi 6]",
  () => {
    tambahStok(dataTugas2, 2, 1);
    return dataTugas2[1].stok;
  },
  6,
);
uji(
  "tambahStok(data, 99, 5) [id tidak ada]",
  () => tambahStok(dataTugas2, 99, 5),
  false,
);

console.log("\n--- Tugas 3: ubahHarga ---");
const dataTugas3 = salinan(daftarProduk);
uji(
  "ubahHarga(data, 2, 475000) [object produk]",
  () => ubahHarga(dataTugas3, 2, 475000),
  {
    id: 2,
    nama: "Keyboard Mekanik",
    harga: 475000,
    stok: 5,
    kategori: { nama: "Aksesoris", rak: "A2" },
  },
);
uji(
  "ubahHarga(data, 2, 475000) [harga di data ikut berubah]",
  () => dataTugas3[1].harga,
  475000,
);
uji(
  "ubahHarga(data, 99, 1000) [id tidak ada]",
  () => ubahHarga(dataTugas3, 99, 1000),
  null,
);

console.log("\n--- Tugas 4: totalNilaiStok ---");
uji(
  "totalNilaiStok(daftarProduk)",
  () => totalNilaiStok(daftarProduk),
  5055000,
);
uji("totalNilaiStok([])", () => totalNilaiStok([]), 0);
uji(
  "totalNilaiStok([{ harga: 10000, stok: 3 }])",
  () => totalNilaiStok([{ harga: 10000, stok: 3 }]),
  30000,
);

console.log("\n--- Tugas 5: tambahProduk ---");
const dataTugas5 = salinan(daftarProduk);
const produkBaru = {
  id: 6,
  nama: "Hub USB",
  harga: 65000,
  stok: 10,
  kategori: { nama: "Aksesoris", rak: "A5" },
};
uji(
  "tambahProduk(data, produkBaru) [return panjang]",
  () => tambahProduk(dataTugas5, produkBaru),
  6,
);
uji(
  "tambahProduk(data, produkBaru) [elemen terakhir]",
  () => dataTugas5[5].nama,
  "Hub USB",
);

console.log("\n--- Tugas 6 (bonus): ringkasStokKategori ---");
uji(
  "ringkasStokKategori(daftarProduk)",
  () => ringkasStokKategori(daftarProduk),
  { Aksesoris: 28, Display: 0 },
  "bonus",
);
uji(
  "ringkasStokKategori(data kecil)",
  () =>
    ringkasStokKategori([
      { stok: 2, kategori: { nama: "X" } },
      { stok: 3, kategori: { nama: "Y" } },
      { stok: 1, kategori: { nama: "X" } },
    ]),
  { X: 3, Y: 3 },
  "bonus",
);

console.log("\n--- Ringkasan ---");
console.log(`Wajib : ${skor.wajib.lulus}/${skor.wajib.total} lulus`);
console.log(`Bonus : ${skor.bonus.lulus}/${skor.bonus.total} lulus`);

if (skor.wajib.lulus === skor.wajib.total) {
  console.log(
    "Semua tugas wajib lulus! Kirim kode kamu ke mentor untuk code review + tes pemahaman.",
  );
} else {
  console.log(
    "Masih ada yang belum lulus. Baca pesan di atas, coba perbaiki sendiri dulu.",
  );
}

console.log("\n");
