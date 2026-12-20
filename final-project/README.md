# Final Project — Product Explorer (Week 06)

Periode: **3–6 Januari 2027** (Hari 16–18) · Estimasi 3–4 sesi × 45 menit
Stack: **HTML + CSS + Vanilla JavaScript + Fetch API** (tanpa framework/library)
Data: `https://dummyjson.com/products` (publik, butuh internet)

## Tujuan Project

Menggabungkan semua yang sudah dipelajari dalam satu aplikasi nyata:

- Function, parameter, `return`, validasi, dan logika diskon.
- Array of objects + `map`, `filter`, `find`, `reduce`, spread, destructuring.
- Template literal, DOM, event listener, form/input, event delegation.
- `async/await`, `try/catch`, `fetch`, `response.ok`, `response.json()`.
- State management sederhana: **data → render → event → ubah data → render lagi**.
- Menangani kondisi nyata: loading, error jaringan, data kosong, stok habis, stok tidak cukup.

Kamu mengerjakan sendiri, bertahap per milestone. Mentor hanya memberi review dan petunjuk
(lihat `agents.md`).

---

## Deskripsi Aplikasi

**Product Explorer** adalah halaman katalog produk dengan keranjang belanja:

1. Saat dibuka, aplikasi mengambil daftar produk dari DummyJSON dan menampilkannya sebagai kartu.
2. User bisa mencari produk berdasarkan nama dan memfilter berdasarkan kategori.
3. User bisa menambahkan produk ke keranjang, mengubah jumlah, dan menghapus item.
4. Keranjang menampilkan subtotal, diskon, dan total. Diskon 10% berlaku jika subtotal minimal
   **Rp500.000**.
5. Aplikasi menampilkan status **loading**, **error** (dengan tombol Coba Lagi), dan **kosong**.
6. Jumlah di keranjang tidak boleh melebihi stok produk. Produk berstok 0 tidak bisa ditambahkan.

Harga dari API (`price`) diperlakukan sebagai rupiah dalam latihan ini. Nilai desimal ditampilkan
apa adanya (format `id-ID`).

---

## File yang Sudah Disiapkan

| File | Isi |
|---|---|
| `index.html` | Struktur halaman + seluruh id/class kontrak di bawah. Jangan ubah id elemen. |
| `style.css` | Tampilan dasar yang sudah rapi; boleh ditambah/dirapikan. |
| `script.js` | State awal, konstanta, referensi elemen, dan TODO per milestone. |
| `evaluation.md` | Rubrik penilaian + soal evaluasi akhir (dikerjakan setelah project selesai). |

> **Jangan mengubah id elemen di HTML.** Boleh menambah class, elemen, atau atribut baru bila perlu.

### Kontrak ID Elemen

| Elemen | ID | Keterangan |
|---|---|---|
| Badge jumlah keranjang | `#jumlah-keranjang` | Total jumlah semua item di keranjang (angka) |
| Input cari | `#input-cari` | `type="search"`, filter nama produk (case-insensitive) |
| Pilih kategori | `#select-kategori` | Opsi pertama `value=""` = semua kategori; opsi lain dari data |
| Status loading | `#status-muat` | Tampil saat fetch berjalan, tersembunyi setelah selesai |
| Kotak error | `#pesan-error` | Tampil kalau fetch gagal |
| Teks error | `#pesan-error-teks` | Pesan error yang ramah untuk user |
| Tombol coba lagi | `#tombol-muat-ulang` | Memanggil ulang proses ambil data |
| Pesan kosong | `#pesan-kosong` | Tampil kalau tidak ada produk yang cocok dengan cari/filter |
| Grid katalog | `#katalog` | Tempat kartu produk |
| Pesan keranjang kosong | `#keranjang-kosong` | Tampil kalau `keranjang.length === 0` |
| Daftar keranjang | `#keranjang` | `<ul>` item keranjang |
| Subtotal | `#subtotal` | Teks rupiah |
| Diskon | `#diskon` | Teks rupiah |
| Total | `#total` | Teks rupiah |
| Tombol kosongkan | `#tombol-kosongkan` | Disabled kalau keranjang kosong |

