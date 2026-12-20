// ============================================================
// DAY 9 — PRACTICE: Daftar Belanja Interaktif (latihan gabungan)
// Buka index.html di browser (bukan lewat node) untuk menjalankan.
// Baca panduan lengkap: week-03-modern-js-dom/lessons/day-09-latihan.md
// ============================================================

// State — JANGAN DIUBAH STRUKTURNYA (dipakai TES OTOMATIS)
let daftarBelanja = [
  { id: 1, nama: 'Beras 5kg', jumlah: 1, sudahDibeli: false },
  { id: 2, nama: 'Telur 1kg', jumlah: 2, sudahDibeli: true },
  { id: 3, nama: 'Minyak Goreng', jumlah: 1, sudahDibeli: false },
];
let idBerikutnya = 4;
let filterAktif = 'semua'; // 'semua' | 'belum' | 'sudah'

// Referensi elemen (sudah disiapkan, boleh dipakai)
const formItem = document.querySelector('#form-item');
const inputNama = document.querySelector('#input-nama');
const inputJumlah = document.querySelector('#input-jumlah');
const pesan = document.querySelector('#pesan');
const filterEl = document.querySelector('#filter');
const daftarBelanjaEl = document.querySelector('#daftar-belanja');
const ringkasanEl = document.querySelector('#ringkasan');

// ------------------------------------------------------------
// TAHAP 1 (WAJIB) — renderDaftar() & renderRingkasan()
// ------------------------------------------------------------
// renderDaftar():
//   - Tentukan item yang tampil sesuai filterAktif:
//       'semua' -> semua item
//       'belum' -> item dengan sudahDibeli === false
//       'sudah' -> item dengan sudahDibeli === true
//   - Isi #daftar-belanja dengan innerHTML. Tiap item:
//       <li class="item [selesai]" data-id="<id>">
//         <label>
//           <input type="checkbox" class="cek-item" data-id="<id>" [checked] />
//           <span class="nama-item"><nama></span>
//           <span class="jumlah-item">x<jumlah></span>
//         </label>
//         <button type="button" class="tombol-hapus" data-id="<id>">Hapus</button>
//       </li>
//     Keterangan: "selesai" dan "checked" HANYA ada kalau sudahDibeli === true.
//   - Di akhir renderDaftar(), panggil renderRingkasan()
//
// renderRingkasan():
//   - Isi #ringkasan dengan textContent:
//       Total item: <jumlah data> | Sudah dibeli: <jumlah true> | Belum dibeli: <jumlah false>
//     Contoh awal: Total item: 3 | Sudah dibeli: 1 | Belum dibeli: 2
// ------------------------------------------------------------
function renderDaftar() {
  // TODO: tulis kode kamu di sini
}

