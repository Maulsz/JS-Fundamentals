// ============================================================
// DAY 15 — PRACTICE: Fetch API, olah response, error handling
// Kasus: Ambil produk dari https://dummyjson.com (BUTUH INTERNET)
// Jalankan: node week-05-async-api/practices/day-15-practice.js
// ============================================================

const BASE_URL = 'https://dummyjson.com';

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — keProdukSederhana(produkApi)
// ------------------------------------------------------------
// Ubah object produk mentah dari API menjadi bentuk buatan kita:
//   { id: produkApi.id, nama: produkApi.title, harga: produkApi.price, stok: produkApi.stock }
//
// Contoh:
//   keProdukSederhana({ id: 1, title: 'Mouse', price: 85000, stock: 12, category: 'x' })
//     -> { id: 1, nama: 'Mouse', harga: 85000, stok: 12 }
// ------------------------------------------------------------
function keProdukSederhana(produkApi) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — async function ambilDaftarProduk(batas = 5)
// ------------------------------------------------------------
// Ketentuan:
//   1. fetch ke `${BASE_URL}/products?limit=${batas}`
//   2. Kalau !response.ok -> throw new Error('Gagal mengambil daftar produk')
//   3. const data = await response.json()
//   4. return data.products.map(keProdukSederhana)  // array produk sederhana
//
// Contoh:
//   await ambilDaftarProduk()   -> array 5 produk
//   await ambilDaftarProduk(3)  -> array 3 produk
// ------------------------------------------------------------
async function ambilDaftarProduk(batas = 5) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — async function ambilProduk(id)
// ------------------------------------------------------------
// Ketentuan:
//   1. fetch ke `${BASE_URL}/products/${id}`
//   2. Kalau !response.ok -> throw new Error('Produk tidak ditemukan')
//   3. const data = await response.json()
//   4. return keProdukSederhana(data)
//
// Contoh:
//   await ambilProduk(1)       -> { id: 1, nama: '...', harga: ..., stok: ... }
//   await ambilProduk(999999)  -> melempar Error('Produk tidak ditemukan')
// ------------------------------------------------------------
async function ambilProduk(id) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — async function ambilProdukAman(id)
// ------------------------------------------------------------
// Panggil ambilProduk(id) di dalam try/catch.
//   - Berhasil -> return { sukses: true, data: <produk> }
//   - Gagal    -> return { sukses: false, pesan: error.message }
// Function ini TIDAK boleh melempar error (selalu mengembalikan object hasil).
//
// Contoh:
//   await ambilProdukAman(1)       -> { sukses: true, data: { id: 1, ... } }
//   await ambilProdukAman(999999)  -> { sukses: false, pesan: 'Produk tidak ditemukan' }
// ------------------------------------------------------------
async function ambilProdukAman(id) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 5 (BONUS) — async function cariProduk(kataKunci)
// ------------------------------------------------------------
// Ketentuan:
//   1. fetch ke `${BASE_URL}/products/search?q=${encodeURIComponent(kataKunci)}&limit=5`
//   2. Kalau !response.ok -> throw new Error('Gagal mencari produk')
//   3. const data = await response.json()
//   4. return data.products.map(keProdukSederhana)
//
// Contoh:
//   await cariProduk('phone')  -> array maksimal 5 produk
//   await cariProduk('zzzzq')  -> []
// ------------------------------------------------------------
async function cariProduk(kataKunci) {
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

async function ujiAsync(label, fn, harapan, jenis = 'wajib', batasMs = 8000) {
  let keluaran;
  let timer;
  try {
    const batas = new Promise(function (_, reject) {
      timer = setTimeout(function () {
        reject(new Error('timeout: permintaan tidak selesai dalam ' + batasMs + ' ms'));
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

function bentukProduk(produk) {
  if (!produk || typeof produk !== 'object') return 'bukan object: ' + JSON.stringify(produk);
  return [
    Array.isArray(produk) ? 'array' : 'object',
    typeof produk.id,
    typeof produk.nama,
    produk.nama.length > 0,
    typeof produk.harga,
    typeof produk.stok,
  ].join('|');
}

function bentukDaftar(daftar, jumlahDiharapkan) {
  if (!Array.isArray(daftar)) return 'bukan array: ' + JSON.stringify(daftar);
  if (daftar.length !== jumlahDiharapkan) return 'panjang ' + daftar.length;
  const bentuk = daftar.map(bentukProduk);
  const semuaSama = bentuk.every((b) => b === 'object|number|string|true|number|number');
  return semuaSama ? 'array ' + daftar.length + ' produk valid' : bentuk.join(' ; ');
}

(async function jalankanTes() {
  console.log('--- Tugas 1: keProdukSederhana ---');
  uji(
    "keProdukSederhana({ id: 1, title: 'Mouse', price: 85000, stock: 12, category: 'x' })",
    () => keProdukSederhana({ id: 1, title: 'Mouse', price: 85000, stock: 12, category: 'x' }),
    { id: 1, nama: 'Mouse', harga: 85000, stok: 12 }
  );
  uji(
    "keProdukSederhana({ id: 7, title: 'Keyboard', price: 450000, stock: 0, brand: 'X' })",
    () => keProdukSederhana({ id: 7, title: 'Keyboard', price: 450000, stock: 0, brand: 'X' }),
    { id: 7, nama: 'Keyboard', harga: 450000, stok: 0 }
  );
  uji(
    'keProdukSederhana tidak membawa field lain',
    () => Object.keys(keProdukSederhana({ id: 2, title: 'A', price: 1, stock: 2, category: 'x' })).sort().join(','),
    'harga,id,nama,stok'
  );

  console.log('\n--- Tugas 2: ambilDaftarProduk ---');
  await ujiAsync(
    'ambilDaftarProduk() [5 produk valid]',
    async () => bentukDaftar(await ambilDaftarProduk(), 5),
    'array 5 produk valid'
  );
  await ujiAsync(
    'ambilDaftarProduk(3) [3 produk valid]',
    async () => bentukDaftar(await ambilDaftarProduk(3), 3),
    'array 3 produk valid'
  );
  await ujiAsync(
    'ambilDaftarProduk(1) [1 produk valid, id unik]',
    async () => {
      const a = await ambilDaftarProduk(1);
      const b = await ambilDaftarProduk(2);
      if (!Array.isArray(a) || !Array.isArray(b)) return 'bukan array';
      const idA = a.map((p) => p.id).join(',');
      const idB = b.map((p) => p.id).join(',');
      return a.length === 1 && b.length === 2 && idA !== idB ? 'beda & valid' : `idA=${idA} idB=${idB}`;
    },
    'beda & valid'
  );

  console.log('\n--- Tugas 3: ambilProduk ---');
  await ujiAsync(
    'ambilProduk(1) [bentuk & id]',
    async () => {
      const produk = await ambilProduk(1);
      return [bentukProduk(produk), produk.id].join('#');
    },
    'object|number|string|true|number|number#1'
  );
  await ujiAsync(
    'ambilProduk(1) [nama sama dengan data mentah API]',
    async () => {
      const produk = await ambilProduk(1);
      const mentah = await (await fetch(BASE_URL + '/products/1')).json();
      return produk.nama === mentah.title && produk.harga === mentah.price && produk.stok === mentah.stock;
    },
    true
  );
  await ujiAsync(
    'ambilProduk(999999) melempar error',
    () => pesanError(() => ambilProduk(999999)),
    'Produk tidak ditemukan'
  );

  console.log('\n--- Tugas 4: ambilProdukAman ---');
  await ujiAsync(
    'ambilProdukAman(1) [sukses]',
    async () => {
      const hasil = await ambilProdukAman(1);
      if (!hasil || hasil.sukses !== true || !hasil.data) return JSON.stringify(hasil);
      return [hasil.sukses, hasil.data.id, bentukProduk(hasil.data)].join('#');
    },
    'true#1#object|number|string|true|number|number'
  );
  await ujiAsync(
    'ambilProdukAman(999999) [gagal]',
    () => ambilProdukAman(999999),
    { sukses: false, pesan: 'Produk tidak ditemukan' }
  );

  console.log('\n--- Tugas 5 (bonus): cariProduk ---');
  await ujiAsync(
    "cariProduk('phone') [array valid]",
    async () => bentukDaftar(await cariProduk('phone'), 5),
    'array 5 produk valid',
    'bonus'
  );
  await ujiAsync(
    "cariProduk('zzzzq') [array kosong]",
    async () => {
      const hasil = await cariProduk('zzzzq');
      return Array.isArray(hasil) ? 'array ' + hasil.length : 'bukan array';
    },
    'array 0',
    'bonus'
  );

  console.log('\n--- Ringkasan ---');
  console.log(`Wajib : ${skor.wajib.lulus}/${skor.wajib.total} lulus`);
  console.log(`Bonus : ${skor.bonus.lulus}/${skor.bonus.total} lulus`);

  if (skor.wajib.lulus === skor.wajib.total) {
    console.log('Semua tugas wajib lulus! Kirim kode kamu ke mentor untuk code review + tes pemahaman.');
  } else {
    console.log('Masih ada yang belum lulus. Baca pesan di atas, coba perbaiki sendiri dulu.');
  }
})();
