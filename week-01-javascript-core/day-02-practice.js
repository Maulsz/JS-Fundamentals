// ============================================================
// DAY 2 — PRACTICE: Scope & Alur Eksekusi
// Kasus: Membaca jejak eksekusi program kasir
// Jalankan: node week-01-javascript-core/day-02-practice.js
// ============================================================

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — Prediksi Output
// ------------------------------------------------------------
// Baca potongan kode di bawah ini (jangan dijalankan dulu),
// lalu tulis output yang tercetak, berurutan, sebagai string.
// Tulis prediksimu SEBELUM menjalankan file ini.
//
// --- Potongan A ---
// const pajak = 0.1;
// let total = 0;
//
// function hitungTotal(harga) {
//   let total = harga * 2;
//   console.log(total);
//   return total;
// }
//
// hitungTotal(15000);
// console.log(total);
// console.log(pajak);
//
// --- Potongan B ---
// let stok = 5;
// if (stok > 0) {
//   let stok = 10;
//   stok = stok - 3;
//   console.log(stok);
// }
// console.log(stok);
// ------------------------------------------------------------

const prediksiOutput1 = ["30000", "0", "0.1"]; // TODO: isi 3 string, output Potongan A
const prediksiOutput2 = ["7", "5"]; // TODO: isi 2 string, output Potongan B

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — Urutan Output
// ------------------------------------------------------------
// Baca potongan kode berikut, lalu tulis urutan huruf yang tercetak.
//
// console.log('A');
//
// function pesan() {
//   console.log('B');
//   return 'C';
// }
//
// function proses() {
//   console.log(pesan());
//   console.log('D');
// }
//
// console.log('E');
// proses();
// ------------------------------------------------------------

const urutanOutput = ["A", "E", "B", "C", "D"]; // TODO: isi 5 string huruf sesuai urutan output

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — Perbaiki Bug
// ------------------------------------------------------------
// Function di bawah ini bermaksud memberi 1 poin untuk setiap
// Rp10.000 penuh dari total belanja, TAPI selalu mengembalikan 0.
// Cari penyebabnya dan perbaiki langsung di function ini.
// (Math.floor(x) membulatkan ke bawah, mis. Math.floor(7.5) -> 7)
//
// Contoh:
//   hitungPoin(75000) -> 7
//   hitungPoin(20000) -> 0
//   hitungPoin(50000) -> 5
// ------------------------------------------------------------
function hitungPoin(totalBelanja) {
  let poin = 0;
  if (totalBelanja >= 50000) {
    poin = Math.floor(totalBelanja / 10000);
  }
  return poin;
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — hitungDiskon & hitungTotalBayar
// ------------------------------------------------------------
// a) hitungDiskon(total)
//    - Kalau total minimal 50000 -> kembalikan 10% dari total
//    - Kalau kurang dari 50000 -> kembalikan 0
//
// b) hitungTotalBayar(harga, jumlah)
//    - Hitung total = harga * jumlah
//    - Panggil hitungDiskon(total) (jangan hitung ulang diskonnya)
//    - Kembalikan total - diskon
//
// Contoh:
//   hitungDiskon(85000) -> 8500
//   hitungTotalBayar(25000, 2) -> 45000
// ------------------------------------------------------------
function hitungDiskon(total) {
  // TODO: tulis kode kamu di sini
  if (total >= 50000) {
    return total * 0.1;
  } else {
    return 0;
  }
}

function hitungTotalBayar(harga, jumlah) {
  // TODO: tulis kode kamu di sini (gunakan hitungDiskon)
  let total = harga * jumlah;
  // const diskon = hitungDiskon(total);

  return total - hitungDiskon(total);
}

// ------------------------------------------------------------
// TUGAS 5 (BONUS) — rincianPembayaran(harga, jumlah)
// ------------------------------------------------------------
// Kembalikan object dengan urutan properti: total, diskon, bayar.
// Gunakan hitungDiskon untuk menghitung diskonnya.
//
// Contoh:
//   rincianPembayaran(25000, 2) -> { total: 50000, diskon: 5000, bayar: 45000 }
// ------------------------------------------------------------
function rincianPembayaran(harga, jumlah) {
  // TODO (bonus): tulis kode kamu di sini
  let total = harga * jumlah;
  const diskon = hitungDiskon(total);

  return {
    total: total,
    diskon: diskon,
    bayar: total - diskon,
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

console.log("--- Tugas 1: prediksi output ---");
uji("prediksiOutput1", () => prediksiOutput1, ["30000", "0", "0.1"]);
uji("prediksiOutput2", () => prediksiOutput2, ["7", "5"]);

console.log("\n--- Tugas 2: urutan output ---");
uji("urutanOutput", () => urutanOutput, ["A", "E", "B", "C", "D"]);

console.log("\n--- Tugas 3: hitungPoin (perbaiki bug) ---");
uji("hitungPoin(75000)", () => hitungPoin(75000), 7);
uji("hitungPoin(20000)", () => hitungPoin(20000), 0);
uji("hitungPoin(50000)", () => hitungPoin(50000), 5);
uji("hitungPoin(99999)", () => hitungPoin(99999), 9);

console.log("\n--- Tugas 4: hitungDiskon & hitungTotalBayar ---");
uji("hitungDiskon(40000)", () => hitungDiskon(40000), 0);
uji("hitungDiskon(50000)", () => hitungDiskon(50000), 5000);
uji("hitungDiskon(90000)", () => hitungDiskon(90000), 9000);
uji("hitungTotalBayar(12000, 3)", () => hitungTotalBayar(12000, 3), 36000);
uji("hitungTotalBayar(25000, 2)", () => hitungTotalBayar(25000, 2), 45000);
uji("hitungTotalBayar(30000, 3)", () => hitungTotalBayar(30000, 3), 81000);

console.log("\n--- Tugas 5 (bonus): rincianPembayaran ---");
uji(
  "rincianPembayaran(12000, 3)",
  () => rincianPembayaran(12000, 3),
  { total: 36000, diskon: 0, bayar: 36000 },
  "bonus",
);
uji(
  "rincianPembayaran(25000, 2)",
  () => rincianPembayaran(25000, 2),
  { total: 50000, diskon: 5000, bayar: 45000 },
  "bonus",
);
uji(
  "rincianPembayaran(30000, 3)",
  () => rincianPembayaran(30000, 3),
  { total: 90000, diskon: 9000, bayar: 81000 },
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
