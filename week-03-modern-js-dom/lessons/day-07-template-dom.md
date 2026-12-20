# Day 07 — Template Literals, DOM Selection & Rendering Data

> Materi utama: **template literal + DOM + render data**
> Latihan: [../practices/day-07-render-produk/index.html](../practices/day-07-render-produk/index.html)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Memakai template literal (backtick) dan interpolation `${...}`.
- Menyeleksi elemen dengan `querySelector` dan `querySelectorAll`.
- Mengubah isi elemen dengan `textContent` dan `innerHTML`.
- Merender array of objects menjadi daftar HTML memakai `map()` + template literal + `join('')`.
- Tahu kenapa `textContent` lebih aman untuk teks biasa dan kapan `innerHTML` dipakai.

---

## 1. Template Literal

Template literal ditulis dengan **backtick** `` ` `` (bukan kutip tunggal `'` atau ganda `"`).
Dengan `${...}` kita bisa menyisipkan nilai/hitungan ke dalam string.

```js
const nama = 'Rina';
const jumlah = 3;
const harga = 12000;
const total = jumlah * harga;

const pesan = `Halo ${nama}, total belanjamu Rp${total}.`;
console.log(pesan); // Halo Rina, total belanjamu Rp36000.

// bisa juga multi-baris tanpa \n
const struk = `Pelanggan: ${nama}
Jumlah barang: ${jumlah}
Total: Rp${total}`;
console.log(struk);
```

Dengan string biasa, hal yang sama jadi lebih ribet:

```js
const nama = 'Rina';
const total = 36000;
const pesanLama = 'Halo ' + nama + ', total belanjamu Rp' + total + '.';
console.log(pesanLama); // Halo Rina, total belanjamu Rp36000.
```

Di dalam `${...}` boleh ekspresi apa saja: variabel, perhitungan, property object, hasil function,
bahkan operator ternary:

```js
const produk = { nama: 'Mouse', stok: 0 };
const status = `${produk.nama}: ${produk.stok === 0 ? 'Habis' : 'Tersedia'}`;
console.log(status); // Mouse: Habis
```

---

## 2. Menyeleksi Elemen DOM

```js
// satu elemen pertama yang cocok (selektor CSS)
const judul = document.querySelector('#judul');
const tombolPertama = document.querySelector('.tombol');

// semua elemen yang cocok (NodeList, bisa di-forEach)
const semuaTombol = document.querySelectorAll('.tombol');
console.log(semuaTombol.length);
semuaTombol.forEach((tombol) => {
  console.log(tombol.textContent);
});
```

Aturan praktis:
- `querySelector('#id')` → 1 elemen atau `null` kalau tidak ada.
- `querySelectorAll('.kelas')` → semua yang cocok (walaupun cuma satu, tetap NodeList).
- Kalau nama id/kelas di JS salah ketik → `null`, lalu `.textContent` error
  `Cannot read properties of null`.

> Penting: elemen harus **sudah ada di HTML** saat script dijalankan. Karena itu
> `<script src="practice.js"></script>` ditaruh di akhir `<body>`, atau pakai `defer`.

---

## 3. `textContent` vs `innerHTML`

```html
<p id="info"></p>
```

```js
const info = document.querySelector('#info');

info.textContent = 'Halo <b>Rina</b>';   // tag ditampilkan sebagai teks apa adanya
info.innerHTML = 'Halo <b>Rina</b>';     // <b> dirender jadi huruf tebal
```

| | `textContent` | `innerHTML` |
|---|---|---|
| Isi | teks murni | string HTML yang di-parse browser |
| Cocok untuk | teks biasa, pesan error, angka | menyusun struktur (list, kartu, tombol) |
| Keamanan | aman untuk input user | **jangan** masukkan input user mentah-mentah (bisa jadi kode/skrip jahat) |

Contoh pola aman: input user (nama barang) ditampilkan dengan `textContent`, sedangkan kerangka
kartu/list dibuat dengan `innerHTML` dari data yang kita kontrol.

---

## 4. Merender Array of Objects ke HTML

Pola yang dipakai terus sampai project nanti:

```html
<ul id="daftar-produk"></ul>
```

```js
const daftarProduk = [
  { nama: 'Mouse', harga: 85000, stok: 12 },
  { nama: 'Keyboard', harga: 450000, stok: 0 },
];

const daftar = document.querySelector('#daftar-produk');

daftar.innerHTML = daftarProduk
  .map((produk) => `<li>${produk.nama} - Rp${produk.harga} (Stok: ${produk.stok})</li>`)
  .join('');
```

Hasil di browser: dua `<li>` terpisah. Kenapa perlu `.join('')`? Karena `map()` menghasilkan
**array of string**. Kalau array langsung dimasukkan ke `innerHTML` lewat template literal,
array diubah jadi string dengan **koma** di antara elemen:

```js
const contoh = ['<li>A</li>', '<li>B</li>'];
console.log(`${contoh}`);            // <li>A</li>,<li>B</li>  <- ada komanya
console.log(contoh.join(''));        // <li>A</li><li>B</li>
```

Cara lain (tanpa `innerHTML`) — membuat elemen satu per satu:

```js
const daftar = document.querySelector('#daftar-produk');
daftar.innerHTML = '';

daftarProduk.forEach((produk) => {
  const item = document.createElement('li');
  item.textContent = `${produk.nama} - Rp${produk.harga}`;
  daftar.append(item);
});
```

Dua-duanya sah. `map().join('')` lebih ringkas untuk templating; `createElement` lebih eksplisit
dan aman untuk teks dari user.

---

## 5. Mengubah Class & Attribute

