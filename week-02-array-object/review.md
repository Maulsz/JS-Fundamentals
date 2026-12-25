# Week 02 — Review & Evaluasi Diri

Jangan isi checklist sebelum kamu benar-benar bisa menjelaskan tanpa membuka materi.

## 1. Ceklis Konsep

- [ ] Saya bisa mengakses dan mengubah data bersarang (nested object, array of objects).
- [ ] Saya tahu array/object disimpan sebagai referensi, dan cara menyalinnya dengan spread.
- [ ] Saya bisa memilih `map`, `filter`, atau `find` sesuai kebutuhan.
- [ ] Saya bisa menjelaskan kenapa callback `{ ... }` butuh `return`.
- [ ] Saya bisa memakai `some` dan `every`, termasuk tahu hasilnya pada array kosong.
- [ ] Saya bisa memakai destructuring object, nested object, array, dan parameter function.
- [ ] Saya bisa memakai spread untuk menyalin/menggabungkan tanpa mengubah data asli.
- [ ] Saya bisa memakai rest parameter dan membedakannya dengan spread.
- [ ] Saya bisa memakai `Set` untuk membuang duplikat.

## 2. Laporkan Hasil Latihan

Jalankan ketiga file dan catat ringkasannya:

| File | Wajib lulus | Bonus lulus | Catatan |
|---|---|---|---|
| `practices/day-04-practice.js` | ... / 14 | ... / 2 | |
| `practices/day-05-practice.js` | ... / 16 | ... / 2 | |
| `practices/day-06-practice.js` | ... / 26 | ... / 3 | |

## 3. Pertanyaan Pemahaman (jawab tanpa buka materi)

1. Apa bedanya hasil `map()` dengan hasil `filter()`? Beri contoh bentuk datanya.
2. Kapan kamu memilih `find()` daripada `filter()`?
3. Kenapa `const hasil = produk.map((p) => { p.harga * 2; });` menghasilkan array berisi `undefined`?
4. Apa yang terjadi pada `produk` asli setelah `produk.map(...)`? Bagaimana dengan `produk.find(...).stok = 0`?
5. Apa bedanya `[...arr]` dengan `arr`? Kapan itu penting?
6. Apa bedanya spread dan rest walaupun tulisannya sama `...`?
7. Kenapa `[].every((x) => x > 0)` menghasilkan `true`? Apa dampaknya untuk validasi?
8. Tulis satu baris untuk mengubah `[3, 1, 3, 2, 1]` menjadi `[3, 1, 2]`.

## 4. Tantangan Tanpa Panduan

Buat file baru `week-02-array-object/tantangan.js`, pakai data ini:

```js
const stokGudang = [
  { kode: 'BRG-01', nama: 'Kabel HDMI', kategori: 'Elektronik', harga: 45000, stok: 14 },
  { kode: 'BRG-02', nama: 'Mouse Pad', kategori: 'Aksesoris', harga: 30000, stok: 0 },
  { kode: 'BRG-03', nama: 'Charger 65W', kategori: 'Elektronik', harga: 185000, stok: 6 },
  { kode: 'BRG-04', nama: 'Kabel USB-C', kategori: 'Elektronik', harga: 35000, stok: 25 },
  { kode: 'BRG-05', nama: 'Stand Laptop', kategori: 'Aksesoris', harga: 120000, stok: 3 },
  { kode: 'BRG-06', nama: 'Mouse Wireless', kategori: 'Aksesoris', harga: 95000, stok: 0 },
];
```

Buat function berikut dan uji sendiri hasilnya:

1. `namaHabis(daftar)` → array nama barang dengan `stok === 0`, urut seperti data.
   Hasil: `['Mouse Pad', 'Mouse Wireless']`
2. `totalNilaiKategori(daftar, kategori)` → jumlah `harga * stok` untuk barang berkategori itu.
   Hasil: `'Elektronik'` → `2615000`, `'Aksesoris'` → `360000`
3. `semuaKategoriAdaStok(daftar, kategori)` → `true` kalau semua barang kategori itu stoknya > 0.
   Hasil: `'Elektronik'` → `true`, `'Aksesoris'` → `false`
4. `cariBarang(daftar, kode)` → object barang atau `undefined`.
   Hasil: `'BRG-03'` → object Charger 65W, `'BRG-99'` → `undefined`
