// ============================================================
// DAY 14 — PRACTICE: async/await, try/catch, JSON, HTTP dasar
// Kasus: Simulasi memuat produk dari "server" (pakai setTimeout)
// Jalankan: node week-05-async-api/practices/day-14-practice.js
// ============================================================

// Data produk — JANGAN DIUBAH (dipakai TES OTOMATIS)
const daftarProduk = [
  { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 12 },
  { id: 2, nama: 'Keyboard Mekanik', harga: 450000, stok: 3 },
  { id: 3, nama: 'Monitor 24 Inch', harga: 1750000, stok: 0 },
  { id: 4, nama: 'Laptop Stand', harga: 120000, stok: 8 },
];

// Helper: Promise yang selesai setelah ms milidetik (sudah disediakan)
function tunggu(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — keJson(nilai)
// ------------------------------------------------------------
// Kembalikan nilai dalam bentuk string JSON.
//
// Contoh:
//   keJson({ nama: 'Mouse', stok: 12 }) -> '{"nama":"Mouse","stok":12}'
//   keJson([1, 2, 3])                   -> '[1,2,3]'
// ------------------------------------------------------------
function keJson(nilai) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — dariJsonAman(teks)
// ------------------------------------------------------------
// Ubah string JSON menjadi data. Karena teks bisa saja rusak,
// bungkus dengan try/catch.
//   - Berhasil -> kembalikan { sukses: true, data: <hasil parse> }
//   - Gagal   -> kembalikan { sukses: false, error: 'JSON tidak valid' }
//
// Contoh:
//   dariJsonAman('{"id":1,"aktif":true}') -> { sukses: true, data: { id: 1, aktif: true } }
//   dariJsonAman('{nama: "Mouse"}')       -> { sukses: false, error: 'JSON tidak valid' }
// ------------------------------------------------------------
function dariJsonAman(teks) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — async function muatProduk(id)
// ------------------------------------------------------------
// Ketentuan:
//   1. Tunggu 20ms: await tunggu(20)
//   2. Cari produk di daftarProduk yang id-nya sama (find)
//   3. Kalau tidak ada -> throw new Error('Produk tidak ditemukan')
//   4. Kalau ada -> return produk tersebut
//
// Contoh:
//   await muatProduk(1)  -> { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 12 }
//   await muatProduk(99) -> melempar Error('Produk tidak ditemukan')
// ------------------------------------------------------------
async function muatProduk(id) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — async function muatDuaProduk(idA, idB)
// ------------------------------------------------------------
// Ambil dua produk secara berurutan dengan await:
//   const a = await muatProduk(idA);
//   const b = await muatProduk(idB);
// Kembalikan [a, b]. Kalau salah satu gagal, error-nya diteruskan (tidak perlu try/catch).
//
// Contoh:
//   await muatDuaProduk(1, 3) -> [produk id 1, produk id 3]
// ------------------------------------------------------------
async function muatDuaProduk(idA, idB) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 5 (WAJIB) — async function muatProdukAman(id)
// ------------------------------------------------------------
// Panggil muatProduk(id) di dalam try/catch.
//   - Berhasil -> return { sukses: true, data: <produk> }
//   - Gagal    -> return { sukses: false, pesan: error.message }
// Function ini TIDAK boleh melempar error (selalu mengembalikan object hasil).
//
// Contoh:
//   await muatProdukAman(2)  -> { sukses: true, data: { id: 2, ... } }
//   await muatProdukAman(99) -> { sukses: false, pesan: 'Produk tidak ditemukan' }
// ------------------------------------------------------------
async function muatProdukAman(id) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 6 (BONUS) — async function muatDuaProdukCepat(idA, idB)
// ------------------------------------------------------------
// Sama seperti Tugas 4, tapi jalankan KEDUA pemanggilan bersamaan
// memakai Promise.all, lalu await hasilnya.
//
// Contoh:
//   await muatDuaProdukCepat(2, 4) -> [produk id 2, produk id 4]
//   await muatDuaProdukCepat(1, 99) -> melempar Error('Produk tidak ditemukan')
// ------------------------------------------------------------
async function muatDuaProdukCepat(idA, idB) {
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
    return 'tidak melempar error';
  } catch (error) {
    return error.message;
  }
}

