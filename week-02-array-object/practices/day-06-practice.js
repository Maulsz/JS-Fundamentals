// ============================================================
// DAY 6 — PRACTICE: some, every, destructuring, spread/rest, Set
// Kasus: Data pengguna aplikasi toko
// Jalankan: node week-02-array-object/practices/day-06-practice.js
// ============================================================

console.log("\n");

// Data pengguna — JANGAN DIUBAH (dipakai TES OTOMATIS)
const daftarPengguna = [
  {
    id: 1,
    nama: "Rina",
    umur: 17,
    kota: "Bandung",
    aktif: true,
    peran: "admin",
  },
  {
    id: 2,
    nama: "Budi",
    umur: 16,
    kota: "Jakarta",
    aktif: true,
    peran: "kasir",
  },
  {
    id: 3,
    nama: "Sari",
    umur: 21,
    kota: "Bandung",
    aktif: false,
    peran: "kasir",
  },
  {
    id: 4,
    nama: "Andi",
    umur: 15,
    kota: "Bekasi",
    aktif: true,
    peran: "pelanggan",
  },
  {
    id: 5,
    nama: "Dewi",
    umur: 19,
    kota: "Jakarta",
    aktif: true,
    peran: "pelanggan",
  },
];

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — some() & every()
// ------------------------------------------------------------
// a) semuaAktif(daftar)  -> true kalau SEMUA pengguna aktif === true
// b) adaNonaktif(daftar) -> true kalau ADA minimal satu pengguna aktif === false
// c) semuaDewasa(daftar, umurMinimal) -> true kalau SEMUA pengguna umurnya >= umurMinimal
//
// Contoh:
//   semuaAktif(daftarPengguna)  -> false
//   adaNonaktif(daftarPengguna) -> true
//   semuaDewasa(daftarPengguna, 17) -> false
// ------------------------------------------------------------
function semuaAktif(daftar) {
  // TODO: tulis kode kamu di sini (every)
  return daftar.every((d) => d.aktif === true);
}

function adaNonaktif(daftar) {
  // TODO: tulis kode kamu di sini (some)
  return daftar.some((d) => d.aktif === false);
}

