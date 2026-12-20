// ============================================================
// DAY 1 — PRACTICE: Function, Parameter, Argument, Return
// Kasus: Sistem Harga Kasir
// Jalankan: node week-01-javascript-core/day-01-practice.js
// ============================================================

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — hitungHargaAkhir(harga, jumlah)
// ------------------------------------------------------------
// Ketentuan:
//   1. total = harga x jumlah
//   2. Kalau total minimal 50000 -> diskon 10%
//   3. Kalau total di bawah 50000 -> tanpa diskon
//   4. Kembalikan harga akhir lewat return (bukan console.log)
//
// Contoh:
//   hitungHargaAkhir(12000, 3) -> 36000
//   hitungHargaAkhir(30000, 3) -> 81000
// ------------------------------------------------------------
console.log("\n");

function hitungHargaAkhir(harga, jumlah) {
  // TODO: tulis kode kamu di sini
  const total = harga * jumlah;
  if (total >= 50000) {
    const diskon = total * 0.1; // pertanyaan gw, kenapa harus di tampung dulu di variable?
    return total - diskon;
  } else {
    return total;
  }
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — hitungKembalian(uangBayar, totalBelanja)
// ------------------------------------------------------------
// Ketentuan:
//   - Kembalikan uang kembalian = uangBayar - totalBelanja
//   - Kembalikan lewat return
//
// Contoh:
//   hitungKembalian(50000, 36000) -> 14000
// ------------------------------------------------------------
function hitungKembalian(uangBayar, totalBelanja) {
  // TODO: tulis kode kamu di sini
  const kembalian = uangBayar - totalBelanja;
  return kembalian;
}

// ------------------------------------------------------------
// TUGAS 3 (BONUS) — hitungHargaAkhirMember(harga, jumlah, isMember)
// ------------------------------------------------------------
// Ketentuan:
//   - Hitung dulu harga akhir seperti aturan Tugas 1 (diskon 10% kalau total >= 50000)
//   - Kalau isMember bernilai true, beri potongan TAMBAHAN 5%
//     yang dihitung dari harga setelah diskon reguler
//   - Kembalikan harga akhir
//
// Contoh:
//   hitungHargaAkhirMember(12000, 3, true)  -> 34200
//   hitungHargaAkhirMember(25000, 2, true)  -> 42750
// ------------------------------------------------------------
function hitungHargaAkhirMember(harga, jumlah, isMember) {
  // TODO (bonus): tulis kode kamu di sini
  const total = harga * jumlah;
  let hargaAkhir = total;

  if (total >= 50000) {
    const diskon = total * 0.1;
    hargaAkhir = total - diskon;
  }

  if (isMember) {
    hargaAkhir = hargaAkhir - hargaAkhir * 0.05;
  }

  return hargaAkhir;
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

console.log("--- Tugas 1: hitungHargaAkhir ---");
uji("hitungHargaAkhir(12000, 3)", () => hitungHargaAkhir(12000, 3), 36000);
uji("hitungHargaAkhir(25000, 2)", () => hitungHargaAkhir(25000, 2), 45000);
uji("hitungHargaAkhir(10000, 1)", () => hitungHargaAkhir(10000, 1), 10000);
uji("hitungHargaAkhir(30000, 3)", () => hitungHargaAkhir(30000, 3), 81000);

console.log("\n--- Tugas 2: hitungKembalian ---");
uji(
  "hitungKembalian(50000, 36000)",
  () => hitungKembalian(50000, 36000),
  14000,
);
uji(
  "hitungKembalian(100000, 81000)",
  () => hitungKembalian(100000, 81000),
  19000,
);
uji(
  "hitungKembalian(20000, 10000)",
  () => hitungKembalian(20000, 10000),
  10000,
);

console.log("\n--- Tugas 3 (bonus): hitungHargaAkhirMember ---");
uji(
  "hitungHargaAkhirMember(12000, 3, false)",
  () => hitungHargaAkhirMember(12000, 3, false),
  36000,
  "bonus",
);
uji(
  "hitungHargaAkhirMember(12000, 3, true)",
  () => hitungHargaAkhirMember(12000, 3, true),
  34200,
  "bonus",
);
uji(
  "hitungHargaAkhirMember(25000, 2, true)",
  () => hitungHargaAkhirMember(25000, 2, true),
  42750,
  "bonus",
);
uji(
  "hitungHargaAkhirMember(30000, 3, true)",
  () => hitungHargaAkhirMember(30000, 3, true),
  76950,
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