### Bentuk Data

```js
// Produk hasil mapping dari API
const produk = {
  id: 1,
  nama: 'Essence Mascara Lash Princess',
  harga: 9.99,
  stok: 99,
  kategori: 'beauty',
  gambar: 'https://...',
};

// Item keranjang (cukup simpan id + jumlah; data produk dicari lewat find)
const itemKeranjang = { id: 1, jumlah: 2 };

// Hasil hitungRingkasanKeranjang(keranjang)
const ringkasan = { subtotal: 19.98, diskon: 0, total: 19.98 };
```

State yang sudah disiapkan di `script.js`:

```js
let daftarProduk = [];   // semua produk hasil fetch (sudah dalam bentuk sederhana)
let keranjang = [];      // item { id, jumlah }
let kataCari = '';       // isi #input-cari saat ini
let kategoriAktif = '';  // nilai #select-kategori saat ini ('' = semua)
```

### Kontrak Class & Atribut (dipakai style.css)

**Kartu produk** di dalam `#katalog`:

```html
<article class="kartu-produk" data-id="1">
  <img class="gambar-produk" src="..." alt="Essence Mascara Lash Princess" loading="lazy" />
  <span class="kategori-produk">beauty</span>
  <h3 class="nama-produk">Essence Mascara Lash Princess</h3>
  <p class="harga-produk">Rp9,99</p>
  <p class="stok-produk">Stok: 99</p>
  <button type="button" class="tombol-tambah" data-id="1">Tambah ke Keranjang</button>
</article>
```

- Kalau stok produk `0`: tambahkan class `habis` pada `<article>` dan beri atribut `disabled` pada
  `.tombol-tambah`. Teks tombol boleh diganti `Stok Habis`.
- Kalau produk sudah ada di keranjang dengan jumlah = stok: tombol `.tombol-tambah` juga `disabled`
  (supaya tidak melebihi stok).

**Item keranjang** di dalam `#keranjang`:

```html
<li class="item-keranjang" data-id="1">
  <div class="info-keranjang">
    <strong class="nama-keranjang">Essence Mascara Lash Princess</strong>
    <span class="harga-keranjang">Rp9,99</span>
  </div>
  <div class="kontrol-jumlah">
    <button type="button" class="tombol-kurang" data-id="1" aria-label="Kurangi jumlah">−</button>
    <span class="qty-angka">2</span>
    <button type="button" class="tombol-tambah-qty" data-id="1" aria-label="Tambah jumlah">+</button>
  </div>
  <span class="subtotal-item">Rp19,98</span>
  <button type="button" class="tombol-hapus-keranjang" data-id="1" aria-label="Hapus dari keranjang">Hapus</button>
</li>
```

- `.tombol-tambah-qty` diberi `disabled` kalau jumlah item sudah sama dengan stok produk.
- `.tombol-kurang`: kalau jumlah 1 lalu dikurangi, perilaku yang diminta: **hapus item dari
  keranjang** (bukan jadi 0 atau negatif).
- Semua tombol di dalam daftar wajib `type="button"`.

### Aturan Perhitungan

- `subtotal` = jumlah dari `produk.harga * item.jumlah` untuk semua item di keranjang.
- `diskon` = `subtotal >= 500000 ? Math.round(subtotal * 0.1) : 0`.
- `total` = `subtotal - diskon`.
- `hitungRingkasanKeranjang(daftarKeranjang)` adalah **function murni**: menerima array item
  keranjang, mengembalikan `{ subtotal, diskon, total }` tanpa menyentuh DOM. Di dalamnya kamu
  perlu mencari produk tiap item (mis. `daftarProduk.find(...)`).
- Ringkasan tetap dihitung dari **semua** item keranjang, walaupun katalog sedang difilter.
- Urutan item di keranjang mengikuti urutan saat pertama ditambahkan.

### Aturan Format Rupiah

```js
function formatRupiah(angka) {
  return 'Rp' + Number(angka).toLocaleString('id-ID', { maximumFractionDigits: 2 });
}
// formatRupiah(1200000) -> 'Rp1.200.000'
// formatRupiah(9.99)    -> 'Rp9,99'
```

