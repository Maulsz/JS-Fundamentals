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