function renderRingkasan() {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TAHAP 2 (WAJIB) — tanganiSubmit(event)
// ------------------------------------------------------------
// Ketentuan:
//   1. event.preventDefault()
//   2. nama = inputNama.value.trim(), jumlah = Number(inputJumlah.value)
//   3. Validasi berurutan (tampilkan pesan pertama yang gagal di #pesan,
//      jangan tambah data, lalu return):
//        - nama kosong                              -> 'Nama barang wajib diisi'
//        - jumlah bukan bilangan bulat atau < 1     -> 'Jumlah harus bilangan bulat minimal 1'
//   4. Valid: push { id: idBerikutnya, nama, jumlah, sudahDibeli: false },
//      idBerikutnya++, renderDaftar(), formItem.reset(), kosongkan #pesan
//
// Setelah selesai, DAFTARKAN listener-nya di bagian bawah file.
// ------------------------------------------------------------
function tanganiSubmit(event) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TAHAP 3 (WAJIB) — tanganiKlikDaftar(event) & tanganiChangeDaftar(event)
// ------------------------------------------------------------
// tanganiKlikDaftar(event):
//   - Kalau event.target punya class 'tombol-hapus':
//       id = Number(event.target.dataset.id)
//       buang item dengan id itu dari daftarBelanja
//       renderDaftar()
//
// tanganiChangeDaftar(event):
//   - Kalau event.target punya class 'cek-item':
//       id = Number(event.target.dataset.id)
//       cari item di daftarBelanja dengan id itu (find)
//       set item.sudahDibeli = event.target.checked
//       renderDaftar()
//
// Setelah selesai, DAFTARKAN listener click & change di #daftar-belanja.
// ------------------------------------------------------------
function tanganiKlikDaftar(event) {
  // TODO: tulis kode kamu di sini
}

function tanganiChangeDaftar(event) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TAHAP 4 (WAJIB) — tanganiKlikFilter(event)
// ------------------------------------------------------------
// Ketentuan:
//   - Kalau event.target adalah tombol dengan atribut data-filter:
//       filterAktif = event.target.dataset.filter
//       untuk setiap tombol di '#filter button', atur class 'aktif':
//         tombol.classList.toggle('aktif', tombol.dataset.filter === filterAktif)
//       renderDaftar()
//
// Setelah selesai, DAFTARKAN listener click di #filter.
// ------------------------------------------------------------
function tanganiKlikFilter(event) {
  // TODO: tulis kode kamu di sini
}

// ------------------------------------------------------------
// TAHAP 5 (BONUS) — bersihkanSelesai()
// ------------------------------------------------------------
// Buang semua item dengan sudahDibeli === true dari daftarBelanja,
// panggil renderDaftar(), lalu kembalikan JUMLAH item yang dihapus.
// ------------------------------------------------------------
function bersihkanSelesai() {
  // TODO (bonus): tulis kode kamu di sini
}

// ------------------------------------------------------------
// DAFTARKAN LISTENER DI SINI (sekali saja, di luar function render)
// ------------------------------------------------------------
// TODO: daftarkan listener:
//   formItem        -> 'submit' : tanganiSubmit
//   daftarBelanjaEl -> 'click'  : tanganiKlikDaftar
//   daftarBelanjaEl -> 'change' : tanganiChangeDaftar
//   filterEl        -> 'click'  : tanganiKlikFilter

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

function namaTampil() {
  return [...document.querySelectorAll('#daftar-belanja .nama-item')]
    .map((el) => el.textContent)
    .join(', ');
}

function isiForm(nama, jumlah) {
  inputNama.value = nama;
  inputJumlah.value = jumlah;
}

function kirimForm() {
  const event = new Event('submit', { cancelable: true, bubbles: true });
  formItem.dispatchEvent(event);
  return event.defaultPrevented;
}

barisHasil.push('--- Tahap 1: renderDaftar & renderRingkasan ---');
uji('renderDaftar() [jumlah item awal]', () => {
  renderDaftar();
  return document.querySelectorAll('#daftar-belanja .item').length;
}, 3);
uji('renderDaftar() [urutan nama]', namaTampil, 'Beras 5kg, Telur 1kg, Minyak Goreng');
uji('renderDaftar() [jumlah tampil]', () =>
  [...document.querySelectorAll('#daftar-belanja .jumlah-item')].map((el) => el.textContent).join(', '),
  'x1, x2, x1'
);
uji('renderDaftar() [status checkbox]', () =>
  [...document.querySelectorAll('#daftar-belanja .cek-item')].map((el) => el.checked).join('|'),
  'false|true|false'
);
uji('renderDaftar() [class selesai]', () => {
  const selesai = document.querySelector('#daftar-belanja .item[data-id="2"]');
  const belum = document.querySelector('#daftar-belanja .item[data-id="1"]');
  return [selesai ? selesai.classList.contains('selesai') : 'item 2 hilang', belum ? belum.classList.contains('selesai') : 'item 1 hilang'].join('|');
}, 'true|false');
uji('renderDaftar() [tombol hapus & data-id]', () => {
  const tombol = [...document.querySelectorAll('#daftar-belanja .tombol-hapus')];
  return tombol.length + '|' + tombol.map((t) => t.dataset.id).join(',');
}, '3|1,2,3');
uji('renderRingkasan() [awal, dipanggil dari renderDaftar]', () => ringkasanEl.textContent, 'Total item: 3 | Sudah dibeli: 1 | Belum dibeli: 2');

barisHasil.push('--- Tahap 2: tanganiSubmit ---');
uji('submit kosong: preventDefault dipanggil', () => {
  isiForm('', '1');
  return kirimForm();
}, true);
uji('submit kosong: pesan error', () => pesan.textContent, 'Nama barang wajib diisi');
uji('submit jumlah 0: pesan error', () => {
  isiForm('Gula 1kg', '0');
  kirimForm();
  return pesan.textContent;
}, 'Jumlah harus bilangan bulat minimal 1');
uji('submit jumlah 1.5: pesan error', () => {
  isiForm('Gula 1kg', '1.5');
  kirimForm();
  return pesan.textContent;
}, 'Jumlah harus bilangan bulat minimal 1');
uji('submit jumlah kosong: pesan error', () => {
  isiForm('Gula 1kg', '');
  kirimForm();
  return pesan.textContent;
}, 'Jumlah harus bilangan bulat minimal 1');
uji('submit tidak valid: data tetap 3', () => daftarBelanja.length, 3);
uji('submit valid: preventDefault dipanggil', () => {
  isiForm('  Gula 1kg  ', '2');
  return kirimForm();
}, true);
uji('submit valid: data bertambah jadi 4', () => daftarBelanja.length, 4);
uji('submit valid: item tersimpan benar', () => {
  const item = daftarBelanja[daftarBelanja.length - 1];
  return [item.nama, item.jumlah, typeof item.jumlah, item.sudahDibeli].join('|');
}, 'Gula 1kg|2|number|false');
uji('submit valid: DOM menampilkan 4 item', () => {
  const tampil = document.querySelectorAll('#daftar-belanja .item').length;
  return tampil + ' | ' + namaTampil();
}, '4 | Beras 5kg, Telur 1kg, Minyak Goreng, Gula 1kg');
uji('submit valid: form di-reset', () => [inputNama.value, inputJumlah.value].join('|'), '|1');
uji('submit valid: pesan dibersihkan', () => pesan.textContent, '');

barisHasil.push('--- Tahap 3: checkbox & hapus (event delegation) ---');
uji('centang Beras 5kg: data berubah', () => {
  const cek = document.querySelector('#daftar-belanja .cek-item[data-id="1"]');
  if (!cek) return 'checkbox tidak ditemukan';
  cek.click();
  const item = daftarBelanja.find((b) => b.id === 1);
  return item ? item.sudahDibeli : 'item hilang';
}, true);
uji('centang Beras 5kg: dapat class selesai', () => {
  const item = document.querySelector('#daftar-belanja .item[data-id="1"]');
  return item ? item.classList.contains('selesai') : 'item hilang';
}, true);
uji('centang Beras 5kg: checkbox tercentang', () => {
  const cek = document.querySelector('#daftar-belanja .cek-item[data-id="1"]');
  return cek ? cek.checked : 'checkbox hilang';
}, true);
uji('centang Beras 5kg: ringkasan ikut berubah', () => ringkasanEl.textContent, 'Total item: 4 | Sudah dibeli: 2 | Belum dibeli: 2');
uji('hilangkan centang Telur 1kg: data & ringkasan', () => {
  const cek = document.querySelector('#daftar-belanja .cek-item[data-id="2"]');
  if (!cek) return 'checkbox tidak ditemukan';
  cek.click();
  const item = daftarBelanja.find((b) => b.id === 2);
  return (item ? item.sudahDibeli : 'item hilang') + ' | ' + ringkasanEl.textContent;
}, 'false | Total item: 4 | Sudah dibeli: 1 | Belum dibeli: 3');
uji('klik hapus Minyak Goreng: data tersisa 3', () => {
  const tombol = document.querySelector('#daftar-belanja .tombol-hapus[data-id="3"]');
  if (!tombol) return 'tombol tidak ditemukan';
  tombol.click();
  return daftarBelanja.length;
}, 3);
uji('klik hapus Minyak Goreng: DOM & nama tersisa', () => {
  return document.querySelectorAll('#daftar-belanja .item').length + ' | ' + namaTampil();
}, '3 | Beras 5kg, Telur 1kg, Gula 1kg');

barisHasil.push('--- Tahap 4: filter ---');
uji('klik filter belum: hanya yang belum dibeli', () => {
  document.querySelector('#filter button[data-filter="belum"]').click();
  return document.querySelectorAll('#daftar-belanja .item').length + ' | ' + namaTampil();
}, '2 | Telur 1kg, Gula 1kg');
uji('klik filter belum: class aktif berpindah', () => {
  const belum = document.querySelector('#filter button[data-filter="belum"]');
  const semua = document.querySelector('#filter button[data-filter="semua"]');
  return [belum.classList.contains('aktif'), semua.classList.contains('aktif')].join('|');
}, 'true|false');
uji('klik filter sudah: hanya yang sudah dibeli', () => {
  document.querySelector('#filter button[data-filter="sudah"]').click();
  return document.querySelectorAll('#daftar-belanja .item').length + ' | ' + namaTampil();
}, '1 | Beras 5kg');
uji('klik filter semua: tampil lagi semua', () => {
  document.querySelector('#filter button[data-filter="semua"]').click();
  const semua = document.querySelector('#filter button[data-filter="semua"]');
  return document.querySelectorAll('#daftar-belanja .item').length + ' | ' + semua.classList.contains('aktif');
}, '3 | true');
uji('filter tidak mengubah data', () => daftarBelanja.length, 3);

barisHasil.push('--- Tahap 5: renderRingkasan mandiri ---');
uji('renderRingkasan() langsung', () => {
  renderRingkasan();
  return ringkasanEl.textContent;
}, 'Total item: 3 | Sudah dibeli: 1 | Belum dibeli: 2');

barisHasil.push('--- Bonus: bersihkanSelesai ---');
uji('bersihkanSelesai() [return jumlah dihapus]', () => bersihkanSelesai(), 1, 'bonus');
uji('bersihkanSelesai() [data tersisa 2]', () => daftarBelanja.length + ' | ' + namaTampil(), '2 | Telur 1kg, Gula 1kg', 'bonus');
uji('bersihkanSelesai() [ringkasan]', () => ringkasanEl.textContent, 'Total item: 2 | Sudah dibeli: 0 | Belum dibeli: 2', 'bonus');
uji('bersihkanSelesai() [dipanggil lagi]', () => bersihkanSelesai(), 0, 'bonus');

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