5. `tambahStokSalinan(daftar, kode, tambahan)` → **array baru** berisi semua barang, dengan stok
   barang ber-`kode` ditambah `tambahan`. Array dan object asli tidak boleh berubah. Kalau kode
   tidak ada, kembalikan salinan array tanpa perubahan.
   Hasil: `tambahStokSalinan(stokGudang, 'BRG-01', 6)[0].stok` → `20`, `stokGudang[0].stok` tetap `14`
6. `kategoriUnik(daftar)` → array nama kategori unik sesuai kemunculan pertama.
   Hasil: `['Elektronik', 'Aksesoris']`

Fokus tantangan ini: menggabungkan `map`/`filter`/`find`/`every`/spread tanpa bantuan AI.
Setelah selesai, minta mentor memeriksa: "Cek tantangan Week 02 gw".

## 5. Refleksi

| Materi | Sudah paham? (Y/T) | Bagian yang masih bingung |
|---|---|---|
| Array, object, nested, array of objects | | |
| Referensi vs salinan (spread) | | |
| `map`, `filter`, `find` | | |
| `some`, `every` | | |
| Destructuring | | |
| Spread & rest | | |
| `Set` | | |

Setelah semua "Sudah paham" terisi Y dan mentor sudah menguji pemahamanmu, baru centang Week 02
di `README.md`.

## 6. Jawaban Pertanyaan Pemahaman & Koreksi

Berikut jawabanmu untuk 8 pertanyaan di bagian 3, beserta penilaian dan penjelasannya.

### 6.1 Pertanyaan 1 — Bedanya hasil `map()` dan `filter()`

**Jawabanmu:** "map membuat array baru, filter menyaring elmen sesuai kondisi"

**Status: sebagian benar.**

- **Yang sudah benar:** `map()` dan `filter()` sama-sama membuat array baru dan tidak mengubah
  array asli.
- **Yang perlu dilengkapi:** bedanya ada di **isi dan panjang hasil**.
  - `map()` mengubah **setiap** elemen menjadi bentuk lain; panjang hasil **selalu sama** dengan
    panjang asli. Contoh: `daftarProduk.map((p) => p.nama)` → 5 string nama produk.
  - `filter()` hanya mengambil elemen yang **lolos kondisi**; elemennya tetap seperti aslinya
    (tidak diubah bentuknya), dan panjang hasil bisa `0` sampai sepanjang asli. Contoh:
    `daftarProduk.filter((p) => p.stok === 0)` → array berisi object Monitor saja (1 elemen).

### 6.2 Pertanyaan 2 — Kapan memilih `find()` daripada `filter()`?

**Jawabanmu:** "find itu untuk lebih spesifik jadi tergantung case nya sama dengan filter/map"

**Status: belum tepat (terlalu umum).**

- `find()` mengembalikan **satu elemen pertama** yang cocok, atau `undefined` kalau tidak ada.
  Hasilnya bukan array.
- `filter()` mengembalikan **array baru berisi semua elemen** yang cocok; kalau tidak ada
  hasilnya `[]`.
- Pilih `find()` ketika cukup butuh **satu data** (misalnya mencari transaksi berdasarkan `id`
  unik: `cariTransaksi(daftar, 'TRX-004')`). Pilih `filter()` ketika butuh **semua data yang
  cocok** (misalnya semua transaksi berstatus `'selesai'`).

### 6.3 Pertanyaan 3 — Kenapa callback `{ p.harga * 2; }` menghasilkan `undefined`?

**Jawabanmu:** "karena belum di return, bisa begitu tapi kurawal nya hapus sama titik koma dalam
koma nya"

**Status: benar.**

- Arrow function yang memakai `{ }` punya **body blok**, sehingga hasil harus dikembalikan
  eksplisit dengan `return`. Tanpa `return`, callback menghasilkan `undefined`, dan `map`
  menyusun `[undefined, undefined, ...]`.
- Perbaikan yang kamu sebut juga benar: hapus `{ }` dan titik koma di dalamnya menjadi
  `(p) => p.harga * 2` — arrow singkat tanpa `{ }` otomatis mengembalikan nilai ekspresi.
  Alternatif lain: pertahankan `{ }` lalu tambahkan `return p.harga * 2;`.

### 6.4 Pertanyaan 4 — Apakah `produk` asli berubah setelah `map` / `find(...).stok = 0`?