### Aturan Filter Katalog

- Produk tampil kalau **kedua** syarat terpenuhi:
  - `produk.nama.toLowerCase()` mengandung `kataCari.trim().toLowerCase()`.
  - `kategoriAktif === ''` atau `produk.kategori === kategoriAktif`.
- Filter tidak mengubah `daftarProduk` dan tidak mengubah keranjang.
- Opsi kategori di `#select-kategori` dibuat dari kategori unik pada `daftarProduk` (mis. pakai
  `Set`), urut abjad. Jangan menghapus opsi pertama (`value=""`).
- Kalau hasil filter kosong (padahal data ada), tampilkan `#pesan-kosong`.
- Kalau fetch gagal, tampilkan `#pesan-error` dan sembunyikan katalog/loading.

---

## Aturan Main

1. Kerjakan **per milestone**. Jangan lanjut sebelum checklist milestone sekarang lolos.
2. Setiap milestone: rencanakan 2–3 langkah → coding → uji manual → centang checklist → minta
   review mentor.
3. Biasakan pola: **event → ubah state (`daftarProduk`/`keranjang`/`kataCari`/`kategoriAktif`) →
   panggil render yang perlu → tampilan menyesuaikan**.
4. Semua listener delegasi (katalog & keranjang) dipasang **sekali** di luar function render.
5. Data tidak perlu disimpan permanen (refresh = mulai awal). `localStorage` hanya bonus.
6. Jangan memakai framework, library, atau menyalin solusi.
7. Stuck > 10 menit: baca pesan error di Console (F12 → Console/Network), cek nama id dan bentuk
   data (boleh `console.log` sementara), lalu tanya mentor dengan menyebut langkah yang sudah
   dicoba.

## Cara Menjalankan

Buka `final-project/index.html` di browser (klik dua kali, atau Live Server). Setelah mengubah
`script.js`, refresh (F5). Butuh internet untuk mengambil data dari DummyJSON dan gambar produk.

> Catatan: jika membuka lewat `file://` dan fetch bermasalah di browser tertentu, jalankan lewat
> Live Server / server statis lokal. Di Chrome modern, `file://` ke HTTPS API umumnya bisa.

---

## Milestone 1 (Hari 16 — 3 Jan): Ambil Data API & Tampilkan Produk

**Target:** produk dari DummyJSON tampil sebagai kartu, dengan status loading dan error dasar.

### Langkah

1. **`keProdukSederhana(produkApi)`**
   - Kembalikan `{ id, nama: title, harga: price, stok: stock, kategori: category, gambar: thumbnail }`.
2. **`async function ambilProduk()`**
   - Pakai URL: `https://dummyjson.com/products?limit=100&select=id,title,price,stock,category,thumbnail`.
   - Tampilkan `#status-muat` (hapus `hidden`), sembunyikan `#pesan-error` dan `#pesan-kosong`.
   - `try`: `await fetch(URL)`; kalau `!response.ok` lempar `new Error('Gagal mengambil data produk (status ' + response.status + ')')`; `const data = await response.json()`; isi `daftarProduk = data.products.map(keProdukSederhana)`.
   - `catch (error)`: tampilkan `#pesan-error`, isi `#pesan-error-teks` dengan pesan yang ramah
     (mis. `Gagal memuat produk. Periksa koneksi internet lalu coba lagi.`), kosongkan `#katalog`.
   - `finally`: sembunyikan `#status-muat`.
3. **`renderKategori()`**
   - Isi `#select-kategori` dengan opsi pertama `Semua Kategori` (`value=""`), lalu kategori unik
     dari `daftarProduk` urut abjad (`Set` + `sort`).
4. **`renderKatalog()`**
   - Untuk milestone ini tampilkan semua `daftarProduk` (filter belum wajib).
   - Susun HTML kartu produk sesuai kontrak (boleh `map(...).join('')`), isi ke `#katalog` dengan
     `innerHTML`.
   - Kalau `daftarProduk.length === 0`, tampilkan `#pesan-kosong`.
   - Tampilkan `#pesan-kosong` juga kalau tidak ada produk yang lolos filter (setelah M2).
