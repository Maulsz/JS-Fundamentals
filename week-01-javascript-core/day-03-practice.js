// ============================================================
// DAY 3 — PRACTICE: Parameter Lanjutan, Conditional, Validasi
// Kasus: Validasi transaksi kasir & diskon member
// Jalankan: node week-01-javascript-core/day-03-practice.js
// ============================================================

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — validasiNama(nama)
// ------------------------------------------------------------
// Ketentuan:
//   - Kembalikan true kalau nama adalah string DAN panjangnya
//     setelah trim minimal 3 karakter
//   - Selain itu kembalikan false (termasuk angka, null, undefined)
//
// Contoh:
//   validasiNama('Budi')     -> true
//   validasiNama('  Budi  ') -> true
//   validasiNama('Al')       -> false
//   validasiNama(123)        -> false
// ------------------------------------------------------------
function validasiNama(nama) {
  // TODO: tulis kode kamu di sini
  if (typeof nama === "string" && nama.trim().length >= 3) {
    return true;
  } else {
    return false;
  }
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — validasiJumlah(jumlah)
// ------------------------------------------------------------
// Ketentuan:
//   - Kembalikan true kalau jumlah adalah bilangan bulat
//     dari 1 sampai 99 (termasuk 1 dan 99)
//   - Selain itu kembalikan false
//
// Contoh:
//   validasiJumlah(3)   -> true
//   validasiJumlah(0)   -> false
//   validasiJumlah(2.5) -> false
//   validasiJumlah('3') -> false
// ------------------------------------------------------------
function validasiJumlah(jumlah) {
  // TODO: tulis kode kamu di sini
  if (
    Number.isInteger(jumlah) &&
    jumlah >= 1 &&
    jumlah <= 99
  ) // apakah di sini harus pake and operator (pas cek angka nya), kenapa tidak or saja
  {
    return true;
  } else {
    return false;
  }
}

// Dan juga, gw belum pernah pake validasi isInteger begini brok, ama properti Number Number itu

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — validasiTransaksi(nama, harga, jumlah)
// ------------------------------------------------------------
// Ketentuan:
//   Cek berurutan, kembalikan pesan PERTAMA yang gagal:
//     1. validasiNama(nama) false                     -> 'Nama tidak valid'
//     2. validasiJumlah(jumlah) false                 -> 'Jumlah tidak valid'
//     3. harga bukan number, atau NaN, atau harga <= 0 -> 'Harga tidak valid'
//     4. semua lolos                                   -> 'VALID'
//
//   Wajib memakai validasiNama dan validasiJumlah yang sudah kamu buat.
//
// Contoh:
//   validasiTransaksi('Budi', 12000, 3) -> 'VALID'
//   validasiTransaksi('Al', 12000, 3)   -> 'Nama tidak valid'
//   validasiTransaksi('Budi', -5000, 2) -> 'Harga tidak valid'
// ------------------------------------------------------------
function validasiTransaksi(nama, harga, jumlah) {
  // TODO: tulis kode kamu di sini (gunakan guard clause)
  if (validasiNama(nama) === false) {
    return "Nama tidak valid";
  }
  if (validasiJumlah(jumlah) === false) {
    return "Jumlah tidak valid";
  }
  if (typeof harga !== "number" || Number.isNaN(harga) || harga <= 0) {
    return "Harga tidak valid";
  }

  // Pertanyaan gw kenapa valdasi terakhir pake nya or
  // dan isNan itu apa cok

  return "VALID";
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — hitungTotalBayar(harga, jumlah, isMember = false)
// ------------------------------------------------------------
// Ketentuan:
//   1. total = harga * jumlah
//   2. Tentukan persentase diskon dasar dari total:
//        total >= 100000 -> 15%
//        total >= 50000  -> 10%
//        selain itu      -> 0%
//   3. Kalau isMember true, TAMBAHKAN 5% ke persentase diskon
//      (persentase dijumlah dulu, baru dikalikan total)
//   4. diskon = total * persentase / 100
//   5. Kembalikan total - diskon
//   6. isMember punya nilai default false
//
// Contoh:
//   hitungTotalBayar(30000, 3, false) -> 81000   (total 90000, diskon 10%)
//   hitungTotalBayar(30000, 3, true)  -> 76500   (total 90000, diskon 15%)
//   hitungTotalBayar(10000, 2, true)  -> 19000   (total 20000, diskon 5%)
//   hitungTotalBayar(30000, 3)        -> 81000   (isMember pakai default false)
// ------------------------------------------------------------
function hitungTotalBayar(harga, jumlah, isMember = false) {
  // TODO: tulis kode kamu di sini
  const total = harga * jumlah;
  let presentaseDiskon = 0;

  if (total >= 100000) {
    presentaseDiskon = 15;
  } else if (total >= 50000) {
    presentaseDiskon = 10;
  }

  if (isMember) {
    presentaseDiskon += 5;
  }
  let diskon = (total * presentaseDiskon) / 100;

  let totalAkhir = total - diskon;

  return totalAkhir;
}

// Ini jujur gw masih bingung soalny alur code nya dan logic nya jadi nanti jelasin dan masukin ke dokumentasi day 03

// ------------------------------------------------------------
// TUGAS 5 (BONUS) — hitungTotalBayarMaks(harga, jumlah, isMember = false)
// ------------------------------------------------------------
// Sama seperti Tugas 4, TAPI nilai diskon dibatasi maksimal 50000.
// Kalau hasil hitungan diskon lebih dari 50000, pakai 50000.
//
// Contoh:
//   hitungTotalBayarMaks(500000, 1, true)  -> 450000  (diskon 20% = 100000, dibatasi 50000)
//   hitungTotalBayarMaks(500000, 1, false) -> 450000  (diskon 15% = 75000, dibatasi 50000)
//   hitungTotalBayarMaks(30000, 3, true)   -> 76500   (diskon 13500, tidak kena batas)
// ------------------------------------------------------------
function hitungTotalBayarMaks(harga, jumlah, isMember = false) {
  // TODO (bonus): tulis kode kamu di sini
  const total = harga * jumlah;
  let presentaseDiskon = 0;

  if (total >= 100000) {
    presentaseDiskon = 15;
  } else if (total >= 50000) {
    presentaseDiskon = 10;
  }

  if (isMember) {
    presentaseDiskon += 5;
  }

  let diskon = (total * presentaseDiskon) / 100;

  if (diskon >= 50000) {
    diskon = 50000;
  }

  return total - diskon;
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

console.log("--- Tugas 1: validasiNama ---");
uji("validasiNama('Budi')", () => validasiNama("Budi"), true);
uji("validasiNama('  Budi  ')", () => validasiNama("  Budi  "), true);
uji("validasiNama('Al')", () => validasiNama("Al"), false);
uji("validasiNama('   ')", () => validasiNama("   "), false);
uji("validasiNama('')", () => validasiNama(""), false);
uji("validasiNama(123)", () => validasiNama(123), false);
uji("validasiNama(null)", () => validasiNama(null), false);
uji("validasiNama(undefined)", () => validasiNama(undefined), false);

console.log("\n--- Tugas 2: validasiJumlah ---");
uji("validasiJumlah(1)", () => validasiJumlah(1), true);
uji("validasiJumlah(50)", () => validasiJumlah(50), true);
uji("validasiJumlah(99)", () => validasiJumlah(99), true);
uji("validasiJumlah(0)", () => validasiJumlah(0), false);
uji("validasiJumlah(-1)", () => validasiJumlah(-1), false);
uji("validasiJumlah(100)", () => validasiJumlah(100), false);
uji("validasiJumlah(2.5)", () => validasiJumlah(2.5), false);
uji("validasiJumlah('3')", () => validasiJumlah("3"), false);
uji("validasiJumlah(NaN)", () => validasiJumlah(NaN), false);

console.log("\n--- Tugas 3: validasiTransaksi ---");
uji(
  "validasiTransaksi('Budi', 12000, 3)",
  () => validasiTransaksi("Budi", 12000, 3),
  "VALID",
);
uji(
  "validasiTransaksi('  Budi  ', 12000, 3)",
  () => validasiTransaksi("  Budi  ", 12000, 3),
  "VALID",
);
uji(
  "validasiTransaksi('Al', 12000, 3)",
  () => validasiTransaksi("Al", 12000, 3),
  "Nama tidak valid",
);
uji(
  "validasiTransaksi('   ', 12000, 3)",
  () => validasiTransaksi("   ", 12000, 3),
  "Nama tidak valid",
);
uji(
  "validasiTransaksi(123, 12000, 3)",
  () => validasiTransaksi(123, 12000, 3),
  "Nama tidak valid",
);
uji(
  "validasiTransaksi('Budi', 12000, 0)",
  () => validasiTransaksi("Budi", 12000, 0),
  "Jumlah tidak valid",
);
uji(
  "validasiTransaksi('Budi', 12000, 2.5)",
  () => validasiTransaksi("Budi", 12000, 2.5),
  "Jumlah tidak valid",
);
uji(
  "validasiTransaksi('Budi', 12000, 100)",
  () => validasiTransaksi("Budi", 12000, 100),
  "Jumlah tidak valid",
);
uji(
  "validasiTransaksi('Budi', 12000, '3')",
  () => validasiTransaksi("Budi", 12000, "3"),
  "Jumlah tidak valid",
);
uji(
  "validasiTransaksi('Budi', -5000, 2)",
  () => validasiTransaksi("Budi", -5000, 2),
  "Harga tidak valid",
);
uji(
  "validasiTransaksi('Budi', 0, 2)",
  () => validasiTransaksi("Budi", 0, 2),
  "Harga tidak valid",
);
uji(
  "validasiTransaksi('Budi', '12000', 2)",
  () => validasiTransaksi("Budi", "12000", 2),
  "Harga tidak valid",
);
uji(
  "validasiTransaksi('Budi', NaN, 2)",
  () => validasiTransaksi("Budi", NaN, 2),
  "Harga tidak valid",
);
uji(
  "validasiTransaksi('Al', -5000, 0)",
  () => validasiTransaksi("Al", -5000, 0),
  "Nama tidak valid",
);
uji(
  "validasiTransaksi('Budi', -5000, 0)",
  () => validasiTransaksi("Budi", -5000, 0),
  "Jumlah tidak valid",
);

console.log("\n--- Tugas 4: hitungTotalBayar ---");
uji(
  "hitungTotalBayar(30000, 3, false)",
  () => hitungTotalBayar(30000, 3, false),
  81000,
);
uji(
  "hitungTotalBayar(30000, 3, true)",
  () => hitungTotalBayar(30000, 3, true),
  76500,
);
uji(
  "hitungTotalBayar(25000, 4, false)",
  () => hitungTotalBayar(25000, 4, false),
  85000,
);
uji(
  "hitungTotalBayar(25000, 4, true)",
  () => hitungTotalBayar(25000, 4, true),
  80000,
);
uji(
  "hitungTotalBayar(10000, 2, true)",
  () => hitungTotalBayar(10000, 2, true),
  19000,
);
uji(
  "hitungTotalBayar(10000, 4, false)",
  () => hitungTotalBayar(10000, 4, false),
  40000,
);
uji(
  "hitungTotalBayar(30000, 3) [default isMember]",
  () => hitungTotalBayar(30000, 3),
  81000,
);
uji(
  "hitungTotalBayar(10000, 2) [default isMember]",
  () => hitungTotalBayar(10000, 2),
  20000,
);

console.log("\n--- Tugas 5 (bonus): hitungTotalBayarMaks ---");
uji(
  "hitungTotalBayarMaks(500000, 1, true)",
  () => hitungTotalBayarMaks(500000, 1, true),
  450000,
  "bonus",
);
uji(
  "hitungTotalBayarMaks(500000, 1, false)",
  () => hitungTotalBayarMaks(500000, 1, false),
  450000,
  "bonus",
);
uji(
  "hitungTotalBayarMaks(30000, 3, true)",
  () => hitungTotalBayarMaks(30000, 3, true),
  76500,
  "bonus",
);
uji(
  "hitungTotalBayarMaks(100000, 1, true)",
  () => hitungTotalBayarMaks(100000, 1, true),
  80000,
  "bonus",
);
uji(
  "hitungTotalBayarMaks(30000, 2, false)",
  () => hitungTotalBayarMaks(30000, 2, false),
  54000,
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
