// ============================================================
// WEEK 02 — TANTANGAN TANPA PANDUAN
// Kasus: Stok gudang
// Jalankan: node week-02-array-object/tantangan.js
//
// Aturan:
// - Kerjakan sendiri dulu tanpa bantuan AI.
// - Jangan ubah data `stokGudang` maupun bagian PENGUJIAN MANDIRI.
// - Fokus menggabungkan map / filter / find / every / spread / Set.
// ============================================================

const stokGudang = [
  {
    kode: "BRG-01",
    nama: "Kabel HDMI",
    kategori: "Elektronik",
    harga: 45000,
    stok: 14,
  },
  {
    kode: "BRG-02",
    nama: "Mouse Pad",
    kategori: "Aksesoris",
    harga: 30000,
    stok: 0,
  },
  {
    kode: "BRG-03",
    nama: "Charger 65W",
    kategori: "Elektronik",
    harga: 185000,
    stok: 6,
  },
  {
    kode: "BRG-04",
    nama: "Kabel USB-C",
    kategori: "Elektronik",
    harga: 35000,
    stok: 25,
  },
  {
    kode: "BRG-05",
    nama: "Stand Laptop",
    kategori: "Aksesoris",
    harga: 120000,
    stok: 3,
  },
  {
    kode: "BRG-06",
    nama: "Mouse Wireless",
    kategori: "Aksesoris",
    harga: 95000,
    stok: 0,
  },
];

// ------------------------------------------------------------
// 1. namaHabis(daftar)
// Kembalikan array nama barang yang stoknya === 0, urut seperti data.
// Contoh: namaHabis(stokGudang) -> ['Mouse Pad', 'Mouse Wireless']
// ------------------------------------------------------------
function namaHabis(daftar) {
  // TODO: tulis kode kamu di sini
  const daftarHabis = daftar.filter((d) => d.stok === 0).map((d) => d.nama);

  return daftarHabis;
  // ini nanti jelasin kenapa harus pake filetr sama map gak bisa satu aja
}

// ------------------------------------------------------------
// 2. totalNilaiKategori(daftar, kategori)
// Kembalikan jumlah (harga * stok) untuk semua barang berkategori itu.
// Contoh:
//   totalNilaiKategori(stokGudang, 'Elektronik') -> 2615000
//   totalNilaiKategori(stokGudang, 'Aksesoris')  -> 360000
// ------------------------------------------------------------
function totalNilaiKategori(daftar, kategori) {
  // TODO: tulis kode kamu di sini
  let total = 0;
  const nilaiKategori = daftar
    .filter((d) => d.kategori === kategori)
    .map((d) => (total += d.harga * d.stok));
  return total;
  // ini jyga dan apakah ada cara lain selain ini, dan alur serta logic nya gimana
}

// ------------------------------------------------------------
// 3. semuaKategoriAdaStok(daftar, kategori)
// Kembalikan true kalau SEMUA barang berkategori itu stoknya > 0.
// Contoh:
//   semuaKategoriAdaStok(stokGudang, 'Elektronik') -> true
//   semuaKategoriAdaStok(stokGudang, 'Aksesoris')  -> false
// ------------------------------------------------------------
function semuaKategoriAdaStok(daftar, kategori) {
  // TODO: tulis kode kamu di sini
  const daftarKategori = daftar.filter((d) => d.kategori === kategori);
  const cekStok = daftarKategori.every((d) => d.stok > 0);

  return cekStok;
}

// ------------------------------------------------------------
// 4. cariBarang(daftar, kode)
// Kembalikan object barang dengan kode tersebut, atau undefined.
// Contoh:
//   cariBarang(stokGudang, 'BRG-03') -> object Charger 65W
//   cariBarang(stokGudang, 'BRG-99') -> undefined
// ------------------------------------------------------------
function cariBarang(daftar, kode) {
  // TODO: tulis kode kamu di sini
  return daftar.find((d) => d.kode === kode);
}

// ------------------------------------------------------------
// 5. tambahStokSalinan(daftar, kode, tambahan)
// Kembalikan ARRAY BARU berisi semua barang, dengan stok barang ber-kode
// ditambah `tambahan`. Array dan object ASLI tidak boleh berubah.
// Kalau kode tidak ada, kembalikan salinan array tanpa perubahan.
// Contoh:
//   tambahStokSalinan(stokGudang, 'BRG-01', 6)[0].stok -> 20
//   stokGudang[0].stok -> tetap 14
// ------------------------------------------------------------
function tambahStokSalinan(daftar, kode, tambahan) {
  // TODO: tulis kode kamu di sini
  return daftar.map((barang) => {
    if (barang.kode === kode) {
      return { ...barang, stok: barang.stok + tambahan };
    } else {
      return { ...barang };
    }
  });

  // ITU KOK BARANG BISA DI SPREAD? kan di map itu dia berarti mecah array/object kan? sedangkan kalau gak salah di map itu udah mewakili masing masing elemen?
}

