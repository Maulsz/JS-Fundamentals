// ============================================================
// DAY 13 — PRACTICE: Sync/Async, Callback, Promise, then/catch
// Kasus: Simulasi proses toko (tanpa internet, pakai setTimeout)
// Jalankan: node week-05-async-api/practices/day-13-practice.js
// ============================================================

// Data stok toko — JANGAN DIUBAH (dipakai TES OTOMATIS)
const dataStok = { Mouse: 12, Keyboard: 3, Monitor: 0 };

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — prosesPesanan(nama, callback)
// ------------------------------------------------------------
// Setelah 20ms (setTimeout), panggil callback dengan pesan:
//   'Pesanan <nama> siap'
//
// Contoh:
//   prosesPesanan('Kopi', (pesan) => console.log(pesan)); // 'Pesanan Kopi siap'
// ------------------------------------------------------------
function prosesPesanan(nama, callback) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — cekStok(nama)
// ------------------------------------------------------------
// Kembalikan Promise yang selesai setelah 20ms:
//   - nama ada di dataStok DAN stoknya > 0  -> resolve({ nama: nama, stok: dataStok[nama] })
//   - nama ada tapi stoknya 0               -> reject(new Error('Stok habis'))
//   - nama tidak ada di dataStok            -> reject(new Error('Barang tidak ditemukan'))
//
// Contoh:
//   cekStok('Mouse').then((hasil) => console.log(hasil)); // { nama: 'Mouse', stok: 12 }
//   cekStok('Monitor').catch((err) => console.log(err.message)); // 'Stok habis'
// ------------------------------------------------------------
function cekStok(nama) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — hitungTotalBayar(harga, jumlah)
// ------------------------------------------------------------
// Kembalikan Promise yang selesai setelah 20ms:
//   - harga bukan number, atau NaN, atau harga <= 0 -> reject(new Error('Harga tidak valid'))
//   - jumlah bukan bilangan bulat, atau jumlah <= 0  -> reject(new Error('Jumlah tidak valid'))
//   - valid                                          -> resolve(harga * jumlah)
//
// Contoh:
//   hitungTotalBayar(12000, 3).then((total) => console.log(total)); // 36000
//   hitungTotalBayar(12000, 0).catch((err) => console.log(err.message)); // 'Jumlah tidak valid'
// ------------------------------------------------------------
function hitungTotalBayar(harga, jumlah) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — Prediksi Urutan Output
// ------------------------------------------------------------
// Baca potongan kode berikut, lalu isi prediksiUrutan dengan urutan huruf
// yang tercetak (array string), SEBELUM menjalankan file ini.
//
// console.log('A');
//
// setTimeout(function () {
//   console.log('B');
// }, 0);
//
// Promise.resolve().then(function () {
//   console.log('C');
// });
//
// console.log('D');
// ------------------------------------------------------------
const prediksiUrutan = []; // TODO: isi 4 string huruf sesuai urutan output