5. Panggil `ambilProduk()` saat halaman dimuat (boleh langsung di akhir script atau lewat
   `DOMContentLoaded`).

### Checklist Milestone 1

- [ ] Saat halaman dibuka, status loading terlihat sebentar lalu hilang
- [ ] Muncul 100 kartu produk (atau sesuai jumlah dari API) dengan gambar, kategori, nama, harga, stok
- [ ] `#select-kategori` berisi `Semua Kategori` + kategori unik dari data (tidak ada duplikat, urut abjad)
- [ ] Ringkasan keranjang masih nol dan `#keranjang-kosong` tampil
- [ ] `console.log(daftarProduk[0])` menunjukkan bentuk `{ id, nama, harga, stok, kategori, gambar }`
- [ ] Matikan internet / ganti URL sementara ke domain salah → `#pesan-error` tampil, katalog kosong, tidak ada error tak tertangani di Console
- [ ] Tidak ada error di Console saat kondisi normal

---

## Milestone 2 (Hari 17 — 4 Jan): Cari, Filter Kategori, dan Keranjang

**Target:** katalog bisa difilter dan user bisa mengelola keranjang.

### Langkah

1. **Pencarian & filter**
   - Listener `input` pada `#input-cari` → `kataCari = inputCari.value` → `renderKatalog()`.
   - Listener `change` pada `#select-kategori` → `kategoriAktif = selectKategori.value` →
     `renderKatalog()`.
   - Di `renderKatalog()`, saring `daftarProduk` dengan `filter` sesuai aturan filter di atas.
   - Kalau hasil filter kosong → tampilkan `#pesan-kosong` dan `#katalog` kosong; kalau ada →
     sembunyikan `#pesan-kosong`.
2. **Tambah ke keranjang**
   - Event delegation `click` pada `#katalog`: kalau target `.tombol-tambah`, ambil `id`
     (`Number(dataset.id)`).
   - Cari produk di `daftarProduk` (`find`). Kalau stok 0 atau jumlah di keranjang sudah mencapai
     stok, jangan tambah.
   - Kalau item sudah ada di keranjang → `jumlah++`; kalau belum → `keranjang.push({ id, jumlah: 1 })`.
   - Panggil `renderKatalog()` dan `renderKeranjang()`.
3. **`renderKeranjang()`**
   - Tampilkan `#keranjang-kosong` kalau `keranjang.length === 0`; sembunyikan kalau ada isi.
   - Render tiap item ke `#keranjang` sesuai kontrak (cari produk lewat `find`).
   - Update `#jumlah-keranjang` = total semua `jumlah` di keranjang.
   - Atur `disabled` tombol `#tombol-kosongkan` (disabled kalau keranjang kosong) dan
     `.tombol-tambah-qty` (disabled kalau jumlah = stok).
   - (Ringkasan subtotal/diskon/total boleh disiapkan di sini atau dikerjakan di Milestone 3.)
4. **Event delegation di `#keranjang`** (satu listener `click`):
   - `.tombol-tambah-qty`: tambah `jumlah` 1, maksimal sebesar stok produk.
   - `.tombol-kurang`: kalau `jumlah > 1` kurangi 1; kalau `jumlah === 1` hapus item dari keranjang.
   - `.tombol-hapus-keranjang`: buang item dengan `id` tersebut (mis. `filter`).
   - Setelah data berubah → `renderKeranjang()` dan `renderKatalog()`.
5. **Kosongkan keranjang**: listener `click` pada `#tombol-kosongkan` → `keranjang = []` → render
   ulang keranjang + katalog.

### Checklist Milestone 2

