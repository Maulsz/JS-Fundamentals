// ============================================================
// PRODUCT EXPLORER — script.js (kerangka awal)
// Ikuti milestone di README.md dan evaluasi di evaluation.md.
// Tulis sendiri, bertahap. Jangan ubah id elemen di index.html.
// ============================================================

const API_URL =
  'https://dummyjson.com/products?limit=100&select=id,title,price,stock,category,thumbnail';

// State aplikasi
let daftarProduk = []; // semua produk hasil fetch (bentuk sederhana)
let keranjang = []; // item { id, jumlah }
let kataCari = ''; // isi #input-cari saat ini
let kategoriAktif = ''; // nilai #select-kategori saat ini ('' = semua)

// Referensi elemen (sudah disiapkan)
const jumlahKeranjangEl = document.querySelector('#jumlah-keranjang');
const inputCari = document.querySelector('#input-cari');
const selectKategori = document.querySelector('#select-kategori');
const statusMuat = document.querySelector('#status-muat');
const pesanError = document.querySelector('#pesan-error');
const pesanErrorTeks = document.querySelector('#pesan-error-teks');
const tombolMuatUlang = document.querySelector('#tombol-muat-ulang');
const pesanKosong = document.querySelector('#pesan-kosong');
const katalogEl = document.querySelector('#katalog');
const keranjangKosong = document.querySelector('#keranjang-kosong');
const keranjangEl = document.querySelector('#keranjang');
const subtotalEl = document.querySelector('#subtotal');
const diskonEl = document.querySelector('#diskon');
const totalEl = document.querySelector('#total');
const tombolKosongkan = document.querySelector('#tombol-kosongkan');

// ------------------------------------------------------------
// TODO MILESTONE 1 (Hari 16) — Ambil data API & tampilkan produk
// ------------------------------------------------------------
// - function keProdukSederhana(produkApi) -> { id, nama, harga, stok, kategori, gambar }
// - async function ambilProduk()
//     fetch(API_URL), cek response.ok, response.json(),
//     daftarProduk = data.products.map(keProdukSederhana)
//     atur tampil/sembunyi #status-muat, #pesan-error, #katalog, #pesan-kosong
//     catch -> tampilkan #pesan-error + pesan ramah di #pesan-error-teks
// - function renderKategori() -> isi #select-kategori (opsi pertama "Semua Kategori")
// - function renderKatalog()  -> render kartu produk ke #katalog (map + join)
// - panggil ambilProduk() saat halaman dimuat
// - (Opsional sekarang, wajib di Milestone 3) listener #tombol-muat-ulang

// ------------------------------------------------------------
// TODO MILESTONE 2 (Hari 17) — Cari, filter kategori, keranjang
// ------------------------------------------------------------
// - listener 'input' pada #input-cari  -> perbarui kataCari, renderKatalog()
// - listener 'change' pada #select-kategori -> perbarui kategoriAktif, renderKatalog()
// - renderKatalog(): filter daftarProduk berdasarkan kataCari + kategoriAktif
// - event delegation 'click' pada #katalog untuk .tombol-tambah
//     -> tambah item ke keranjang (tidak dobel, tidak melebihi stok)
//     -> renderKatalog() + renderKeranjang()
// - function renderKeranjang()
//     -> render item keranjang, atur #keranjang-kosong, #jumlah-keranjang,
//        disabled #tombol-kosongkan, disabled .tombol-tambah-qty
// - event delegation 'click' pada #keranjang untuk:
//     .tombol-tambah-qty, .tombol-kurang (jumlah 1 -> hapus), .tombol-hapus-keranjang
// - listener 'click' pada #tombol-kosongkan -> kosongkan keranjang, render ulang

// ------------------------------------------------------------
// TODO MILESTONE 3 (Hari 18) — Total & diskon, error/retry, polish
// ------------------------------------------------------------
// - function hitungRingkasanKeranjang(daftarKeranjang) -> { subtotal, diskon, total }
//     (function murni, tanpa DOM; diskon 10% jika subtotal >= 500000, dibulatkan)
// - function renderRingkasanKeranjang() -> isi #subtotal, #diskon, #total (formatRupiah)
// - listener 'click' pada #tombol-muat-ulang -> panggil ambilProduk()
// - class 'habis' pada kartu produk stok 0 + disabled tombol tambah
// - rapikan kode, uji semua checklist, kerjakan evaluation.md