```js
const kartu = document.querySelector('.kartu');

kartu.classList.add('habis');        // tambah class
kartu.classList.remove('habis');     // hapus class
kartu.classList.toggle('habis');     // ada -> hapus, tidak ada -> tambah
console.log(kartu.classList.contains('habis')); // true / false

kartu.dataset.id = '2';              // sama dengan atribut data-id="2" di HTML
console.log(kartu.dataset.id);       // '2'
```

`dataset` berguna untuk menandai elemen dengan id data: `<li data-id="2">` dibaca
`li.dataset.id`, lalu dipakai untuk mencari data yang sesuai.

---

## 6. Kesalahan Umum

1. **Pakai kutip biasa untuk template literal** — `'Halo ${nama}'` tidak mengisi apa-apa; harus backtick.
2. **Lupa `.join('')`** setelah `map()` → muncul koma di antara `<li>`.
3. **Lupa `return` di callback `map` yang pakai `{ }`** → isi HTML jadi `undefined`.
4. **Salah selektor / id salah ketik** → `querySelector` mengembalikan `null`, lalu error
   `Cannot read properties of null (reading 'textContent')`. Cek id di HTML dan di JS.
5. **Script jalan sebelum HTML siap** — taruh `<script>` di akhir `<body>` atau pakai `defer`.
6. **`querySelector` untuk banyak elemen** — hanya dapat elemen pertama. Untuk semua pakai `querySelectorAll`.
7. **Menimpa seluruh `innerHTML` container besar** padahal cuma mau menambah satu item kecil — tidak
   salah, tapi pahami bahwa semua isi lama ikut diganti (listener di dalamnya bisa hilang).
8. **Memasukkan input user mentah ke `innerHTML`** — berisiko; untuk teks user pakai `textContent`.

---

## 7. Latihan

Buka folder [../practices/day-07-render-produk/](../practices/day-07-render-produk/index.html), lalu
buka `index.html` di browser dan tulis kode di `practice.js`. Data `daftarProduk` (4 produk) sudah
disediakan.

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `buatKartuProduk(produk)` | Kembalikan **string HTML** satu kartu produk (lihat format di file) |
| 2 (wajib) | `renderDaftarProduk(daftar)` | Isi `#daftar-produk` dengan `innerHTML` = gabungan `buatKartuProduk` tiap produk (`map` + `join('')`) |
| 3 (wajib) | `renderRingkasan(daftar)` | Tulis ringkasan ke `#ringkasan` dengan `textContent`: `Total produk: N \| Total stok: N \| Stok habis: N` |
| 4 (wajib) | `tandaiStokHabis(daftar)` | Untuk tiap produk ber-stok 0, cari kartunya lewat `data-id` lalu `classList.add('habis')` |
| 5 (bonus) | `renderPencarian(daftar, kataKunci)` | Render hanya produk yang namanya mengandung `kataKunci` (tidak peduli huruf besar/kecil) ke `#daftar-produk` |

Format kartu untuk Tugas 1 (persis seperti ini strukturnya):

```html
<li class="kartu" data-id="1"><strong>Mouse Wireless</strong><span>Rp85000</span><em>Stok: 12</em></li>
```

- `<strong>` = nama produk
- `<span>` = `Rp` + harga (tanpa titik pemisah ribuan)
- `<em>` = `Stok: ` + stok
- `data-id` = id produk

Jalankan: buka `index.html` di browser → lihat kotak **Hasil Tes** di bawah halaman.

## 8. Hasil yang Diharapkan

- `buatKartuProduk(daftarProduk[0])` → elemen `<li>` dengan class `kartu`, `data-id="1"`,
  `<strong>` berisi `Mouse Wireless`, `<span>` berisi `Rp85000`, `<em>` berisi `Stok: 12`.
- `renderDaftarProduk(daftarProduk)` → 4 kartu di `#daftar-produk`, urutan:
  Mouse Wireless, Keyboard Mekanik, Monitor 24 Inch, Laptop Stand; tidak ada `undefined`,
  tidak ada koma nyasar di antara kartu (`childNodes.length` = 4).
- `renderRingkasan(daftarProduk)` → `Total produk: 4 | Total stok: 24 | Stok habis: 1`
- `renderRingkasan([])` → `Total produk: 0 | Total stok: 0 | Stok habis: 0`
- Setelah `renderDaftarProduk(daftarProduk)` lalu `tandaiStokHabis(daftarProduk)`:
  hanya kartu `data-id="2"` (Keyboard Mekanik) yang punya class `habis`.
- Bonus: `renderPencarian(daftarProduk, 'mouse')` → 1 kartu (Mouse Wireless);
  `renderPencarian(daftarProduk, 'a')` → 2 kartu (Keyboard Mekanik, Laptop Stand);
  `renderPencarian(daftarProduk, 'MONITOR')` → 1 kartu (Monitor 24 Inch).

## 9. Tantangan Tambahan (Bonus)

`renderPencarian(daftar, kataKunci)` di file latihan. Pakai `filter()` (boleh `toLowerCase()` di
kedua sisi) lalu render hasilnya. Jangan ubah array aslinya.

## 10. Sebelum Lanjut, Cek Diri Sendiri

- Kenapa `map(...).join('')` penting sebelum masuk ke `innerHTML`?
- Apa bedanya `querySelector('.kartu')` dan `querySelectorAll('.kartu')`?
- Kapan pakai `textContent`, kapan `innerHTML`?
- Kalau `querySelector('#daftar-produk')` mengembalikan `null`, apa penyebab paling mungkin?
- Bagaimana cara JavaScript tahu produk mana yang harus diberi class `habis`?