(async function jalankanTes() {
  console.log('--- Tugas 1: keJson ---');
  uji("keJson({ nama: 'Mouse', stok: 12 })", () => keJson({ nama: 'Mouse', stok: 12 }), '{"nama":"Mouse","stok":12}');
  uji('keJson([1, 2, 3])', () => keJson([1, 2, 3]), '[1,2,3]');
  uji('keJson({ aktif: true, jumlah: null })', () => keJson({ aktif: true, jumlah: null }), '{"aktif":true,"jumlah":null}');

  console.log('\n--- Tugas 2: dariJsonAman ---');
  uji("dariJsonAman('{\"id\":1,\"aktif\":true}')", () => dariJsonAman('{"id":1,"aktif":true}'), { sukses: true, data: { id: 1, aktif: true } });
  uji("dariJsonAman('[1,2,3]')", () => dariJsonAman('[1,2,3]'), { sukses: true, data: [1, 2, 3] });
  uji("dariJsonAman('{nama: \"Mouse\"}')", () => dariJsonAman('{nama: "Mouse"}'), { sukses: false, error: 'JSON tidak valid' });
  uji("dariJsonAman('')", () => dariJsonAman(''), { sukses: false, error: 'JSON tidak valid' });

  console.log('\n--- Tugas 3: muatProduk ---');
  await ujiAsync('muatProduk(1)', () => muatProduk(1), { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 12 });
  await ujiAsync('muatProduk(3)', () => muatProduk(3), { id: 3, nama: 'Monitor 24 Inch', harga: 1750000, stok: 0 });
  uji('muatProduk(1) mengembalikan Promise', () => muatProduk(1) instanceof Promise, true);
  await ujiAsync('muatProduk(99) melempar error', () => pesanError(() => muatProduk(99)), 'Produk tidak ditemukan');

  console.log('\n--- Tugas 4: muatDuaProduk ---');
  await ujiAsync('muatDuaProduk(1, 3) [nama]', async () => {
    const hasil = await muatDuaProduk(1, 3);
    return hasil.map((p) => p.nama).join(' | ');
  }, 'Mouse Wireless | Monitor 24 Inch');
  await ujiAsync('muatDuaProduk(1, 99) melempar error', () => pesanError(() => muatDuaProduk(1, 99)), 'Produk tidak ditemukan');

  console.log('\n--- Tugas 5: muatProdukAman ---');
  await ujiAsync('muatProdukAman(2)', () => muatProdukAman(2), {
    sukses: true,
    data: { id: 2, nama: 'Keyboard Mekanik', harga: 450000, stok: 3 },
  });
  await ujiAsync('muatProdukAman(99)', () => muatProdukAman(99), { sukses: false, pesan: 'Produk tidak ditemukan' });

  console.log('\n--- Tugas 6 (bonus): muatDuaProdukCepat ---');
  await ujiAsync('muatDuaProdukCepat(2, 4) [id]', async () => {
    const hasil = await muatDuaProdukCepat(2, 4);
    return hasil.map((p) => p.id).join(',');
  }, '2,4', 'bonus');
  await ujiAsync('muatDuaProdukCepat(1, 99) melempar error', () => pesanError(() => muatDuaProdukCepat(1, 99)), 'Produk tidak ditemukan', 'bonus');

  console.log('\n--- Ringkasan ---');
  console.log(`Wajib : ${skor.wajib.lulus}/${skor.wajib.total} lulus`);
  console.log(`Bonus : ${skor.bonus.lulus}/${skor.bonus.total} lulus`);

  if (skor.wajib.lulus === skor.wajib.total) {
    console.log('Semua tugas wajib lulus! Kirim kode kamu ke mentor untuk code review + tes pemahaman.');
  } else {
    console.log('Masih ada yang belum lulus. Baca pesan di atas, coba perbaiki sendiri dulu.');
  }
})();