// ------------------------------------------------------------
// 6. kategoriUnik(daftar)
// Kembalikan array nama kategori yang unik, urut sesuai kemunculan pertama.
// Contoh: kategoriUnik(stokGudang) -> ['Elektronik', 'Aksesoris']
// ------------------------------------------------------------
function kategoriUnik(daftar) {
  // TODO: tulis kode kamu di sini
  const kategoriDaftar = daftar.map((d) => d.kategori);

  const kategoriUnik = [...new Set(kategoriDaftar)];

  return kategoriUnik;
}

// ============================================================
// PENGUJIAN MANDIRI — JANGAN DIUBAH
// ============================================================

let jumlahLulus = 0;
let jumlahTes = 0;

function sama(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function uji(label, fn, harapan) {
  let keluaran;
  try {
    keluaran = fn();
  } catch (error) {
    keluaran = "ERROR: " + error.message;
  }

  const tepat = sama(keluaran, harapan);
  jumlahTes++;
  if (tepat) jumlahLulus++;

  const tanda = tepat ? "LULUS" : "BELUM";
  console.log(
    `${tanda} | ${label} | hasil: ${JSON.stringify(keluaran)} | harapan: ${JSON.stringify(harapan)}`,
  );
}

console.log("\n--- 1. namaHabis ---");
uji("namaHabis(stokGudang)", () => namaHabis(stokGudang), [
  "Mouse Pad",
  "Mouse Wireless",
]);
uji("namaHabis([])", () => namaHabis([]), []);

console.log("\n--- 2. totalNilaiKategori ---");
uji(
  "totalNilaiKategori(stokGudang, 'Elektronik')",
  () => totalNilaiKategori(stokGudang, "Elektronik"),
  2615000,
);
uji(
  "totalNilaiKategori(stokGudang, 'Aksesoris')",
  () => totalNilaiKategori(stokGudang, "Aksesoris"),
  360000,
);

console.log("\n--- 3. semuaKategoriAdaStok ---");
uji(
  "semuaKategoriAdaStok(stokGudang, 'Elektronik')",
  () => semuaKategoriAdaStok(stokGudang, "Elektronik"),
  true,
);
uji(
  "semuaKategoriAdaStok(stokGudang, 'Aksesoris')",
  () => semuaKategoriAdaStok(stokGudang, "Aksesoris"),
  false,
);

console.log("\n--- 4. cariBarang ---");
uji(
  "cariBarang(stokGudang, 'BRG-03').nama",
  () => cariBarang(stokGudang, "BRG-03").nama,
  "Charger 65W",
);
uji(
  "cariBarang(stokGudang, 'BRG-99')",
  () => cariBarang(stokGudang, "BRG-99"),
  undefined,
);

console.log("\n--- 5. tambahStokSalinan ---");
uji(
  "tambahStokSalinan(stokGudang, 'BRG-01', 6)[0].stok",
  () => tambahStokSalinan(stokGudang, "BRG-01", 6)[0].stok,
  20,
);
uji(
  "hasil tambahStokSalinan adalah array baru",
  () => {
    const hasil = tambahStokSalinan(stokGudang, "BRG-01", 6);
    return (
      Array.isArray(hasil) &&
      hasil !== stokGudang &&
      hasil.length === stokGudang.length
    );
  },
  true,
);
uji(
  "array dan object asli tidak berubah setelah tambahStokSalinan",
  () => {
    const hasil = tambahStokSalinan(stokGudang, "BRG-01", 6);
    return (
      Array.isArray(hasil) &&
      stokGudang[0].stok === 14 &&
      stokGudang[0].harga === 45000
    );
  },
  true,
);
uji(
  "tambahStokSalinan(stokGudang, 'BRG-03', 4)[2].stok",
  () => tambahStokSalinan(stokGudang, "BRG-03", 4)[2].stok,
  10,
);
uji(
  "tambahStokSalinan kode tidak ada mengembalikan salinan panjang sama",
  () => {
    const hasil = tambahStokSalinan(stokGudang, "BRG-99", 99);
    return hasil.length === stokGudang.length && hasil !== stokGudang;
  },
  true,
);

console.log("\n--- 6. kategoriUnik ---");
uji("kategoriUnik(stokGudang)", () => kategoriUnik(stokGudang), [
  "Elektronik",
  "Aksesoris",
]);
uji("kategoriUnik([])", () => kategoriUnik([]), []);

console.log(`\nSkor Tantangan Week 02: ${jumlahLulus}/${jumlahTes} lulus`);
if (jumlahLulus === jumlahTes) {
  console.log('Semua lulus! Kirim ke mentor: "Cek tantangan Week 02 gw"');
} else {
  console.log(
    "Masih ada yang belum lulus. Perbaiki dulu sebelum minta review.",
  );
}