**Jawabanmu:** "kalau produk.map() itu produk asli bakal aman ajah karena map membuat array baru,
kalau find seingatku sama aja kalau gak salah"

**Status: sebagian benar.**

- **`map()`:** benar, `map()` membuat array baru sehingga array `produk` asli tidak berubah
  strukturnya. Catatan: callback `map` tetap bisa mengubah object di dalam elemen kalau kamu
  menulis misalnya `p.stok = 0`; `map` sendiri hanya menjamin array barunya baru.
- **`find()`:** perlu dikoreksi. `find()` mengembalikan **referensi object asli** di dalam array,
  bukan salinan. Jadi `produk.find((p) => p.id === 1).stok = 0` akan **mengubah** `produk[0].stok`
  menjadi `0`. Jika hanya membaca propertinya, data tidak berubah.

### 6.5 Pertanyaan 5 — Bedanya `[...arr]` dengan `arr`

**Jawabanmu:** "...arr adalah saliann dari arr. ...arr itu di pake saat kita mau membuat array
baru tanpa mengubah array aslinya"

**Status: benar (dengan catatan).**

- `[...arr]` membuat **array baru** (salinan dangkal / *shallow copy*) dengan referensi berbeda
  dari `arr`. Menambah/menghapus elemen di salinan tidak memengaruhi `arr`.
- `arr` hanyalah variabel yang menunjuk ke array yang sama; `const salinan = arr` bukan salinan,
  melainkan dua nama untuk array yang sama.
- Catatan: `...arr` harus berada di dalam array literal (`[...arr]`) atau pemanggilan function;
  berdiri sendiri bukan salinan. Salinan ini hanya satu level — object/array bersarang di dalamnya
  masih berbagi referensi.

### 6.6 Pertanyaan 6 — Bedanya spread dan rest

**Jawabanmu:** "kalau gampang nya sih yang gw tangkep, intinya rest tuh di taruh di param aja
pokknya"

**Status: sebagian benar.**

- **Rest** mengumpulkan sisa nilai menjadi array. Bisa di parameter function
  (`function jumlahkan(...angka)`) dan di destructuring
  (`const [kepala, ...ekor] = arr`, `const { a, ...sisa } = obj`). Posisinya harus paling akhir.
- **Spread** membuka isi array/object untuk disebar ke wadah baru atau ke argument function:
  `[...arr]`, `{ ...obj }`, `Math.max(...angka)`.
- Cara mengingat: `...` di sisi **kiri** (parameter / destructuring) → **rest**; `...` di dalam
  array/object literal atau saat memanggil function → **spread**. Jadi rest tidak hanya di
  parameter.

### 6.7 Pertanyaan 7 — Kenapa `[].every((x) => x > 0)` menghasilkan `true`?

**Jawabanmu:** "itu tuh katanya dianggap bener karena tidak ada elemen yang melanggar, kurang
tau juga sih"

**Status: sebagian benar (sebabnya benar, dampaknya belum dijawab).**

- Benar: `every` bernilai `true` kalau **tidak ada** elemen yang gagal kondisi. Pada array kosong,
  tidak ada elemen yang bisa melanggar, sehingga hasilnya `true` (istilahnya *vacuously true*).
  Sebaliknya `[].some(...)` selalu `false`.
- Dampak untuk validasi: kode seperti `daftar.every((x) => x.stok > 0)` akan menganggap data
  kosong "valid" padahal tidak ada data untuk diperiksa. Kalau validasi butuh minimal satu data,
  gabungkan dengan pengecekan panjang, misalnya `daftar.length > 0 && daftar.every(...)`.

### 6.8 Pertanyaan 8 — Ubah `[3, 1, 3, 2, 1]` menjadi `[3, 1, 2]`

**Jawabanmu:**

```js
const angka = [3, 1, 3, 2, 1];
const ubah = [...new Set(angka)];
```

**Status: logika benar, tapi belum ditulis dalam satu baris sesuai permintaan.**

- `new Set(angka)` membuang duplikat berdasarkan nilai dan mempertahankan urutan kemunculan
  pertama → Set `{ 3, 1, 2 }`.
- Spread `[...]` mengubah Set menjadi array biasa → `[3, 1, 2]`.
- Bentuk satu baris yang diminta misalnya
  `const ubah = [...new Set([3, 1, 3, 2, 1])];` atau langsung `[...new Set(angka)]`.