function semuaDewasa(daftar, umurMinimal) {
  // TODO: tulis kode kamu di sini (every)
  return daftar.every((d) => d.umur >= umurMinimal);
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — Destructuring
// ------------------------------------------------------------
// a) ringkasPengguna(pengguna)
//    Pakai destructuring object untuk mengambil nama, kota, peran.
//    Kembalikan string: '<nama> (<peran>) - <kota>'
//    Contoh: ringkasPengguna(daftarPengguna[0]) -> 'Rina (admin) - Bandung'
//
// b) duaNamaPertama(daftar)
//    Pakai destructuring array untuk mengambil dua elemen pertama.
//    Kembalikan string: '<nama pertama>, <nama kedua>'
//    Contoh: duaNamaPertama(daftarPengguna) -> 'Rina, Budi'
// ------------------------------------------------------------
function ringkasPengguna(pengguna) {
  // TODO: tulis kode kamu di sini (const { ... } = pengguna)
  const { nama, kota, peran } = pengguna;

  return `${nama} (${peran}) - ${kota}`;
}

function duaNamaPertama(daftar) {
  // TODO: tulis kode kamu di sini (const [ ... ] = daftar)
  const [pertama, kedua] = daftar;

  return `${pertama.nama}, ${kedua.nama}`;
}

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — tambahPengguna(daftar, penggunaBaru)
// ------------------------------------------------------------
// Kembalikan ARRAY BARU berisi semua pengguna di 'daftar' ditambah 'penggunaBaru'
// di urutan terakhir. Array asli TIDAK BOLEH berubah. Pakai spread.
//
// Contoh:
//   const hasil = tambahPengguna(daftarPengguna, penggunaBaru);
//   hasil.length -> 6
//   daftarPengguna.length -> tetap 5
// ------------------------------------------------------------
function tambahPengguna(daftar, penggunaBaru) {
  // TODO: tulis kode kamu di sini
  const hasil = [...daftar, penggunaBaru];

  return hasil;
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — perbaruiPengguna(pengguna, perubahan)
// ------------------------------------------------------------
// Kembalikan OBJECT BARU berisi semua properti 'pengguna' lalu ditimpa
// dengan properti dari 'perubahan'. Object asli TIDAK BOLEH berubah. Pakai spread.
//
// Contoh:
//   perbaruiPengguna(daftarPengguna[0], { kota: 'Surabaya', aktif: false })
//   -> { id: 1, nama: 'Rina', umur: 17, kota: 'Surabaya', aktif: false, peran: 'admin' }
//   daftarPengguna[0].kota -> tetap 'Bandung'
// ------------------------------------------------------------
function perbaruiPengguna(pengguna, perubahan) {
  // TODO: tulis kode kamu di sini
  const penggunaBaru = { ...pengguna, ...perubahan };
  // const perubahan = { ...perubahan };
  // const hasilGabung = { ...penggunaBaru, ...perubahan };

  // Ini nanti lu tambahin penjelasan kok bisa di buat begini cughs, alur dan logic nya juga kek mana

  return penggunaBaru;
}

// ------------------------------------------------------------
// TUGAS 5 (WAJIB) — jumlahkanSemua(...angka)
// ------------------------------------------------------------
// Terima berapa pun jumlah argument angka, kembalikan total jumlahnya.
// Kalau dipanggil tanpa argument, kembalikan 0. Pakai rest parameter.
//
// Contoh:
//   jumlahkanSemua(1, 2, 3) -> 6
//   jumlahkanSemua()        -> 0
// ------------------------------------------------------------
function jumlahkanSemua(...angka) {
  // TODO: tulis kode kamu di sini
  let total = 0;
  for (const n of angka) {
    total = total + n;
    // apakah ini perlu pake +=? atau bisa + saja? kenapa?
  }

  return total;
}

// ------------------------------------------------------------
// TUGAS 6 (WAJIB) — unikkanKota(daftar)
// ------------------------------------------------------------
// Kembalikan array nama kota yang unik, urut sesuai kemunculan pertama.
// Pakai Set.
//
// Contoh:
//   unikkanKota(daftarPengguna) -> ['Bandung', 'Jakarta', 'Bekasi']
// ------------------------------------------------------------
function unikkanKota(daftar) {
  // TODO: tulis kode kamu di sini
  const daftarKotaUnik = daftar.map((d) => d.kota);
  const daftarUnik = [...new Set(daftarKotaUnik)];

  return daftarUnik;

  // ini juga lu jelasin baik baik sama kek tugas 4
}

// ------------------------------------------------------------
// TUGAS 7 (BONUS) — gabungUnik(angkaA, angkaB)
// ------------------------------------------------------------
// Gabungkan dua array lalu buang duplikatnya, urut sesuai kemunculan pertama.
// Pakai spread + Set.
//
// Contoh:
//   gabungUnik([1, 2, 3], [2, 3, 4]) -> [1, 2, 3, 4]
// ------------------------------------------------------------
function gabungUnik(angkaA, angkaB) {
  // TODO (bonus): tulis kode kamu di sini
  const gabungan = [...angkaA, ...angkaB];
  // ini kenapa dua duannya harus pake spread operator
  const gabunganUnik = [...new Set(gabungan)];
  // ini juga kenapa setiap buat set harus pake spread operator
  // ini nanti lu jalsin BANGET
  // Soalnya gw bingung kenapa spread Operator ini op banget di pake di duplikat dll
  return gabunganUnik;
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

console.log("--- Tugas 1: some() & every() ---");
uji("semuaAktif(daftarPengguna)", () => semuaAktif(daftarPengguna), false);
uji(
  "semuaAktif(semua aktif)",
  () => semuaAktif([{ aktif: true }, { aktif: true }]),
  true,
);
uji("adaNonaktif(daftarPengguna)", () => adaNonaktif(daftarPengguna), true);
uji(
  "adaNonaktif(semua aktif)",
  () => adaNonaktif([{ aktif: true }, { aktif: true }]),
  false,
);
uji("adaNonaktif([])", () => adaNonaktif([]), false);
uji(
  "semuaDewasa(daftarPengguna, 17)",
  () => semuaDewasa(daftarPengguna, 17),
  false,
);
uji(
  "semuaDewasa([20, 17], 17)",
  () => semuaDewasa([{ umur: 20 }, { umur: 17 }], 17),
  true,
);
uji(
  "semuaDewasa([17, 18], 18)",
  () => semuaDewasa([{ umur: 17 }, { umur: 18 }], 18),
  false,
);

console.log("\n--- Tugas 2: destructuring ---");
uji(
  "ringkasPengguna(daftarPengguna[0])",
  () => ringkasPengguna(daftarPengguna[0]),
  "Rina (admin) - Bandung",
);
uji(
  "ringkasPengguna(daftarPengguna[3])",
  () => ringkasPengguna(daftarPengguna[3]),
  "Andi (pelanggan) - Bekasi",
);
uji(
  "duaNamaPertama(daftarPengguna)",
  () => duaNamaPertama(daftarPengguna),
  "Rina, Budi",
);
uji(
  "duaNamaPertama([{ nama: 'X' }, { nama: 'Y' }])",
  () => duaNamaPertama([{ nama: "X" }, { nama: "Y" }]),
  "X, Y",
);

console.log("\n--- Tugas 3: tambahPengguna (spread array) ---");
const penggunaBaru = {
  id: 6,
  nama: "Tono",
  umur: 22,
  kota: "Semarang",
  aktif: true,
  peran: "pelanggan",
};
const hasilTambah = tambahPengguna(daftarPengguna, penggunaBaru);
uji("tambahPengguna(...).length", () => hasilTambah.length, 6);
uji("tambahPengguna(...)[5].nama", () => (hasilTambah[5] || {}).nama, "Tono");
uji("daftarPengguna asli tidak berubah", () => daftarPengguna.length, 5);
uji(
  "tambahPengguna(...) adalah array baru",
  () => hasilTambah !== daftarPengguna,
  true,
);

console.log("\n--- Tugas 4: perbaruiPengguna (spread object) ---");
const penggunaAsli = daftarPengguna[0];
const hasilPerbarui = perbaruiPengguna(penggunaAsli, {
  kota: "Surabaya",
  aktif: false,
});
uji("perbaruiPengguna(...) [object hasil]", () => hasilPerbarui, {
  id: 1,
  nama: "Rina",
  umur: 17,
  kota: "Surabaya",
  aktif: false,
  peran: "admin",
});
uji(
  "daftarPengguna[0].kota tidak berubah",
  () => daftarPengguna[0].kota,
  "Bandung",
);
uji(
  "perbaruiPengguna(...) adalah object baru",
  () => hasilPerbarui !== penggunaAsli,
  true,
);

console.log("\n--- Tugas 5: jumlahkanSemua (rest) ---");
uji("jumlahkanSemua(1, 2, 3)", () => jumlahkanSemua(1, 2, 3), 6);
uji("jumlahkanSemua(10)", () => jumlahkanSemua(10), 10);
uji("jumlahkanSemua()", () => jumlahkanSemua(), 0);
uji("jumlahkanSemua(2, 4, 6, 8)", () => jumlahkanSemua(2, 4, 6, 8), 20);

console.log("\n--- Tugas 6: unikkanKota (Set) ---");
uji("unikkanKota(daftarPengguna)", () => unikkanKota(daftarPengguna), [
  "Bandung",
  "Jakarta",
  "Bekasi",
]);
uji(
  "unikkanKota(data duplikat)",
  () => unikkanKota([{ kota: "A" }, { kota: "A" }, { kota: "B" }]),
  ["A", "B"],
);
uji("unikkanKota([])", () => unikkanKota([]), []);

console.log("\n--- Tugas 7 (bonus): gabungUnik ---");
uji(
  "gabungUnik([1, 2, 3], [2, 3, 4])",
  () => gabungUnik([1, 2, 3], [2, 3, 4]),
  [1, 2, 3, 4],
  "bonus",
);
uji("gabungUnik([], [5, 5])", () => gabungUnik([], [5, 5]), [5], "bonus");
uji(
  "gabungUnik(['a', 'b'], ['b', 'c', 'a', 'd'])",
  () => gabungUnik(["a", "b"], ["b", "c", "a", "d"]),
  ["a", "b", "c", "d"],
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
