// ============================================================
// INVENTORY MANAGER — script.js (kerangka awal)
// Ikuti milestone di README.md. Tulis sendiri, bertahap.
// ============================================================

// Data awal — JANGAN ubah nama variabel & bentuk object { id, nama, harga, stok }
let daftarBarang = [
  { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 12 },
  { id: 2, nama: 'Keyboard Mekanik', harga: 450000, stok: 3 },
  { id: 3, nama: 'Monitor 24 Inch', harga: 1750000, stok: 0 },
  { id: 4, nama: 'Laptop Stand', harga: 120000, stok: 8 },
];
let idBerikutnya = 5;

// Referensi elemen (sudah disiapkan)
const formBarang = document.querySelector('#form-barang');
const judulForm = document.querySelector('#judul-form');
const inputNama = document.querySelector('#input-nama');
const inputHarga = document.querySelector('#input-harga');
const inputStok = document.querySelector('#input-stok');
const tombolSubmit = document.querySelector('#tombol-submit');
const tombolBatal = document.querySelector('#tombol-batal');
const pesan = document.querySelector('#pesan');
const inputCari = document.querySelector('#input-cari');
const daftarBarangEl = document.querySelector('#daftar-barang');
const pesanKosong = document.querySelector('#pesan-kosong');
const ringkasanEl = document.querySelector('#ringkasan');

// ------------------------------------------------------------
// TODO MILESTONE 1 (Hari 10) — Tampilkan daftar + tambah barang
// ------------------------------------------------------------
// - function renderDaftar()          : render daftarBarang ke #daftar-barang, atur #pesan-kosong
// - function renderRingkasan()       : tulis ringkasan ke #ringkasan
// - function tanganiSubmit(event)    : preventDefault, validasi, tambah barang, render, reset
// - daftarkan listener 'submit' pada formBarang
// - panggil renderDaftar() saat halaman pertama dimuat

// ------------------------------------------------------------
// TODO MILESTONE 2 (Hari 11) — Edit, hapus, cari
// ------------------------------------------------------------
// - let editId = null;  dan  let kataCari = '';
// - function keluarModeEdit()        : reset form, editId = null, tampilan form kembali normal
// - function tanganiKlikDaftar(event): delegation untuk .tombol-edit dan .tombol-hapus
// - function tanganiCari()           : isi kataCari dari inputCari.value, render ulang
// - daftarkan listener 'click' di daftarBarangEl, 'input' di inputCari
// - daftarkan listener 'click' di tombolBatal

// ------------------------------------------------------------
// TODO MILESTONE 3 (Hari 12) — Kelola stok + indikator + rapikan
// ------------------------------------------------------------
// - tanganiKlikDaftar juga menangani .tombol-stok (data-aksi="tambah" / "kurang"), stok minimal 0
// - renderDaftar menambahkan class 'habis' (stok 0) atau 'menipis' (stok 1-5) pada <li>
// - rapikan kode, uji ulang semua checklist, minta code review mentor