**Pertanyaan tambahanmu:** boleh tidak pakai spread atau tanpa kurung siku?

- **Tanpa spread, pakai `new Set(angka)` saja:** hasilnya objek `Set`, bukan array.
  `Array.isArray(new Set(angka))` → `false`; tampil di console sebagai `Set(3) { 3, 1, 2 }`.
  Ia tidak punya method array seperti `map`/`filter`, dan tidak lolos pengecekan array.
- **Pakai kurung siku tanpa spread (`[new Set(angka)]`):** hasilnya array berisi **satu elemen**
  berupa Set: `[Set(3) { 3, 1, 2 }]`, bukan `[3, 1, 2]`.
- **Tanpa kurung siku tapi tetap jadi array:** bisa memakai `Array.from(new Set(angka))` yang
  langsung mengembalikan array `[3, 1, 2]`. Ini alternatif yang benar, meskipun di materi ini
  pola yang diajarkan adalah `[...new Set(angka)]`.
- Jadi: untuk mengubah Set menjadi array, isinya harus "dibuka" dulu — dengan spread di dalam
  `[ ]`, atau dengan `Array.from`.

## 7. Tantangan Week 02 — Alur, Logic & Tanya Jawab

File: `week-02-array-object/tantangan.js`. Semua pengujian **15/15 lulus**.

### 7.1 `namaHabis(daftar)`

```js
function namaHabis(daftar) {
  const daftarHabis = daftar.filter((d) => d.stok === 0).map((d) => d.nama);

  return daftarHabis;
}
```

- **Alur:** `filter` memilih barang yang `stok === 0` (hasilnya masih array object: Mouse Pad,
  Mouse Wireless) -> `map` mengubah tiap object terpilih menjadi `nama` (string) -> return.
  Hasil: `['Mouse Pad', 'Mouse Wireless']`; untuk `[]` hasilnya `[]`.
- **Kenapa tidak satu method saja?** Karena ada dua pekerjaan berbeda:
  - `filter` saja -> hasilnya array object `{ nama: 'Mouse Pad', ... }`, bukan string nama.
  - `map` saja -> mengambil nama **semua** 6 barang, termasuk yang stoknya bukan 0.
- **Contoh lain:**

```js
const angka = [1, 2, 3, 4];
console.log(angka.filter((n) => n % 2 === 0).map((n) => n * 10)); // [20, 40]
```

### 7.2 `totalNilaiKategori(daftar, kategori)`

```js
function totalNilaiKategori(daftar, kategori) {
  let total = 0;
  const nilaiKategori = daftar
    .filter((d) => d.kategori === kategori)
    .map((d) => (total += d.harga * d.stok));
  return total;
}
```

- **Alur:** `filter` mengambil barang berkategori itu -> `map` berjalan untuk tiap barang
  hasil filter dan menambahkan `harga * stok` ke `total` -> setelah `map` selesai, `return total`.
  - `'Elektronik'`: 45.000×14 + 185.000×6 + 35.000×25 = 630.000 + 1.110.000 + 875.000 =
    **2.615.000**.
  - `'Aksesoris'`: 30.000×0 + 120.000×3 + 95.000×0 = **360.000**.
- **Catatan gaya:** kode ini jalan karena `map` mengeksekusi callback untuk setiap elemen
  secara berurutan. Tapi `map` dipakai untuk **efek samping** (`total += ...`), dan array
  `nilaiKategori` (berisi total bertahap) tidak dipakai. Tujuan `map` adalah mengembalikan
  array hasil transformasi; untuk menjumlahkan lebih pas pakai akumulator loop / `forEach` /
  `reduce`.
- **Alternatif 1 — filter lalu loop akumulator:**

```js
function totalNilaiKategori(daftar, kategori) {
  const barangKategori = daftar.filter((d) => d.kategori === kategori);
  let total = 0;

  for (const barang of barangKategori) {
    total += barang.harga * barang.stok;
  }

  return total;
}
```

- **Alternatif 2 — `reduce` (di luar materi inti, opsional):**

```js
function totalNilaiKategori(daftar, kategori) {
  return daftar
    .filter((d) => d.kategori === kategori)
    .reduce((total, d) => total + d.harga * d.stok, 0);
}
```

