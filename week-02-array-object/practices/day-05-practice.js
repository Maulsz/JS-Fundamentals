// ============================================================
// DAY 5 — PRACTICE: map(), filter(), find()
// Kasus: Laporan transaksi penjualan
// Jalankan: node week-02-array-object/practices/day-05-practice.js
// ============================================================

console.log("\n");

// Data transaksi — JANGAN DIUBAH (dipakai TES OTOMATIS)
// subtotal satu transaksi = jumlah * hargaSatuan
const daftarTransaksi = [
  {
    id: "TRX-001",
    pelanggan: "Rina",
    produk: "Mouse Wireless",
    kategori: "Aksesoris",
    jumlah: 2,
    hargaSatuan: 85000,
    status: "selesai",
  },
  {
    id: "TRX-002",
    pelanggan: "Budi",
    produk: "Monitor 24 Inch",
    kategori: "Display",
    jumlah: 1,
    hargaSatuan: 1750000,
    status: "selesai",
  },
  {
    id: "TRX-003",
    pelanggan: "Rina",
    produk: "Keyboard Mekanik",
    kategori: "Aksesoris",
    jumlah: 1,
    hargaSatuan: 450000,
    status: "batal",
  },
  {
    id: "TRX-004",
    pelanggan: "Sari",
    produk: "Laptop Stand",
    kategori: "Aksesoris",
    jumlah: 3,
    hargaSatuan: 120000,
    status: "selesai",
  },
  {
    id: "TRX-005",
    pelanggan: "Budi",
    produk: "Webcam HD",
    kategori: "Aksesoris",
    jumlah: 1,
    hargaSatuan: 275000,
    status: "selesai",
  },
  {
    id: "TRX-006",
    pelanggan: "Sari",
    produk: "Monitor 24 Inch",
    kategori: "Display",
    jumlah: 2,
    hargaSatuan: 1750000,
    status: "batal",
  },
  {
    id: "TRX-007",
    pelanggan: "Rina",
    produk: "Webcam HD",
    kategori: "Aksesoris",
    jumlah: 4,
    hargaSatuan: 275000,
    status: "selesai",
  },
];

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — ambilIdTransaksi(daftar)
// ------------------------------------------------------------
// Kembalikan array berisi semua id transaksi (urutan sama).
// Wajib memakai map().
//
// Contoh:
//   ambilIdTransaksi(daftarTransaksi) -> ['TRX-001', 'TRX-002', ...]
// ------------------------------------------------------------
function ambilIdTransaksi(daftar) {
  // TODO: tulis kode kamu di sini
  // const idTransaksi = daftar.map((produk) => produk.id);

  // return idTransaksi;
  return daftar.map((transaksi) => transaksi.id);
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — transaksiSelesai(daftar)
// ------------------------------------------------------------
// Kembalikan array transaksi yang statusnya 'selesai' (urutan sama).
// Wajib memakai filter().
//
// Contoh:
//   transaksiSelesai(daftarTransaksi).length -> 5
// ------------------------------------------------------------
function transaksiSelesai(daftar) {
  // TODO: tulis kode kamu di sini
  // const transaksiSelesai = daftar.filter(
  //   (transaksi) => transaksi.status === "selesai",
  // );

  // return transaksiSelesai;

  return daftar.filter((transaksi) => {
    return transaksi.status === "selesai";
  });
}

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — cariTransaksi(daftar, id)
// ------------------------------------------------------------
// Kembalikan object transaksi yang id-nya sama dengan 'id'.
// Kalau tidak ditemukan kembalikan undefined.
// Wajib memakai find().
//
// Contoh:
//   cariTransaksi(daftarTransaksi, 'TRX-004').produk -> 'Laptop Stand'
//   cariTransaksi(daftarTransaksi, 'TRX-999')        -> undefined
// ------------------------------------------------------------
function cariTransaksi(daftar, id) {
  // TODO: tulis kode kamu di sini
  // return daftar.find((produk) => produk.id === id);

  const cariTransaksi = daftar.find((transaksi) => {
    return transaksi.id === id;
  });

  return cariTransaksi;
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — totalBelanjaPelanggan(daftar, namaPelanggan)
// ------------------------------------------------------------
// Ketentuan:
//   - Ambil transaksi milik namaPelanggan yang statusnya 'selesai'
//   - Ubah tiap transaksi menjadi subtotal = jumlah * hargaSatuan
//   - Jumlahkan semua subtotal, kembalikan angkanya
//   - Kalau tidak ada transaksi yang cocok, kembalikan 0
// Gunakan filter() lalu map(), lalu jumlahkan hasilnya.
//
// Contoh:
//   totalBelanjaPelanggan(daftarTransaksi, 'Rina') -> 1270000
// ------------------------------------------------------------
function totalBelanjaPelanggan(daftar, namaPelanggan) {
  // TODO: tulis kode kamu di sini
  // const transaksiSukes = daftar.filter(
  //   (transaksi) =>
  //     transaksi.pelanggan === namaPelanggan && transaksi.status === "selesai",
  // );

  // const subtotal = transaksiSukes.map(
  //   (transaksi) => transaksi.jumlah * transaksi.hargaSatuan,
  // );

  const transaksi = daftar
    .filter(
      (transaksi) =>
        transaksi.pelanggan === namaPelanggan && transaksi.status === "selesai",
    )
    .map((transaksi) => transaksi.jumlah * transaksi.hargaSatuan);

  let totalSubtotal = 0;

  for (const subtotals of transaksi) {
    totalSubtotal += subtotals;
  }

  return totalSubtotal;

  // INI nanti pas udah selesai semua lu jelasin alurnya serta logic nya yak, dan apakah ada cara lain nya ini atau tidak
}

// ------------------------------------------------------------
// TUGAS 5 (WAJIB) — cariTransaksiPertamaDiAtas(daftar, minimal)
// ------------------------------------------------------------
// Kembalikan transaksi PERTAMA (urutan array) yang:
//   - statusnya 'selesai', DAN
//   - subtotalnya (jumlah * hargaSatuan) LEBIH DARI 'minimal'
// Kalau tidak ada, kembalikan undefined. Wajib memakai find().
//
// Contoh:
//   cariTransaksiPertamaDiAtas(daftarTransaksi, 500000).id -> 'TRX-002'
//   cariTransaksiPertamaDiAtas(daftarTransaksi, 2000000)   -> undefined
// ------------------------------------------------------------
function cariTransaksiPertamaDiAtas(daftar, minimal) {
  // TODO: tulis kode kamu di sini
  const transaksiPertama = daftar.find(
    (transaksi) =>
      transaksi.status === "selesai" &&
      transaksi.jumlah * transaksi.hargaSatuan > minimal,
  );

  return transaksiPertama;

  // ini pertanyaan gw sama buat tugas empat, kan itu bagian "kalau tidak ada, kembalikan....." , nah gw bingung nya gw gak perlu buat pengondisian yah di sini? soalnya yang di atas kalau gak ada kembalikan 0 dan kalau tugas 5 ini kembalikan undifined, gw belum nulis apa apa buat itunya eh udah lolos ternyata. coba lu jawab ini soalnya gw agak lama mikirin gimana bentuk kondisi nya jer:v
}

// ------------------------------------------------------------
// TUGAS 6 (BONUS) — ringkasanStatus(daftar)
// ------------------------------------------------------------
// Kembalikan object { selesai: <jumlah transaksi selesai>, batal: <jumlah transaksi batal> }.
// Untuk array kosong hasilnya { selesai: 0, batal: 0 }.
//
// Contoh:
//   ringkasanStatus(daftarTransaksi) -> { selesai: 5, batal: 2 }
// ------------------------------------------------------------
function ringkasanStatus(daftar) {
  // TODO (bonus): tulis kode kamu di sini
  // const transaksSelesai = daftar.filter(
  //   (transaksi) => transaksi.status === "selesai",
  // );
  // const transaksiBatal = daftar.filter(
  //   (transaksi) => transaksi.status === "batal",
  // );

  // return {
  //   selesai: transaksSelesai.length,
  //   batal: transaksiBatal.length,
  // };

  return {
    selesai: daftar.filter((transaksi) => transaksi.status === "selesai")
      .length,
    batal: daftar.filter((transaksi) => transaksi.status === "batal").length,
  };
}

// ============================================================
// TES OTOMATIS — JANGAN DIUBAH
// ============================================================
const skor = {
  wajib: { lulus: 0, total: 0 },
  bonus: { lulus: 0, total: 0 },
};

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

console.log("--- Tugas 1: ambilIdTransaksi ---");
uji(
  "ambilIdTransaksi(daftarTransaksi).length",
  () => ambilIdTransaksi(daftarTransaksi).length,
  7,
);
uji(
  "ambilIdTransaksi(daftarTransaksi)",
  () => ambilIdTransaksi(daftarTransaksi),
  ["TRX-001", "TRX-002", "TRX-003", "TRX-004", "TRX-005", "TRX-006", "TRX-007"],
);
uji("ambilIdTransaksi([])", () => ambilIdTransaksi([]), []);

console.log("\n--- Tugas 2: transaksiSelesai ---");
uji(
  "transaksiSelesai(daftarTransaksi).length",
  () => transaksiSelesai(daftarTransaksi).length,
  5,
);
uji(
  "transaksiSelesai(daftarTransaksi) [id]",
  () => transaksiSelesai(daftarTransaksi).map((t) => t.id),
  ["TRX-001", "TRX-002", "TRX-004", "TRX-005", "TRX-007"],
);

console.log("\n--- Tugas 3: cariTransaksi ---");
uji(
  "cariTransaksi(daftarTransaksi, 'TRX-004').produk",
  () => cariTransaksi(daftarTransaksi, "TRX-004").produk,
  "Laptop Stand",
);
uji(
  "cariTransaksi(daftarTransaksi, 'TRX-002').pelanggan",
  () => cariTransaksi(daftarTransaksi, "TRX-002").pelanggan,
  "Budi",
);
uji(
  "cariTransaksi(daftarTransaksi, 'TRX-999')",
  () => cariTransaksi(daftarTransaksi, "TRX-999"),
  undefined,
);

console.log("\n--- Tugas 4: totalBelanjaPelanggan ---");
uji(
  "totalBelanjaPelanggan(daftarTransaksi, 'Rina')",
  () => totalBelanjaPelanggan(daftarTransaksi, "Rina"),
  1270000,
);
uji(
  "totalBelanjaPelanggan(daftarTransaksi, 'Budi')",
  () => totalBelanjaPelanggan(daftarTransaksi, "Budi"),
  2025000,
);
uji(
  "totalBelanjaPelanggan(daftarTransaksi, 'Sari')",
  () => totalBelanjaPelanggan(daftarTransaksi, "Sari"),
  360000,
);
uji(
  "totalBelanjaPelanggan(daftarTransaksi, 'Andi')",
  () => totalBelanjaPelanggan(daftarTransaksi, "Andi"),
  0,
);

console.log("\n--- Tugas 5: cariTransaksiPertamaDiAtas ---");
uji(
  "cariTransaksiPertamaDiAtas(daftarTransaksi, 100000).id",
  () => cariTransaksiPertamaDiAtas(daftarTransaksi, 100000).id,
  "TRX-001",
);
uji(
  "cariTransaksiPertamaDiAtas(daftarTransaksi, 500000).id",
  () => cariTransaksiPertamaDiAtas(daftarTransaksi, 500000).id,
  "TRX-002",
);
uji(
  "cariTransaksiPertamaDiAtas(daftarTransaksi, 2000000)",
  () => cariTransaksiPertamaDiAtas(daftarTransaksi, 2000000),
  undefined,
);
uji(
  "cariTransaksiPertamaDiAtas(daftarTransaksi, 1750000) [harus lebih dari]",
  () => cariTransaksiPertamaDiAtas(daftarTransaksi, 1750000),
  undefined,
);

console.log("\n--- Tugas 6 (bonus): ringkasanStatus ---");
uji(
  "ringkasanStatus(daftarTransaksi)",
  () => ringkasanStatus(daftarTransaksi),
  { selesai: 5, batal: 2 },
  "bonus",
);
uji(
  "ringkasanStatus([])",
  () => ringkasanStatus([]),
  { selesai: 0, batal: 0 },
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