- [ ] Ketik `phone` di pencarian → hanya produk yang namanya mengandung `phone` (tanpa peduli huruf besar/kecil) yang tampil
- [ ] Ketik `zzzzq` → katalog kosong, `#pesan-kosong` tampil
- [ ] Kosongkan pencarian → semua produk yang sesuai kategori tampil lagi
- [ ] Pilih kategori `beauty` → hanya produk kategori itu yang tampil
- [ ] Kombinasi kategori `beauty` + cari `mascara` → hasil sesuai irisan keduanya
- [ ] Ganti kategori ke `Semua Kategori` → filter kategori hilang, pencarian tetap berlaku
- [ ] Klik `Tambah ke Keranjang` pada produk stok > 0 → item muncul di keranjang, `#jumlah-keranjang` bertambah
- [ ] Klik tambah lagi untuk produk yang sama → item tidak dobel, `jumlah` jadi 2
- [ ] Klik `+` di keranjang → jumlah & `#jumlah-keranjang` bertambah; `−` mengurangi; `−` saat jumlah 1 menghapus item
- [ ] Klik `Hapus` di keranjang → item hilang, `#jumlah-keranjang` berkurang, tombol tambah di katalog aktif lagi
- [ ] Klik `Kosongkan Keranjang` → keranjang kosong, `#keranjang-kosong` tampil, `#jumlah-keranjang` = 0, tombol kosongkan disabled
- [ ] Tambah produk sampai jumlahnya sama dengan stok → tombol tambah di katalog & `+` di keranjang disabled, jumlah tidak bisa melebihi stok
- [ ] Produk dengan stok 0 (cari produk yang stoknya 0) → tombol tambahnya disabled / tidak bisa masuk keranjang
- [ ] Filter/pencarian tidak mengubah isi keranjang

---

## Milestone 3 (Hari 18 — 5–6 Jan): Total & Diskon, Loading/Error, Polishing, Evaluasi

**Target:** perhitungan keranjang benar, semua kondisi UI rapi, dan project siap dinilai.

### Langkah

1. **`hitungRingkasanKeranjang(daftarKeranjang)`** (function murni)
   - Hitung `subtotal`, `diskon`, `total` sesuai aturan perhitungan.
   - Kembalikan `{ subtotal, diskon, total }`.
   - Uji dengan data buatan sendiri (tanpa DOM): keranjang kosong, di bawah Rp500.000, tepat
     Rp500.000, dan di atas Rp500.000.
2. **`renderRingkasanKeranjang()`**
   - Panggil `hitungRingkasanKeranjang(keranjang)`.
   - Isi `#subtotal`, `#diskon`, `#total` dengan `formatRupiah`. Diskon 0 ditampilkan `Rp0`.
3. **Tombol Coba Lagi**
   - Listener `click` pada `#tombol-muat-ulang` → panggil `ambilProduk()` lagi.
   - Pastikan saat berhasil setelah gagal: `#pesan-error` tersembunyi, katalog terisi.
4. **Kondisi khusus**
   - Pastikan `#status-muat`, `#pesan-error`, `#pesan-kosong`, `#keranjang-kosong` tidak pernah
     tampil bersamaan secara membingungkan.
   - Produk stok 0 punya class `habis` dan tombolnya disabled.
   - `renderKatalog()` + `renderKeranjang()` + `renderRingkasanKeranjang()` dipanggil di tempat
     yang tepat sehingga tidak ada tampilan yang tertinggal saat state berubah.
5. **Rapikan kode & tampilan**
   - Satu function satu tugas yang jelas; nama konsisten camelCase; tidak ada `console.log` debug.
   - Tidak ada listener ganda (cek dengan mengklik `+` berkali-kali; jumlah harus naik 1 per klik).
   - Cek tampilan di layar sempit (mode responsif browser DevTools) dan pastikan tombol nyaman diklik.
   - Cek ulang **semua** checklist Milestone 1–3 dari awal (refresh, uji ulang).
6. **Evaluasi akhir**
   - Minta mentor code review + tes pemahaman, lalu kerjakan [evaluation.md](evaluation.md) tanpa
     membuka materi/AI.

### Checklist Milestone 3