`reduce` meringkas array menjadi satu nilai; `0` di akhir adalah nilai awal akumulator.
Contoh kecil: `[1, 2, 3].reduce((a, b) => a + b, 0)` -> `6`.

### 7.3 `semuaKategoriAdaStok(daftar, kategori)`

```js
function semuaKategoriAdaStok(daftar, kategori) {
  const daftarKategori = daftar.filter((d) => d.kategori === kategori);
  const cekStok = daftarKategori.every((d) => d.stok > 0);

  return cekStok;
}
```

- **Alur:** saring barang kategori itu -> `every` mengecek **semua** barang apakah `d.stok > 0`
  -> `true` hanya kalau semuanya > 0; kalau ada satu saja yang 0 -> `false`.
- `'Elektronik'` (14, 6, 25) -> `true`; `'Aksesoris'` (0, 3, 0) -> `false`.
- **Contoh lain:** `[2, 5, 3].every((n) => n > 0)` -> `true`;
  `[2, 0, 3].every((n) => n > 0)` -> `false`.
- Catatan: untuk kategori yang tidak ada di data, hasil filter `[]` dan `[].every(...)` -> `true`.

### 7.4 `cariBarang(daftar, kode)`

```js
function cariBarang(daftar, kode) {
  return daftar.find((d) => d.kode === kode);
}
```

- **Alur:** `find` memeriksa barang dari depan dan berhenti di barang pertama yang
  `d.kode === kode` -> mengembalikan object barang itu (referensi asli); kalau tidak ada
  -> `undefined`.
- **Contoh lain:**

```js
const barang = [{ kode: 'A' }, { kode: 'B' }];
console.log(barang.find((b) => b.kode === 'B')); // { kode: 'B' }
console.log(barang.find((b) => b.kode === 'Z')); // undefined
```

### 7.5 `tambahStokSalinan(daftar, kode, tambahan)`

```js
function tambahStokSalinan(daftar, kode, tambahan) {
  return daftar.map((barang) => {
    if (barang.kode === kode) {
      return { ...barang, stok: barang.stok + tambahan };
    } else {
      return { ...barang };
    }
  });
}
```

- **Alur:** `map` berjalan untuk setiap barang di `daftar`:
  - kalau `barang.kode === kode` -> buat object **baru** berisi salinan semua properti
    `barang`, lalu timpa `stok` dengan `barang.stok + tambahan`;
  - kalau tidak cocok -> buat salinan object `{ ...barang }` tanpa perubahan.
  Hasil akhirnya array baru panjang 6; array asli dan object asli tidak berubah karena tiap
  elemen baru adalah object baru (referensi berbeda).
- Jejak `tambahStokSalinan(stokGudang, 'BRG-01', 6)`:
  - BRG-01 cocok -> `{ ...BRG-01, stok: 14 + 6 }` -> `stok: 20`;
  - BRG-02 s.d. BRG-06 -> salinan object apa adanya;
  - `stokGudang[0].stok` tetap `14`; array hasil `!== stokGudang`.
- Kalau `kode` tidak ada, semua barang masuk cabang `else` -> array baru berisi salinan semua
  barang tanpa perubahan (tetap panjang 6).
- **Pertanyaanmu:** kenapa `barang` bisa di-spread padahal di `map` dia sudah mewakili tiap
  elemen?
  - `map` memanggil callback untuk tiap elemen array; parameter `barang` adalah **satu
    object** barang (mis. `{ kode: 'BRG-01', nama: 'Kabel HDMI', ... }`).
  - Spread pada **object literal** `{ ...barang }` membuka semua pasangan `key: value` milik
    object itu lalu menyalinnya ke object baru. Ini bukan "memecah array" — yang dibuka adalah
    properti object.
  - Jadi `map` yang memecah array menjadi elemen satu per satu, lalu `{ ...barang }` yang
    menyalin properti object elemen tersebut.
- **Contoh lain:**

```js
const user = { nama: 'Rina', umur: 17 };
const userBaru = { ...user, umur: 18 };

console.log(userBaru); // { nama: 'Rina', umur: 18 }
console.log(user);     // { nama: 'Rina', umur: 17 } (asli tidak berubah)
```

### 7.6 `kategoriUnik(daftar)`

```js
function kategoriUnik(daftar) {
  const kategoriDaftar = daftar.map((d) => d.kategori);
  const kategoriUnik = [...new Set(kategoriDaftar)];

  return kategoriUnik;
}
```