// ------------------------------------------------------------
// TUGAS 5 (BONUS) — ambilBarang(nama)
// ------------------------------------------------------------
// Pakai cekStok(nama) dengan .then() dan .catch() (TANPA async/await).
// Kembalikan Promise yang selalu resolve ke string:
//   - sukses -> '<nama> tersedia: <stok>'
//   - gagal  -> 'Gagal: <error.message>'
//
// Contoh:
//   ambilBarang('Mouse').then(console.log);   // 'Mouse tersedia: 12'
//   ambilBarang('Monitor').then(console.log); // 'Gagal: Stok habis'
// ------------------------------------------------------------
function ambilBarang(nama) {
  // TODO (bonus): tulis kode kamu di sini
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

function catat(label, keluaran, harapan, jenis) {
  const lulus = sama(keluaran, harapan);
  skor[jenis].total++;
  if (lulus) skor[jenis].lulus++;

  const tanda = lulus ? 'LULUS' : 'BELUM';
  console.log(
    `${tanda} | ${label} | hasil: ${JSON.stringify(keluaran)} | harapan: ${JSON.stringify(harapan)}`
  );
}

function uji(label, fn, harapan, jenis = 'wajib') {
  let keluaran;
  try {
    keluaran = fn();
  } catch (error) {
    keluaran = 'ERROR: ' + error.message;
  }
  catat(label, keluaran, harapan, jenis);
}

async function ujiAsync(label, fn, harapan, jenis = 'wajib', batasMs = 2000) {
  let keluaran;
  let timer;
  try {
    const batas = new Promise(function (_, reject) {
      timer = setTimeout(function () {
        reject(new Error('timeout: Promise tidak selesai dalam ' + batasMs + ' ms'));
      }, batasMs);
    });
    keluaran = await Promise.race([Promise.resolve().then(fn), batas]);
  } catch (error) {
    keluaran = 'ERROR: ' + error.message;
  } finally {
    clearTimeout(timer);
  }
  catat(label, keluaran, harapan, jenis);
}

async function pesanError(fn) {
  try {
    await fn();
    return 'tidak reject';
  } catch (error) {
    return error.message;
  }
}

(async function jalankanTes() {
  console.log('--- Tugas 1: prosesPesanan (callback) ---');
  await ujiAsync(
    "prosesPesanan('Kopi', callback)",
    () =>
      new Promise(function (resolve) {
        prosesPesanan('Kopi', function (pesan) {
          resolve(pesan);
        });
      }),
    'Pesanan Kopi siap'
  );
  await ujiAsync(
    "prosesPesanan('Roti', callback)",
    () =>
      new Promise(function (resolve) {
        prosesPesanan('Roti', function (pesan) {
          resolve(pesan);
        });
      }),
    'Pesanan Roti siap'
  );

  console.log('\n--- Tugas 2: cekStok (Promise) ---');
  await ujiAsync("cekStok('Mouse') resolve", () => cekStok('Mouse'), { nama: 'Mouse', stok: 12 });
  await ujiAsync("cekStok('Mouse').then((h) => h.stok)", () => cekStok('Mouse').then((h) => h.stok), 12);
  await ujiAsync("cekStok('Monitor') reject", () => pesanError(() => cekStok('Monitor')), 'Stok habis');
  await ujiAsync("cekStok('Printer') reject", () => pesanError(() => cekStok('Printer')), 'Barang tidak ditemukan');

  console.log('\n--- Tugas 3: hitungTotalBayar (Promise) ---');
  await ujiAsync('hitungTotalBayar(12000, 3)', () => hitungTotalBayar(12000, 3), 36000);
  await ujiAsync('hitungTotalBayar(12000, 3).then((t) => t * 2)', () => hitungTotalBayar(12000, 3).then((t) => t * 2), 72000);
  await ujiAsync('hitungTotalBayar(0, 3) reject', () => pesanError(() => hitungTotalBayar(0, 3)), 'Harga tidak valid');
  await ujiAsync('hitungTotalBayar(12000, 0) reject', () => pesanError(() => hitungTotalBayar(12000, 0)), 'Jumlah tidak valid');
  await ujiAsync('hitungTotalBayar(12000, 2.5) reject', () => pesanError(() => hitungTotalBayar(12000, 2.5)), 'Jumlah tidak valid');

  console.log('\n--- Tugas 4: prediksiUrutan ---');
  uji('prediksiUrutan', () => prediksiUrutan, ['A', 'D', 'C', 'B']);

  console.log('\n--- Tugas 5 (bonus): ambilBarang ---');
  await ujiAsync("ambilBarang('Mouse')", () => ambilBarang('Mouse'), 'Mouse tersedia: 12', 'bonus');
  await ujiAsync("ambilBarang('Monitor')", () => ambilBarang('Monitor'), 'Gagal: Stok habis', 'bonus');
  await ujiAsync("ambilBarang('Printer')", () => ambilBarang('Printer'), 'Gagal: Barang tidak ditemukan', 'bonus');

  console.log('\n--- Ringkasan ---');
  console.log(`Wajib : ${skor.wajib.lulus}/${skor.wajib.total} lulus`);
  console.log(`Bonus : ${skor.bonus.lulus}/${skor.bonus.total} lulus`);

  if (skor.wajib.lulus === skor.wajib.total) {
    console.log('Semua tugas wajib lulus! Kirim kode kamu ke mentor untuk code review + tes pemahaman.');
  } else {
    console.log('Masih ada yang belum lulus. Baca pesan di atas, coba perbaiki sendiri dulu.');
  }
})();
