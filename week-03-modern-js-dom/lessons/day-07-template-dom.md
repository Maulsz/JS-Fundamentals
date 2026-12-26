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

## 11. Catatan Belajar, Alur Logic & Tanya Jawab — Day 7

File latihan: `week-03-modern-js-dom/practices/day-07-render-produk/practice.js`.
Hasil tes: **Wajib 12/12 lulus, Bonus 5/5 lulus**. Tes pemahaman ada di
[../review.md](../review.md) bagian 6.

### 11.1 `buatKartuProduk(produk)` — template literal & masalah `childNodes`

```js
function buatKartuProduk(produk) {
  return `<li class="kartu" data-id="${produk.id}">
      <strong>${produk.nama}</strong>
        <span>Rp${produk.harga}</span>
      <em>Stok: ${produk.stok}</em>
    </li>`;
}
```

- **Alur:** satu object produk dimasukkan ke template literal -> `id`, `nama`, `harga`, `stok`
  disisipkan lewat `${...}` -> hasilnya satu string HTML berbentuk
  `<li class="kartu" data-id="...">`.
- **Yang sempat salah:** versi awal punya newline + spasi **sebelum `<li`** dan **sesudah
  `</li>`**. Spasi/baris kosong itu dihitung browser sebagai **text node**, sehingga
  `#daftar-produk.childNodes.length` lebih dari 4 dan tes `[tanpa koma nyasar]` gagal.
- **`childNodes` vs `children`:**
  - `childNodes` = semua node anak, termasuk **text node** (spasi/baris baru).
  - `children` = hanya node elemen HTML.

  ```js
  const ul = document.createElement('ul');
  ul.innerHTML = '\n  <li>A</li>\n  <li>B</li>\n';

  console.log(ul.children.length);   // 2   (dua <li>)
  console.log(ul.childNodes.length); // 5   (text, li, text, li, text)
  ```

- **Perbaikan:** backtick pembuka langsung sebelum `<li` dan backtick penutup langsung setelah
  `</li>`. Spasi di dalam `<li>...</li>` tidak masalah karena hanya jadi text node di dalam
  `<li>`, bukan di dalam `<ul>`.
- **Cara lain:** tulis kartu satu baris.

  ```js
  function buatKartuProduk(produk) {
    return `<li class="kartu" data-id="${produk.id}"><strong>${produk.nama}</strong><span>Rp${produk.harga}</span><em>Stok: ${produk.stok}</em></li>`;
  }
  ```

### 11.2 `renderDaftarProduk(daftar)` — kenapa `map` + `join` dulu baru `innerHTML`

```js
const daftarProdukList = document.querySelector("#daftar-produk");

function renderDaftarProduk(daftar) {
  daftarProdukList.innerHTML = daftar.map(buatKartuProduk).join("");
}
```

- **Alur:** `daftar.map(buatKartuProduk)` mengubah tiap object produk menjadi string kartu HTML
  -> hasilnya array string -> `.join("")` menggabung array itu menjadi **satu string HTML**
  tanpa pemisah -> `innerHTML` memasang HTML itu ke `<ul id="daftar-produk">`.
- **Kenapa `innerHTML` perlu `map` dulu?** `innerHTML` hanya menerima **satu string HTML** dan
  tidak bisa meloop array object. Tanpa `map`, array object diubah JS menjadi
  `[object Object],[object Object]`.
- **Kenapa perlu `.join("")`?** Kalau array string langsung dipaksa menjadi string, JS memberi
  **koma** di antara elemen: `<li>..</li>,<li>..</li>`. `.join("")` menggabung tanpa pemisah.
- **Kenapa `buatKartuProduk` dipanggil tanpa `()`?** Yang dikirim ke `map` adalah **referensi
  fungsinya**, lalu `map` sendiri yang memanggilnya untuk tiap elemen dengan argumen
  `(elemen, index, array)`. `buatKartuProduk` hanya memakai argumen pertama (`produk`). Kalau
  ditulis `buatKartuProduk()`, fungsi langsung jalan tanpa produk dan hasilnya yang masuk ke
  `map`.