- [ ] Keranjang kosong → subtotal `Rp0`, diskon `Rp0`, total `Rp0`
- [ ] Tambah 1 produk murah sampai subtotal < Rp500.000 → diskon `Rp0`, total = subtotal
- [ ] Atur jumlah sehingga subtotal tepat ≥ Rp500.000 → diskon = 10% subtotal (dibulatkan ke rupiah terdekat), total = subtotal − diskon
- [ ] Tambah item lain sampai subtotal turun di bawah Rp500.000 (setelah hapus/kurang) → diskon kembali `Rp0`
- [ ] `hitungRingkasanKeranjang([])` → `{ subtotal: 0, diskon: 0, total: 0 }`
- [ ] Subtotal/diskon/total tidak berubah saat katalog difilter atau dicari
- [ ] Saat fetch gagal → error tampil; klik `Coba Lagi` setelah koneksi pulih → produk tampil normal
- [ ] Klik `+` berkali-kali cepat → jumlah hanya bertambah sesuai jumlah klik, tidak dobel
- [ ] Tidak ada error di Console selama semua skenario diuji
- [ ] Tampilan rapi di desktop dan layar sempit
- [ ] Semua checklist Milestone 1 & 2 masih lolos
- [ ] Evaluasi akhir selesai dan nilainya minimal 75

---

## Kriteria Selesai (Definition of Done)

- [ ] Semua fitur wajib berjalan dan lolos checklist Milestone 1–3
- [ ] Tidak ada error di Console browser saat halaman dipakai
- [ ] Kode memakai pola data → render → event; listener delegasi dipasang sekali
- [ ] `hitungRingkasanKeranjang` murni (tanpa DOM) dan aturan diskon benar
- [ ] Bisa menjelaskan alur setiap fitur tanpa membuka catatan
- [ ] Lolos evaluasi akhir di [evaluation.md](evaluation.md)

## Pertanyaan Refleksi

1. Di mana sumber kebenaran data produk dan keranjang? Kenapa tidak disimpan di teks DOM?
2. Kenapa item keranjang cukup menyimpan `{ id, jumlah }`? Apa untung dan ruginya?
3. Bagaimana alur dari "klik Tambah ke Keranjang" sampai ringkasan total berubah?
4. Kenapa `fetch` ke endpoint yang 404 tidak masuk `catch` kalau tidak dicek `response.ok`?
5. Apa yang terjadi kalau `renderRingkasanKeranjang()` tidak dipanggil setelah `keranjang` berubah?
6. Kenapa listener delegasi dipasang di `#katalog` dan `#keranjang`, bukan di setiap tombol hasil render?
7. Bagaimana kamu memastikan jumlah di keranjang tidak pernah melebihi stok?
8. Kalau data produk dari API bertambah banyak (mis. 10.000), apa yang mungkin perlu diubah dari cara fetch/search aplikasi ini?

## Tips Debugging

- Cek `console.log(daftarProduk)` dan `console.log(keranjang)` dulu: apakah datanya sudah benar?
- **Network tab** (F12) untuk melihat request yang dikirim, status code, dan bentuk respons API.
- Error `Cannot read properties of null` → id/selector salah atau script jalan sebelum HTML siap.
- Tombol tidak bereaksi → cek listener terdaftar, cek target klik (`event.target`), cek apakah
  tombol `disabled`.
- Angka tidak berubah → cek apakah function render yang relevan sudah dipanggil.
- Aksi dobel → listener terpasang lebih dari sekali (mungkin didaftarkan di dalam render).
- Ubah satu hal kecil, refresh, uji. Jangan menulis tiga fitur sekaligus.

## Bonus (Opsional, setelah semua wajib + evaluasi selesai)

- Simpan keranjang ke `localStorage` supaya tidak hilang saat refresh (tetap validasi terhadap stok).
- Tombol urutkan: harga termurah/termahal atau nama A–Z.
- Tampilkan jumlah item keranjang di setiap kartu produk.
- Modal/konfirmasi sebelum mengosongkan keranjang.
- Debounce pada input pencarian.

## Catatan Bantuan AI

Mulai dengan: "Baca agents.md, README.md, dan final-project/README.md. Sekarang aku di Final
Project Milestone X." Kirim kode kamu untuk review. Minta petunjuk, bukan jawaban.