- **Alur:** `map` mengambil `kategori` tiap barang -> `['Elektronik', 'Aksesoris',
  'Elektronik', 'Elektronik', 'Aksesoris', 'Aksesoris']` -> `Set` membuang nilai duplikat dan
  mempertahankan urutan kemunculan pertama -> `{ 'Elektronik', 'Aksesoris' }` -> spread `[...]`
  mengubah Set menjadi array `['Elektronik', 'Aksesoris']`.
- **Contoh lain:** `[...new Set(['a', 'b', 'a', 'c'])]` -> `['a', 'b', 'c']`.

### 7.7 Ringkasan method yang dipakai

| Kebutuhan | Method |
|---|---|
| Memilih data yang lolos syarat | `filter()` |
| Mengubah tiap elemen jadi bentuk lain | `map()` |
| Mengambil satu elemen pertama yang cocok | `find()` |
| Mengecek semua elemen memenuhi syarat | `every()` |
| Mengurangi banyak nilai menjadi satu nilai | `reduce()` (opsional) |
| Menghapus duplikat | `Set` + spread `[...new Set(...)]` |
| Menyalin/menggabung tanpa mengubah data asli | spread array `[...]` / object `{ ... }` |

## 8. Latihan Ulang Pemahaman: Chaining & Referensi Object

Setelah membaca bagian 6 dan 7, mentor mengecek 3 hal. Berikut jawabanmu, penilaian, dan
penjelasan ulangnya.

### 8.1 Chaining `filter().map()`

**Pertanyaan:** apa hasil `[1, 2, 3, 4].filter((n) => n > 2).map((n) => n * 2)`?

**Jawabanmu:** "yang filter itu hasilnya `[3, 4]`, yang map hasilnya `[2, 4, 6, 8]`."

**Status: belum tepat.**

- Hasil `filter` sudah benar: `[3, 4]`.
- Hasil `map` yang kamu sebut `[2, 4, 6, 8]` itu hasil kalau `map` dijalankan pada array **awal**
  `[1, 2, 3, 4]`. Padahal karena method dirantai, `map` menerima **hasil `filter`**, bukan
  array awal.
- Urutan eksekusi chaining: kiri ke kanan. Hasil method pertama menjadi input method berikutnya.

| Tahap | Proses | Hasil |
|---|---|---|
| Awal | array | `[1, 2, 3, 4]` |
| `filter((n) => n > 2)` | ambil yang > 2 | `[3, 4]` |
| `.map((n) => n * 2)` | kalikan **tiap isi `[3, 4]`** dengan 2 | `[6, 8]` |

Jadi hasil akhirnya **`[6, 8]`**.

Contoh lain: `[1, 2, 3, 4, 5].filter((n) => n % 2 === 1)` -> `[1, 3, 5]`; kalau diteruskan
`.map((n) => n * 10)` -> `[10, 30, 50]`.

### 8.2 `find` vs `filter`

**Pertanyaan:** untuk `[1, 2, 3, 4]` dengan kondisi `n > 2`, hasil `find` dan `filter`?

**Jawabanmu:** `find = 3`, `filter = [3, 4]`.

**Status: benar.** `find` mengembalikan satu elemen pertama yang cocok (angka `3`), sedangkan
`filter` mengembalikan array semua yang cocok (`[3, 4]`).

### 8.3 Kenapa `find` bisa mengubah object asli, sedangkan spread tidak?

**Pertanyaan:** kenapa di `tambahStokSalinan` data asli tidak berubah?

**Jawabanmu:** "intinya find mengembalikan referensi object asli sedangkan spread membuat objek
baru dah tapi masih kurang paham sih gw."

**Status: konsep benar, pemahaman masih perlu diperkuat.**

Analogi: object itu seperti **rumah**, sedangkan variabel/referensi itu **alamat rumah**.

- `const b = a` atau `find(...)` hanya menyalin **alamat** yang sama. Mengubah isi lewat alamat
  itu sama dengan mengubah rumah aslinya.
- `{ ...a }` membangun **rumah baru** dengan isi yang sama. Mengubah rumah baru tidak
  mengubah rumah asli.

Contoh 1 — referensi yang sama:

```js
const asli = { stok: 14 };

const alamatSama = asli; // bukan salinan, menunjuk object yang sama
alamatSama.stok = 20;

console.log(asli.stok); // 20 (object aslinya ikut berubah)
```