- **Catatan struktur:** di kode akhir, `daftarProdukList` dideklarasikan global di baris 38.
  Ini jalan karena `<script>` ada di akhir `<body>`, tetapi function jadi bergantung variabel
  global. Lebih rapi kalau `querySelector` dilakukan di dalam function.
- **Cara lain:** ambil elemen di dalam function + gabung string pakai loop.

  ```js
  function renderDaftarProduk(daftar) {
    const wadah = document.querySelector("#daftar-produk");
    let html = "";

    for (const produk of daftar) {
      html += buatKartuProduk(produk);
    }

    wadah.innerHTML = html;
  }
  ```

  Alternatif lain: `createElement("li")` + `append` untuk tiap produk (lebih eksplisit, lebih
  aman untuk teks dari input user).

### 11.3 `renderRingkasan(daftar)` — loop + `filter`, bukan `map`

```js
function renderRingkasan(daftar) {
  const ringkasan = document.querySelector("#ringkasan");
  let totalStok = 0;

  for (const produk of daftar) {
    totalStok += produk.stok;
  }

  const stokHabis = daftar.filter((p) => p.stok === 0);

  ringkasan.textContent = `Total produk: ${daftar.length} | Total stok: ${totalStok} | Stok habis: ${stokHabis.length}`;
}
```

- **Alur:** loop `for...of` menjumlahkan semua `stok` -> `filter` menyaring produk yang
  `stok === 0` -> `.length` menghitung hasil saringan -> `textContent` menulis ringkasan
  (teks biasa, bukan HTML).
- **Kenapa `map` salah di sini?** `map` mempertahankan semua elemen dan mengubah bentuknya.
  `daftar.map((p) => p.stok === 0)` menghasilkan `[false, true, false, false]` (panjang 4),
  jadi `.length`-nya 4 = jumlah semua produk. `filter` hanya menyisakan yang lolos ->
  `[produk Keyboard]` -> `.length` = 1. Untuk `[]`, `filter` menghasilkan `[]` -> 0.
- **Catatan tampilan `0 | 0 | 0` di halaman:** tes memanggil `renderRingkasan(daftarProduk)`
  lalu `renderRingkasan([])` paling akhir, jadi teks di `#ringkasan` tertimpa hasil array
  kosong. Itu normal dan justru bukti kasus array kosong benar.
- **Cara lain:** `reduce` untuk total stok.

  ```js
  function renderRingkasan(daftar) {
    const totalStok = daftar.reduce((total, p) => total + p.stok, 0);
    const stokHabis = daftar.filter((p) => p.stok === 0).length;

    document.querySelector("#ringkasan").textContent =
      `Total produk: ${daftar.length} | Total stok: ${totalStok} | Stok habis: ${stokHabis}`;
  }
  ```

### 11.4 `tandaiStokHabis(daftar)` — data object vs elemen DOM

```js
function tandaiStokHabis(daftar) {
  daftar.forEach((d) => {
    if (d.stok === 0) {
      const kartu = document.querySelector(
        `#daftar-produk li[data-id="${d.id}"]`,
      );
      kartu.classList.add("habis");
    }
  });
}
```

- **Alur:** `forEach` membaca tiap data produk -> kalau `stok === 0`, cari kartu `<li>` yang
  sesuai `data-id` produk di dalam `#daftar-produk` -> tambah class `habis` ke elemen itu.
- **Kesalahan awal 1:** `d.dataset.id.classList.add("habis")` -> `d` adalah object data, bukan
  elemen HTML; object data tidak punya `dataset` maupun `classList`. Error:
  `Cannot read properties of undefined (reading 'id')`.
- **Kesalahan awal 2:** `document.querySelector(".kartu")` -> selalu mengambil **kartu pertama**
  (Mouse Wireless, `data-id="1"`), jadi yang ditandai kartu yang salah.
