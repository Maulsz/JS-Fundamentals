# Day 04 — Array, Object & Array of Objects

> Materi utama: **akses & ubah data** · Latihan: [../practices/day-04-practice.js](../practices/day-04-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Mengakses dan mengubah elemen array lewat index, `push`, `pop`.
- Mengakses, menambah, mengubah, dan menghapus properti object.
- Membaca nested object dan array of objects tanpa salah level.
- Mengulang array of objects dengan `for...of` dan menghitung nilai darinya.
- Menjelaskan kenapa `const` tidak membuat isi array/object kebal perubahan, dan bahaya menyalin
  array/object dengan `=`.

---

## 1. Array Secara Singkat

Array = daftar nilai berurutan. Index dimulai dari **0**.

```js
const hargaBarang = [12000, 85000, 450000];

console.log(hargaBarang[0]);     // 12000  (elemen pertama)
console.log(hargaBarang[2]);     // 450000 (elemen terakhir, index = length - 1)
console.log(hargaBarang.length); // 3

hargaBarang[1] = 90000;          // ubah elemen index 1
hargaBarang.push(275000);        // tambah di akhir
console.log(hargaBarang);        // [12000, 90000, 450000, 275000]

const diambil = hargaBarang.pop(); // ambil & hapus elemen terakhir
console.log(diambil);             // 275000
console.log(hargaBarang.length);  // 4
```

- `arr[index]` → baca atau ubah elemen.
- `arr.length` → jumlah elemen.
- `arr.push(nilai)` → tambah di akhir, mengembalikan panjang baru.
- `arr.pop()` → ambil & hapus elemen terakhir.
- Index yang tidak ada → `undefined` (bukan error).

---

## 2. Object

Object = kumpulan **properti** `key: value`.

```js
const produk = {
  id: 1,
  nama: 'Mouse Wireless',
  harga: 85000,
  stok: 12,
};

console.log(produk.nama);     // Mouse Wireless (dot notation)
console.log(produk['harga']); // 85000 (bracket notation)

produk.stok = 10;             // ubah nilai properti
produk.warna = 'hitam';       // tambah properti baru
delete produk.warna;          // hapus properti

console.log(produk); // { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 10 }
```

Bracket notation berguna kalau nama key ada di variabel:

```js
const produk = { nama: 'Mouse', harga: 85000 };
const kunci = 'harga';

console.log(produk[kunci]);  // 85000
console.log(produk.kunci);   // undefined  <- mencari properti bernama "kunci"
```

---

## 3. Nested Object & Array of Objects

Data nyata hampir selalu bertingkat: object di dalam object, atau array berisi object.

```js
const toko = {
  nama: 'Toko Maju',
  alamat: { kota: 'Bandung', kodePos: '40123' },
  produk: [
    { nama: 'Mouse', harga: 85000 },
    { nama: 'Keyboard', harga: 450000 },
  ],
};

console.log(toko.alamat.kota);     // Bandung
console.log(toko.produk[1].nama);  // Keyboard
console.log(toko.produk[0].harga); // 85000

toko.produk[0].harga = 90000; // ubah properti di object dalam array
console.log(toko.produk[0]);  // { nama: 'Mouse', harga: 90000 }
```

Cara membacanya: `toko.produk[0].harga` → ambil `produk` dari `toko` → ambil elemen index `0` →
ambil properti `harga`.

---

## 4. Mengulang Array of Objects

`for...of` membaca setiap elemen array satu per satu:

```js
const daftarProduk = [
  { nama: 'Mouse', harga: 85000, stok: 12 },
  { nama: 'Keyboard', harga: 450000, stok: 5 },
  { nama: 'Monitor', harga: 1750000, stok: 0 },
];

for (const produk of daftarProduk) {
  if (produk.stok === 0) {
    console.log(produk.nama + ' habis');
  } else {
    console.log(produk.nama + ': ' + produk.stok + ' pcs');
  }
}

let totalNilai = 0;
for (const produk of daftarProduk) {
  totalNilai = totalNilai + produk.harga * produk.stok;
}
console.log('Total nilai stok: ' + totalNilai); // 3270000
```

Di dalam loop, `produk` adalah object saat ini. Untuk mengubah datanya, ubah propertinya:
`produk.stok = produk.stok + 1`.

> `forEach` juga bisa, tapi `forEach` tidak bisa `return` nilai dan tidak bisa `break`.
> Untuk menjumlahkan atau menghentikan loop lebih awal, `for...of` lebih fleksibel.

---

## 5. Array & Object Disimpan sebagai Referensi

Kalau object/array di-assign ke variabel lain dengan `=`, yang disalin adalah **rujukan ke data yang
sama**, bukan datanya.

```js
const a = { nama: 'Mouse', stok: 5 };
const b = a; // b menunjuk object yang SAMA dengan a
b.stok = 9;
console.log(a.stok); // 9  <- a ikut berubah!

const x = [1, 2, 3];
const y = x;
y.push(4);
console.log(x); // [1, 2, 3, 4]
```

`const` hanya mencegah variabelnya di-assign ulang, bukan mencegah isinya diubah:

```js
const stok = [1, 2, 3];
stok.push(4);     // boleh
stok[0] = 10;     // boleh
// stok = [5, 6]; // ERROR: Assignment to constant variable
```

Cara menyalin array/object (spread) akan dibahas di Day 6.

---

## 6. Akses Aman ke Data Bersarang

Kalau data bertingkat mungkin tidak ada, pakai **optional chaining** `?.` supaya tidak error:

```js
const pelangganA = { nama: 'Rina', alamat: { kota: 'Bandung' } };
const pelangganB = { nama: 'Budi' };

console.log(pelangganA.alamat?.kota);   // Bandung
console.log(pelangganB.alamat?.kota);   // undefined (tidak error)
// console.log(pelangganB.alamat.kota); // TypeError: Cannot read properties of undefined
```

---

## 7. Kesalahan Umum

1. **Index meleset** — elemen terakhir adalah `arr[arr.length - 1]`, bukan `arr[arr.length]` (hasilnya `undefined`).
2. **Mengira `const` bikin array/object tidak bisa diubah** — yang tidak boleh adalah `produk = {...}` (assign ulang variabel).
3. **Mengira `const b = a` menyalin object** — itu referensi yang sama. Mengubah `b` mengubah `a`.
4. **Salah level nested** — `toko.produk.nama` padahal `produk` adalah array → harus `toko.produk[0].nama`.
5. **Typo nama key** — `produk.haraga` menghasilkan `undefined` tanpa error, lalu perhitungan jadi `NaN`.
6. **Dot notation untuk key dinamis** — `produk.kunci` mencari key `"kunci"`, bukan isi variabel `kunci`. Pakai `produk[kunci]`.
7. **Langsung akses nested tanpa cek** — `pelanggan.alamat.kota` error kalau `alamat` tidak ada. Pakai `?.`.
8. **Mengisi index yang melompat** — `arr[5] = 'x'` pada array berisi 3 akan membuat slot kosong; lebih aman `push`.

---

## 8. Latihan

Buka [../practices/day-04-practice.js](../practices/day-04-practice.js). Data yang dipakai:
`daftarProduk` (5 produk dengan `kategori` bersarang).

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `infoSingkat(produk)` | Kembalikan `'<nama> \| <kategori.nama> \| Rak <kategori.rak>'` |
| 2 (wajib) | `tambahStok(daftar, id, jumlah)` | Cari produk ber-`id` itu, tambah stoknya, kembalikan `true`; kalau tidak ada `false` |
| 3 (wajib) | `ubahHarga(daftar, id, hargaBaru)` | Ubah harga produk ber-`id`, kembalikan object produknya; kalau tidak ada `null` |
| 4 (wajib) | `totalNilaiStok(daftar)` | Jumlahkan `harga * stok` semua produk |
| 5 (wajib) | `tambahProduk(daftar, produkBaru)` | `push` produk baru, kembalikan panjang array setelah ditambah |
| 6 (bonus) | `ringkasStokKategori(daftar)` | Kembalikan object `{ <nama kategori>: <total stok> }` |

Jalankan:

```bash
node week-02-array-object/practices/day-04-practice.js
```

## 9. Hasil yang Diharapkan

```js
infoSingkat(daftarProduk[0]); // 'Mouse Wireless | Aksesoris | Rak A1'
infoSingkat(daftarProduk[2]); // 'Monitor 24 Inch | Display | Rak B1'

// tambahStok(salinan(daftarProduk), 1, 5) -> true, dan stok Mouse Wireless jadi 17
// tambahStok(salinan(daftarProduk), 99, 5) -> false

// ubahHarga(salinan(daftarProduk), 2, 475000) -> object Keyboard Mekanik dengan harga 475000
// ubahHarga(salinan(daftarProduk), 99, 1000) -> null

totalNilaiStok(daftarProduk); // 5055000
totalNilaiStok([]);           // 0

// tambahProduk(salinan(daftarProduk), produkBaru) -> 6
// ringkasStokKategori(daftarProduk) -> { Aksesoris: 28, Display: 0 }
```

## 10. Tantangan Tambahan (Bonus)

`ringkasStokKategori(daftar)` di file latihan. Butuh object kosong sebagai akumulator, misalnya
`const hasil = {};` lalu di dalam loop isi `hasil[namaKategori]`. Pikirkan: bagaimana menangani
kategori yang belum pernah muncul di `hasil`?

## 11. Sebelum Lanjut, Cek Diri Sendiri

- Apa output `daftarProduk[daftarProduk.length].nama`? Kenapa?
- Kalau `const b = daftarProduk; b.push(x);`, apakah `daftarProduk` ikut berubah? Kenapa?
- Bagaimana cara membaca `rak` dari produk ke-3 dalam satu ekspresi?
- Kenapa `totalNilaiStok` harus mulai dari `0`, bukan variabel tanpa nilai?
- Apa bedanya `produk.kunci` dan `produk[kunci]`?

## 12. Tanya Jawab dari Kode Latihan

Catatan setelah `day-04-practice.js` lulus semua tes (Wajib 14/14, Bonus 2/2).

### 12.1 Kenapa pakai `for...of`, dan kenapa `return false` harus di luar loop?

Kode Tugas 2:

```js
function tambahStok(daftar, id, jumlah) {
  for (const produk of daftar) {
    if (produk.id === id) {
      produk.stok += jumlah;
      return true;
    }
  }

  return false;
}
```

- **`for...of`** dipakai karena kita perlu **berhenti mencari** begitu produk ditemukan.
  `for...of` adalah loop biasa, jadi `return true` di dalamnya langsung keluar dari function
  `tambahStok`.
- **`return false` harus di luar loop** karena artinya: "semua produk sudah dicek, tidak ada yang
  cocok". Kalau `return false` ditaruh di dalam loop (misalnya tepat setelah `if`), produk
  pertama yang id-nya tidak cocok akan langsung menghentikan function dan mengembalikan `false`,
  padahal produk yang dicari mungkin ada di urutan berikutnya.

Jejak mencari id `2`:

1. Produk pertama (id 1) → `1 === 2` false → lanjut.
2. Produk kedua (id 2) → `2 === 2` true → tambah stok → `return true` → function selesai.
3. Kalau id `99` tidak ada, loop selesai tanpa `return true`, lalu `return false` dijalankan.

### 12.2 Versi `forEach` untuk Tugas 3 — dan kenapa `return` di dalamnya tidak keluar dari function

Komentar di Tugas 3 meminta versi `forEach`. Versi yang benar untuk pembelajaran (bukan
menggantikan versimu yang sudah lulus):

```js
function ubahHargaForEach(daftar, id, hargaBaru) {
  let produkKetemu = null;

  daftar.forEach((produk) => {
    if (produk.id === id) {
      produk.harga = hargaBaru;
      produkKetemu = produk;
    }
  });

  return produkKetemu;
}
```

Kenapa harus ada variabel `produkKetemu` di luar?

- `forEach` menjalankan callback untuk **setiap** elemen. `return` di dalam callback hanya
  mengakhiri callback untuk elemen itu — **bukan** mengembalikan nilai dari `ubahHargaForEach`.
- `forEach` juga tidak bisa `break`, jadi loop tetap berjalan sampai semua elemen selesai.
- Karena itu hasil pencarian harus disimpan ke variabel di luar callback, lalu di-`return`
  setelah `forEach` selesai.

Contoh yang menunjukkan jebakan ini:

```js
function cariDenganForEach(daftar, id) {
  daftar.forEach((produk) => {
    if (produk.id === id) {
      return produk; // hanya keluar dari callback, bukan dari cariDenganForEach
    }
  });

  return null; // selalu sampai ke sini
}
```

Bandingkan dengan `for...of` yang bisa langsung `return produk` dan menghentikan seluruh
function. Untuk **mencari lalu berhenti**, `for...of` lebih tepat. Nanti di Day 5 ada method
`find` yang memang dibuat khusus untuk kasus ini.

`forEach` tetap cocok kalau kamu hanya ingin melakukan sesuatu ke semua elemen tanpa perlu
berhenti, seperti di Tugas 4:

```js
function totalNilaiStokForEach(daftar) {
  let totalNilai = 0;

  daftar.forEach((produk) => {
    totalNilai += produk.harga * produk.stok;
  });

  return totalNilai;
}
```

### 12.3 Bagaimana kategori bisa cocok otomatis? (bonus)

Kode Tugas 6:

```js
function ringkasStokKategori(daftar) {
  const hasil = {};

  for (const produk of daftar) {
    const namaKategori = produk.kategori.nama;

    if (hasil[namaKategori] === undefined) {
      hasil[namaKategori] = 0;
    }

    hasil[namaKategori] = hasil[namaKategori] + produk.stok;
  }

  return hasil;
}
```

Kuncinya adalah **bracket notation dengan key dinamis**:

- `hasil.namaKategori` mencari key yang namanya benar-benar `"namaKategori"`.
- `hasil[namaKategori]` memakai **isi variabel** `namaKategori` sebagai nama key.

Jadi kalau `namaKategori` berisi `"Aksesoris"`, `hasil[namaKategori]` sama dengan
`hasil["Aksesoris"]`. Kalau berisi `"Display"`, otomatis menjadi `hasil["Display"]`. Itulah
sebabnya kamu tidak perlu menulis pengecekan satu per satu untuk tiap kategori — object-nya
sendiri yang "mencocokkan" berdasarkan nama key.

Jejak eksekusi `ringkasStokKategori(daftarProduk)`:

| Produk | Kategori | Stok | `hasil[kategori]` sebelum | Sesudah |
|---|---|---|---|---|
| Mouse Wireless | Aksesoris | 12 | `undefined` → diisi `0` | `{ Aksesoris: 12 }` |
| Keyboard Mekanik | Aksesoris | 5 | `12` | `{ Aksesoris: 17 }` |
| Monitor 24 Inch | Display | 0 | `undefined` → diisi `0` | `{ Aksesoris: 17, Display: 0 }` |
| Laptop Stand | Aksesoris | 8 | `17` | `{ Aksesoris: 25, Display: 0 }` |
| Webcam HD | Aksesoris | 3 | `25` | `{ Aksesoris: 28, Display: 0 }` |

Urutan key mengikuti kemunculan pertama: `Aksesoris` muncul lebih dulu, lalu `Display`.
`Display` tetap masuk walaupun stoknya `0` karena key-nya dibuat saat kategori itu pertama kali
ditemukan.

### 12.4 Kenapa `undefined`, `""`, dan `0` berbeda? (jebakan bonus)

Tiga nilai ini mirip di mata pemula, tapi berbeda:

| Nilai | Artinya |
|---|---|
| `undefined` | key belum pernah dibuat / belum pernah diisi |
| `""` | string kosong (tipe string) |
| `0` | angka nol (tipe number) |

Saat kategori pertama kali ditemukan, `hasil[namaKategori]` bernilai `undefined`, **bukan**
`""`. Kalau dicek dengan `=== ""`, hasilnya `false`, blok `if` tidak jalan, lalu
`undefined + stok` menghasilkan `NaN`. Karena `NaN` juga falsy, nilainya tidak pernah
diperbaiki dan hasil akhirnya `NaN`. Di tes, `JSON.stringify(NaN)` berubah menjadi `"null"` —
itulah kenapa hasil awalnya tampil `{ Aksesoris: null, Display: null }`.

Jadi pengecekan yang benar adalah "belum pernah dibuat", yaitu dibandingkan dengan `undefined`.
Setelah key diisi `0`, pengecekan berikutnya menjadi `false` sehingga stok bisa ditumpuk.

Catatan: `const hasil = {}` boleh dipakai walaupun isinya bertambah. `const` hanya mencegah
variabel `hasil` di-assign ulang ke object lain; isi object tetap bisa diubah.

## 13. Alur & Logic Setiap Tugas Day 04

### 13.1 `infoSingkat(produk)` — Tugas 1

```js
function infoSingkat(produk) {
  return `${produk.nama} | ${produk.kategori.nama} | Rak ${produk.kategori.rak}`;
}
```

- **Alur:** terima satu object produk → ambil `nama` di level atas → masuk ke object
  `kategori` untuk mengambil `nama` dan `rak` → susun menjadi satu string dengan template
  literal → `return`.
- **Kenapa:** data bertingkat harus diakses sesuai levelnya. `produk.nama` untuk nama produk,
  sedangkan `produk.kategori.nama` untuk nama kategori. Template literal `${...}` memasukkan
  nilai ke dalam string tanpa perlu menulis `+` berulang.

### 13.2 `tambahStok(daftar, id, jumlah)` — Tugas 2

```js
function tambahStok(daftar, id, jumlah) {
  for (const produk of daftar) {
    if (produk.id === id) {
      produk.stok += jumlah;
      return true;
    }
  }

  return false;
}
```

- **Alur:** loop semua produk → kalau `produk.id` sama dengan `id` yang dicari, tambahkan
  `jumlah` ke `produk.stok` → `return true` (berhenti mencari) → kalau loop habis tanpa
  kecocokan, `return false`.
- **Kenapa:** object di dalam array disimpan sebagai referensi. Mengubah `produk.stok` langsung
  mengubah object asli di array, tanpa perlu menulis `daftar[i].stok = ...`. `return true` di
  dalam loop menghentikan pencarian lebih awal; `return false` di luar loop berarti "sudah
  dicek semua". `const` pada parameter array tidak menghalangi perubahan isi.

### 13.3 `ubahHarga(daftar, id, hargaBaru)` — Tugas 3

```js
function ubahHarga(daftar, id, hargaBaru) {
  for (const produk of daftar) {
    if (produk.id === id) {
      produk.harga = hargaBaru;
      return produk;
    }
  }

  return null;
}
```

- **Alur:** loop semua produk → kalau id cocok, **ganti** `produk.harga` dengan `hargaBaru` →
  `return produk` → kalau tidak ada yang cocok, `return null`.
- **Kenapa:** `=` dipakai untuk mengganti nilai; `+=` akan menambah harga lama dengan harga baru
  (bug yang sempat muncul). `return produk` mengembalikan object yang sudah diubah supaya
  pemanggil bisa memakainya. `return null` harus setelah loop selesai, bukan di dalam loop,
  supaya semua produk sempat dicek.

### 13.4 `totalNilaiStok(daftar)` — Tugas 4

```js
function totalNilaiStok(daftar) {
  let totalNilai = 0;

  for (const produk of daftar) {
    totalNilai += produk.harga * produk.stok;
  }

  return totalNilai;
}
```

- **Alur:** siapkan akumulator `0` → loop semua produk → tambahkan `harga * stok` tiap produk
  ke akumulator → `return` totalnya.
- **Kenapa:** akumulator harus dimulai dari `0` agar array kosong menghasilkan `0` dan agar
  tidak terjadi `undefined + angka` = `NaN`. `let` dipakai karena nilainya berubah terus;
  `const` tidak bisa di-assign ulang. `+=` menyimpan hasil penjumlahan kembali ke akumulator.

### 13.5 `tambahProduk(daftar, produkBaru)` — Tugas 5

```js
function tambahProduk(daftar, produkBaru) {
  daftar.push(produkBaru);
  return daftar.length;
}
```

- **Alur:** `push` menambahkan `produkBaru` ke akhir array → `return daftar.length` (panjang
  array setelah ditambah).
- **Kenapa:** `push` mengubah array asli karena array disimpan sebagai referensi, jadi pemanggil
  ikut melihat produk baru. `push` sebenarnya mengembalikan panjang array baru, tapi menulisnya
  dalam dua baris membuat maksudnya lebih jelas.

### 13.6 `ringkasStokKategori(daftar)` — Bonus

```js
function ringkasStokKategori(daftar) {
  const hasil = {};

  for (const produk of daftar) {
    const namaKategori = produk.kategori.nama;

    if (hasil[namaKategori] === undefined) {
      hasil[namaKategori] = 0;
    }

    hasil[namaKategori] = hasil[namaKategori] + produk.stok;
  }

  return hasil;
}
```

- **Alur:** siapkan object kosong → loop semua produk → ambil nama kategori → kalau key
  kategori itu belum ada, isi `0` → tambahkan stok produk ke key tersebut → setelah loop,
  `return` object hasilnya.
- **Kenapa:** object berfungsi sebagai "lemari berlabel". Nama kategori dari data dipakai
  sebagai key lewat bracket notation, sehingga pengelompokan terjadi otomatis tanpa `if` per
  kategori. Nilai awal `0` mencegah `undefined + stok` = `NaN`. Karena key dibuat saat kategori
  pertama muncul, urutan key otomatis mengikuti kemunculan pertama.

### 13.7 Kesalahan umum yang sudah terbukti di latihan ini

- `return` di dalam loop → function berhenti di elemen pertama, produk yang dicari di belakang
  tidak pernah dicek.
- `return false` / `return null` di dalam loop → hasil "tidak ditemukan" muncul terlalu cepat.
- `produk.harga += hargaBaru` → menambah, bukan mengganti.
- Akumulator tanpa nilai awal → `undefined + angka` = `NaN`.
- Key dinamis ditulis dengan dot notation (`hasil.namaKategori`) → mencari key literal, bukan
  isi variabel.
- Mengecek key baru dengan `=== ""` atau `if (hasil[nama])` → tidak sesuai; key baru adalah
  `undefined`, dan `0`/`NaN` bersifat falsy.
- `return` di dalam callback `forEach` → hanya keluar dari callback, bukan dari function luar.