Contoh 2 — object baru hasil spread:

```js
const asli = { stok: 14 };

const salinan = { ...asli }; // object baru
salinan.stok = 99;

console.log(asli.stok); // 14 (object asli tidak berubah)
```

Cek dengan `===` (membandingkan referensi):

```js
const barang = [{ nama: 'A', stok: 14 }];
const ketemu = barang.find((b) => b.nama === 'A');

console.log(ketemu === barang[0]);      // true  -> object yang sama
console.log({ ...barang[0] } === barang[0]); // false -> object baru
```

Kembali ke `tambahStokSalinan`:

- `map` membuat **array baru**.
- Di dalam callback, `{ ...barang, stok: ... }` dan `{ ...barang }` membuat **object baru**
  untuk setiap elemen.
- Karena tiap object hasil adalah object baru, mengubah `stok` di hasil tidak menyentuh
  `stokGudang` asli. `stokGudang[0].stok` tetap `14`.

Catatan penting: `const daftarSalin = [...daftar]` saja **belum cukup**, karena itu hanya
menyalin array-nya; object di dalamnya masih referensi yang sama:

```js
const arrBaru = [...barang];
console.log(arrBaru[0] === barang[0]); // true -> object di dalamnya masih sama
```

### 8.4 Jawaban Cek Pemahaman Lanjutan & Koreksi

1. **`[1, 2, 3, 4, 5].filter((n) => n % 2 === 1).map((n) => n * 10)`**
   - **Jawabanmu:** "20, 40" → **belum tepat**.
   - **Yang benar:** `[10, 30, 50]`.
   - **Kenapa:** `n % 2 === 1` memilih angka **ganjil** (sisa bagi 2 = 1), bukan genap.
     Jejak:
     - `1 % 2 = 1` → lolos
     - `2 % 2 = 0` → buang
     - `3 % 2 = 1` → lolos
     - `4 % 2 = 0` → buang
     - `5 % 2 = 1` → lolos
     Hasil filter: `[1, 3, 5]` → `.map((n) => n * 10)` → `[10, 30, 50]`.
     Angka `[20, 40]` itu hasil kalau yang dipakai `n % 2 === 0` (genap: `[2, 4]`) lalu dikali 10.

2. **`const a = { stok: 5 }; const b = a; b.stok = 99; console.log(a.stok);`**
   - **Jawabanmu:** "99, karena `b = a`, berarti data di a dan b itu sama" → **benar**.
   - `b = a` menyalin **referensi** (alamat object), bukan membuat object baru. Keduanya menunjuk
     object yang sama, jadi mengubah lewat `b` mengubah `a` juga.

3. **`const a = { stok: 5 }; const b = { ...a }; b.stok = 99; console.log(a.stok);`**
   - **Jawabanmu:** "5, karena `b` di-spread dari `a` (buat salinan object)" → **benar**.
   - `{ ...a }` membuat **object baru** dengan properti disalin dari `a`. `b` dan `a` adalah dua
     object berbeda, jadi perubahan pada `b` tidak memengaruhi `a`.

**Cek terakhir setelah koreksi:**

**Pertanyaan:** hasil `[1, 2, 3, 4, 5].filter((n) => n % 2 === 1).map((n) => n * 10)`?

**Jawabanmu:** "10, 30, 50. ya di filter dlu yang lolos kondisi sisa bagi 2 dapet 1, lalu yang lolos di masukin ke map dan di kali 10."

**Status: benar.** Langkahnya sudah tepat: `filter` menyaring angka ganjil (`[1, 3, 5]`), lalu
`map` mengubah tiap elemen hasil filter menjadi `n * 10` (`[10, 30, 50]`).

### 8.5 Cek Pemahaman Awal (5 Pertanyaan Spontan) & Penjelasan Ulang

Sebelum cek 3 pertanyaan di 8.1–8.4, mentor mengajukan 5 pertanyaan singkat. Berikut jawaban
spontanmu, status, penjelasan ulang, dan contoh kecilnya.

#### 8.5.1 Bedanya hasil `map()` dan `filter()` (bentuk hasil & panjangnya)

**Jawabanmu:** "intinya map tuh lebih cocok kalau mau buat array baru sesuai sikon lah"

**Status: belum lengkap.**