- **Selektor `#daftar-produk li[data-id="${d.id}"]`:**
  - `#daftar-produk` = elemen ber-id `daftar-produk`;
  - `li` = tag `<li>` (menulis tag langsung di selektor memang boleh);
  - `[data-id="2"]` = **attribute selector** CSS: elemen yang atribut `data-id`-nya bernilai `2`.
- **`dataset`:** properti JS di elemen HTML untuk membaca/menulis atribut `data-*`.
  `kartu.dataset.id` setara dengan `kartu.getAttribute("data-id")`. Di `querySelector` yang
  dipakai adalah selektor atribut CSS `[data-id="..."]`, bukan `dataset`.
- **Cara lain:** ambil semua kartu sekaligus lalu cocokkan lewat `dataset.id`.

  ```js
  function tandaiStokHabis(daftar) {
    const semuaKartu = document.querySelectorAll("#daftar-produk li.kartu");

    semuaKartu.forEach((kartu) => {
      const produk = daftar.find((d) => d.id === Number(kartu.dataset.id));
      if (produk && produk.stok === 0) {
        kartu.classList.add("habis");
      }
    });
  }
  ```

  Perhatikan `Number(kartu.dataset.id)` karena `dataset.id` selalu berupa string (`"2"`),
  sedangkan `d.id` berupa number (`2`).

### 11.5 `renderPencarian(daftar, kataKunci)` — filter "mengandung" lalu render ulang

```js
function renderPencarian(daftar, kataKunci) {
  const validasi = daftar.filter((produk) =>
    produk.nama.toLowerCase().includes(kataKunci.toLowerCase()),
  );
  daftarProdukList.innerHTML = validasi.map(buatKartuProduk).join("");
}
```

- **Alur:** `filter` memilih produk yang nama (lowercase) **mengandung** kata kunci
  (lowercase) -> array hasil filter di-render ulang dengan `map(buatKartuProduk).join("")` ->
  `innerHTML` mengganti isi `#daftar-produk` dengan hasil pencarian.
- **Kenapa `.includes()` bukan `===`?** Tugas minta "mengandung", bukan "sama persis".
  Contoh `'a'` harus cocok dengan `"keyboard mekanik"` dan `"laptop stand"`; dengan `===`
  tidak ada nama yang sama persis dengan `'a'`.
- **Kenapa `toLowerCase()` di dua sisi?** Supaya `'MONITOR'` cocok dengan `"Monitor 24 Inch"`.
- **Kenapa data asli tidak berubah?** `filter` membuat array baru; yang diubah hanya DOM
  `#daftar-produk`.
- **Saran nama:** `validasi` lebih jelas diganti `hasilFilter` / `produkCocok` karena isinya
  array produk, bukan hasil true/false.
- **Cara lain:** pakai ulang function render yang sudah ada.

  ```js
  function renderPencarian(daftar, kataKunci) {
    const cari = kataKunci.toLowerCase();
    const hasilFilter = daftar.filter((produk) =>
      produk.nama.toLowerCase().includes(cari),
    );
    renderDaftarProduk(hasilFilter);
  }
  ```

  Alternatif pengganti `.includes(...)`: `.indexOf(...) !== -1`, hasilnya sama.

### 11.6 Ringkasan alternatif per tugas

| Tugas | Pendekatan sekarang | Alternatif |
|---|---|---|
| `buatKartuProduk` | template literal multi-baris | template literal satu baris |
| `renderDaftarProduk` | `map(buatKartuProduk).join("")` + `innerHTML` | loop `+=` string; `createElement` + `append` |
| `renderRingkasan` | `for...of` akumulator + `filter().length` | `reduce` untuk total stok; `reduce` untuk hitung stok habis |
| `tandaiStokHabis` | `querySelector` per produk + `data-id` | `querySelectorAll` + `dataset.id` + `find` produk |
| `renderPencarian` | `filter` + `includes` + `map/join` | panggil ulang `renderDaftarProduk(hasilFilter)`; `indexOf !== -1` |
