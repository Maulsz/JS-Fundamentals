// ============================================================
// DAY 8 — PRACTICE: Event Listener, Form Handling, Manipulasi Elemen
// Buka index.html di browser (bukan lewat node) untuk menjalankan.
// ============================================================

// Data produk — JANGAN DIUBAH STRUKTURNYA (dipakai TES OTOMATIS)
let daftarProduk = [
  { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 12 },
  { id: 2, nama: 'Keyboard Mekanik', harga: 450000, stok: 0 },
  { id: 3, nama: 'Laptop Stand', harga: 120000, stok: 8 },
];
let idBerikutnya = 4;

// Referensi elemen (sudah disiapkan, boleh dipakai)
const formProduk = document.querySelector('#form-produk');
const inputNama = document.querySelector('#input-nama');
const inputHarga = document.querySelector('#input-harga');
const inputStok = document.querySelector('#input-stok');
const pesan = document.querySelector('#pesan');
const daftarProdukEl = document.querySelector('#daftar-produk');

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — renderDaftar()
// ------------------------------------------------------------
// Render semua isi daftarProduk ke #daftar-produk.
//
// Setiap produk menjadi satu <li> dengan:
//   - class "item-produk" dan atribut data-id = produk.id
//   - elemen nama produk (mis. <span class="nama">...</span>)
//   - teks harga dengan awalan Rp, mis. <span class="harga">Rp85000</span>
//   - teks stok, mis. <span class="stok">Stok: 12</span>
//   - <button type="button" class="tombol-hapus" data-id="<id>">Hapus</button>
//
// Boleh memakai innerHTML = daftarProduk.map(...).join('') atau createElement.
// ------------------------------------------------------------
function renderDaftar() {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — tanganiSubmit(event)
// ------------------------------------------------------------
// Dipanggil saat form dikirim. Ketentuan:
//   1. Panggil event.preventDefault()
//   2. Baca:
//        nama  = inputNama.value.trim()
//        harga = Number(inputHarga.value)
//        stok  = Number(inputStok.value)
//   3. Validasi berurutan (tampilkan pesan pertama yang gagal di #pesan,
//      JANGAN tambah data, lalu return):
//        - nama kosong                               -> 'Nama produk wajib diisi'
//        - harga bukan angka atau harga <= 0        -> 'Harga harus angka lebih dari 0'
//        - stok bukan bilangan bulat atau stok < 0  -> 'Stok harus bilangan bulat minimal 0'
//   4. Kalau valid:
//        - push { id: idBerikutnya, nama, harga, stok } ke daftarProduk
//        - idBerikutnya bertambah 1
//        - panggil renderDaftar()
//        - formProduk.reset()
//        - kosongkan pesan (#pesan.textContent = '')
//
// Setelah function ini selesai, DAFTARKAN listener-nya:
//   formProduk.addEventListener('submit', tanganiSubmit);
// ------------------------------------------------------------
function tanganiSubmit(event) {
  // TODO: tulis kode kamu di sini
}

// formProduk.addEventListener('submit', tanganiSubmit); // TODO: aktifkan setelah tanganiSubmit selesai

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — tanganiKlikDaftar(event)
// ------------------------------------------------------------
// Event delegation untuk tombol hapus:
//   - Kalau event.target adalah tombol dengan class 'tombol-hapus':
//       ambil id dari event.target.dataset.id (ubah ke Number)
//       hapus produk dengan id itu dari daftarProduk
//       panggil renderDaftar()
//
// Setelah function ini selesai, DAFTARKAN listener-nya:
//   daftarProdukEl.addEventListener('click', tanganiKlikDaftar);
// ------------------------------------------------------------
function tanganiKlikDaftar(event) {
  // TODO: tulis kode kamu di sini
}

// daftarProdukEl.addEventListener('click', tanganiKlikDaftar); // TODO: aktifkan setelah tanganiKlikDaftar selesai

// ------------------------------------------------------------
// TUGAS 4 (BONUS) — cariProduk(kataKunci)
// ------------------------------------------------------------
// Tampilkan ke #daftar-produk HANYA produk yang namanya mengandung
// 'kataKunci' (tidak peduli huruf besar/kecil).
// daftarProduk TIDAK BOLEH diubah (cukup filter saat render).
//
// Contoh (jika daftarProduk berisi Laptop Stand dan Webcam HD):
//   cariProduk('web')  -> hanya Webcam HD yang tampil
//   cariProduk('')     -> semua produk tampil
//   cariProduk('xyz')  -> tidak ada yang tampil
// ------------------------------------------------------------
function cariProduk(kataKunci) {
  // TODO (bonus): tulis kode kamu di sini
}

// ============================================================
// TES OTOMATIS — JANGAN DIUBAH
// ============================================================
const skor = {
  wajib: { lulus: 0, total: 0 },
  bonus: { lulus: 0, total: 0 },
};
const barisHasil = [];

function sama(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function uji(label, fn, harapan, jenis = 'wajib') {
  let keluaran;
  try {
    keluaran = fn();
  } catch (error) {
    keluaran = 'ERROR: ' + error.message;
  }
  const lulus = sama(keluaran, harapan);
  skor[jenis].total++;
  if (lulus) skor[jenis].lulus++;

  const tanda = lulus ? 'LULUS' : 'BELUM';
  barisHasil.push(
    `${tanda} | ${label} | hasil: ${JSON.stringify(keluaran)} | harapan: ${JSON.stringify(harapan)}`
  );
}

function isiForm(nama, harga, stok) {
  inputNama.value = nama;
  inputHarga.value = harga;
  inputStok.value = stok;
}

function kirimForm() {
  const event = new Event('submit', { cancelable: true, bubbles: true });
  formProduk.dispatchEvent(event);
  return event.defaultPrevented;
}

function namaDiDaftar() {
  return [...document.querySelectorAll('#daftar-produk .item-produk .nama')]
    .map((el) => el.textContent)
    .join(', ');
}

barisHasil.push('--- Tugas 1: renderDaftar ---');
uji('renderDaftar() [jumlah item]', () => {
  renderDaftar();
  return document.querySelectorAll('#daftar-produk .item-produk').length;
}, 3);
uji('renderDaftar() [urutan nama]', namaDiDaftar, 'Mouse Wireless, Keyboard Mekanik, Laptop Stand');
uji('renderDaftar() [jumlah tombol hapus]', () =>
  document.querySelectorAll('#daftar-produk .tombol-hapus').length,
  3
);
uji('renderDaftar() [tombol hapus pertama data-id]', () => {
  const tombol = document.querySelector('#daftar-produk .tombol-hapus');
  return tombol ? tombol.dataset.id : 'tombol tidak ditemukan';
}, '1');
uji('renderDaftar() [harga & stok item pertama]', () => {
  const item = document.querySelector('#daftar-produk .item-produk');
  return item ? item.textContent.replace(/\s+/g, ' ').trim() : 'item tidak ditemukan';
}, 'Mouse Wireless Rp85000 Stok: 12 Hapus');

barisHasil.push('--- Tugas 2: tanganiSubmit ---');
uji('submit kosong: preventDefault dipanggil', () => {
  isiForm('', '10000', '5');
  return kirimForm();
}, true);
uji('submit kosong: pesan error', () => document.querySelector('#pesan').textContent, 'Nama produk wajib diisi');
uji('submit kosong: data tidak bertambah', () => daftarProduk.length, 3);
uji("submit harga 'abc': pesan error", () => {
  isiForm('Webcam HD', 'abc', '5');
  kirimForm();
  return document.querySelector('#pesan').textContent;
}, 'Harga harus angka lebih dari 0');
uji("submit harga '0': pesan error", () => {
  isiForm('Webcam HD', '0', '5');
  kirimForm();
  return document.querySelector('#pesan').textContent;
}, 'Harga harus angka lebih dari 0');
uji("submit stok '2.5': pesan error", () => {
  isiForm('Webcam HD', '275000', '2.5');
  kirimForm();
  return document.querySelector('#pesan').textContent;
}, 'Stok harus bilangan bulat minimal 0');
uji("submit stok '-1': pesan error", () => {
  isiForm('Webcam HD', '275000', '-1');
  kirimForm();
  return document.querySelector('#pesan').textContent;
}, 'Stok harus bilangan bulat minimal 0');
uji('submit tidak valid: data tetap 3', () => daftarProduk.length, 3);
uji('submit valid: preventDefault dipanggil', () => {
  isiForm('  Webcam HD  ', '275000', '3');
  return kirimForm();
}, true);
uji('submit valid: data bertambah jadi 4', () => daftarProduk.length, 4);
uji('submit valid: item tersimpan benar', () => {
  const item = daftarProduk[daftarProduk.length - 1];
  return [item.nama, item.harga, item.stok, typeof item.harga, typeof item.stok].join('|');
}, 'Webcam HD|275000|3|number|number');
uji('submit valid: DOM dirender ulang', () =>
  document.querySelectorAll('#daftar-produk .item-produk').length +
  '/' +
  document.querySelectorAll('#daftar-produk .tombol-hapus').length,
  '4/4'
);
uji('submit valid: nama tampil di kartu terakhir', () => {
  const semua = [...document.querySelectorAll('#daftar-produk .item-produk .nama')];
  const terakhir = semua[semua.length - 1];
  return terakhir ? terakhir.textContent : 'tidak ada';
}, 'Webcam HD');
uji('submit valid: pesan dibersihkan', () => document.querySelector('#pesan').textContent, '');
uji('submit valid: form di-reset', () => [inputNama.value, inputHarga.value, inputStok.value].join('|'), '||');

barisHasil.push('--- Tugas 3: tanganiKlikDaftar (event delegation) ---');
uji('klik hapus pertama: data tersisa 3', () => {
  const tombol = document.querySelector('#daftar-produk .tombol-hapus');
  if (!tombol) return 'tombol tidak ditemukan';
  tombol.click();
  return daftarProduk.length;
}, 3);
uji('klik hapus pertama: nama tersisa benar', () => daftarProduk.map((p) => p.nama).join(', '), 'Keyboard Mekanik, Laptop Stand, Webcam HD');
uji('klik hapus pertama: DOM tersisa 3', () => document.querySelectorAll('#daftar-produk .item-produk').length, 3);
uji('klik hapus data-id 2: nama tersisa benar', () => {
  const tombol = document.querySelector('#daftar-produk .tombol-hapus[data-id="2"]');
  if (!tombol) return 'tombol data-id=2 tidak ditemukan';
  tombol.click();
  return daftarProduk.map((p) => p.nama).join(', ');
}, 'Laptop Stand, Webcam HD');
uji('klik hapus data-id 2: DOM tersisa 2', () => document.querySelectorAll('#daftar-produk .item-produk').length, 2);

barisHasil.push('--- Tugas 4 (bonus): cariProduk ---');
uji("cariProduk('web') [jumlah tampil]", () => {
  cariProduk('web');
  return document.querySelectorAll('#daftar-produk .item-produk').length;
}, 1, 'bonus');
uji("cariProduk('web') [nama tampil]", namaDiDaftar, 'Webcam HD', 'bonus');
uji("cariProduk('') [semua tampil & data tetap]", () => {
  cariProduk('');
  return document.querySelectorAll('#daftar-produk .item-produk').length + '|' + daftarProduk.length;
}, '2|2', 'bonus');
uji("cariProduk('xyz') [tidak ada tampil]", () => {
  cariProduk('xyz');
  return document.querySelectorAll('#daftar-produk .item-produk').length;
}, 0, 'bonus');

barisHasil.push('');
barisHasil.push(`Wajib : ${skor.wajib.lulus}/${skor.wajib.total} lulus`);
barisHasil.push(`Bonus : ${skor.bonus.lulus}/${skor.bonus.total} lulus`);
barisHasil.push(
  skor.wajib.lulus === skor.wajib.total
    ? 'Semua tugas wajib lulus! Minta mentor code review + tes pemahaman.'
    : 'Masih ada yang belum lulus. Baca pesan di atas, coba perbaiki sendiri dulu.'
);

const kotakHasil = document.querySelector('#hasil-tes');
if (kotakHasil) {
  kotakHasil.textContent = barisHasil.join('\n');
}
barisHasil.forEach((baris) => console.log(baris));