- `map()` mengubah **setiap** elemen menjadi bentuk lain. Hasil selalu array baru dengan
  **panjang sama** dengan array asli.
- `filter()` memilih elemen yang **lolos kondisi** saja. Hasil array baru dengan panjang
  **0 sampai sepanjang** array asli.
- Keduanya sama-sama membuat array baru; pembedanya adalah `map` mengubah semua elemen,
  sedangkan `filter` menyaring sebagian.

```js
[1, 2, 3].map((n) => n * 2);    // [2, 4, 6]  (3 masuk -> 3 keluar)
[1, 2, 3].filter((n) => n > 1); // [2, 3]     (3 masuk -> 2 keluar)
```

#### 8.5.2 Kapan pilih `find()` dan kapan `filter()`?

**Jawabanmu:** "find itu saat kita mau cari element yang spesifik"

**Status: sebagian benar.**

- `find()` mengembalikan **satu elemen pertama** yang cocok, atau `undefined` kalau tidak ada.
  Hasilnya bukan array.
- `filter()` mengembalikan **array berisi semua elemen** yang cocok; kalau tidak ada -> `[]`.
- Pakai `find()` kalau cukup butuh satu data (misalnya cari barang berdasarkan `kode` unik).
  Pakai `filter()` kalau butuh semua data yang cocok (misalnya semua barang berstok 0).

```js
const angka = [1, 2, 3, 4];
angka.find((n) => n > 2);   // 3      -> satu angka
angka.filter((n) => n > 2); // [3, 4] -> array
```

#### 8.5.3 Kenapa `find(...).stok = 0` bisa mengubah data asli, sedangkan `tambahStokSalinan` tidak?

**Jawabanmu:** "karena find itu mengakses array aslinya"

**Status: inti benar, penjelasan sudah diperkuat di 8.3.**

`find()` mengembalikan **referensi object asli** di dalam array, bukan salinan. Sebaliknya
`{ ...barang }` (spread object) membuat **object baru**. Detail analogi rumah/alamat dan
contoh `===` ada di bagian 8.3.

#### 8.5.4 Bedanya spread dan rest, padahal sama-sama `...`?

**Jawabanmu:** "rest itu untuk menampung nilai sisa kalau gak salah"

**Status: sebagian benar.**

- **Rest** = mengumpulkan sisa nilai menjadi array. Dipakai di parameter function atau
  destructuring, dan posisinya harus paling akhir.
  ```js
  function jumlah(...angka) {}        // angka = array semua argument
  const [kepala, ...ekor] = [1, 2, 3]; // ekor = [2, 3]
  ```
- **Spread** = membuka isi array/object untuk disebar ke wadah baru atau argument function.
  ```js
  const arr = [1, 2];
  [...arr, 3];                // [1, 2, 3]
  const userBaru = { ...user, umur: 18 }; // salin properti user, timpa umur
  ```
- Ingat posisi: `...` di sisi kiri (parameter/destructuring) -> **rest**; `...` di dalam
  array/object literal atau pemanggilan function -> **spread**.

#### 8.5.5 `[].every((n) => n > 0)` hasilnya apa, dan kenapa bisa bikin validasi salah?

**Jawabanmu:** "true, karena `[]` dihitung lolos kondisi sama si every"

**Status: benar untuk hasil dan sebab; dampaknya belum disebut.**

- Hasilnya memang `true` karena tidak ada elemen yang bisa melanggar kondisi (*vacuously true*).
  Sebaliknya `[].some(...)` selalu `false`.
- Dampak untuk validasi: kode seperti `daftar.every((b) => b.stok > 0)` akan dianggap **lolos**
  walaupun `daftar` kosong, sehingga seolah-olah semua barang punya stok padahal tidak ada
  barang sama sekali.
- Solusinya: cek panjang dulu, misalnya `daftar.length > 0 && daftar.every(...)`.

```js
const daftar = [];
daftar.every((b) => b.stok > 0); // true (padahal kosong)
```

**Status Week 02:** semua latihan dan tantangan lulus; pertanyaan review sudah dikoreksi dan
dipahami ulang; cek terakhir chaining `filter` → `map`, paritas ganjil/genap, serta referensi
object vs spread sudah benar. Progress Week 02 (Day 4–6 dan review) dicentang di `README.md`.
Checklist konsep & tabel refleksi di `review.md` bagian 1 dan 5 tetap diisi sendiri oleh siswa.
