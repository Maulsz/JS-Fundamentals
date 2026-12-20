# Day 06 — `some()`, `every()`, Destructuring, Spread/Rest, `Set`

> Materi utama: **modern JavaScript untuk data** · Latihan: [../practices/day-06-practice.js](../practices/day-06-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Memakai `some()` dan `every()` untuk mengecek kondisi kumpulan data.
- Membongkar (**destructuring**) object, object bersarang, array, dan parameter function.
- Menyalin/menggabungkan array & object dengan **spread** `...` tanpa mengubah data asli.
- Menampung sisa argument dengan **rest** `...`.
- Menghapus duplikat dengan **`Set`**.

---

## 1. `some()` dan `every()`

Keduanya menjawab pertanyaan ya/tidak tentang seluruh array.

```js
const stokBarang = [12, 0, 5, 8];

console.log(stokBarang.some((stok) => stok === 0)); // true  -> ADA minimal satu yang 0
console.log(stokBarang.every((stok) => stok > 0));  // false -> TIDAK semua > 0

const nilai = [80, 75, 90];
console.log(nilai.every((n) => n >= 75)); // true  -> SEMUA >= 75
console.log(nilai.some((n) => n < 75));   // false -> tidak ada yang < 75
```

| Method | Pertanyaan | Hasil `true` kalau |
|---|---|---|
| `some()` | "ada minimal satu yang ...?" | minimal satu elemen lolos kondisi |
| `every()` | "semua elemen ...?" | semua elemen lolos kondisi |

Contoh kasus nyata — cek keranjang sebelum checkout:

```js
const keranjang = [
  { nama: 'Mouse', stok: 12 },
  { nama: 'Keyboard', stok: 0 },
];

console.log(keranjang.some((item) => item.stok === 0)); // true -> ada yang habis
console.log(keranjang.every((item) => item.stok > 0));  // false -> belum bisa checkout
```

> Hati-hati: pada array kosong `[].some(...)` → `false`, `[].every(...)` → `true`.
> Jadi untuk validasi keranjang, cek juga `keranjang.length > 0`.

---

## 2. Destructuring Object

Membongkar properti object langsung ke variabel.

```js
const produk = { nama: 'Mouse Wireless', harga: 85000, stok: 12, kategori: 'Aksesoris' };

const { nama, harga } = produk;
console.log(nama, harga); // Mouse Wireless 85000

// ganti nama variabel: { namaAsli: namaBaru }
const { nama: namaProduk, stok: sisaStok } = produk;
console.log(namaProduk, sisaStok); // Mouse Wireless 12

// nilai default kalau properti tidak ada
const { warna = 'tidak diketahui' } = produk;
console.log(warna); // tidak diketahui
```

Nested object:

```js
const toko = {
  nama: 'Toko Maju',
  alamat: { kota: 'Bandung', kodePos: '40123' },
};

const {
  alamat: { kota },
} = toko;
console.log(kota); // Bandung
```

Destructuring di parameter function — sangat sering dipakai di project nyata:

```js
function cetakProduk({ nama, harga }) {
  console.log(nama + ' harganya Rp' + harga);
}

cetakProduk({ nama: 'Mouse', harga: 85000 }); // Mouse harganya Rp85000
```

---

## 3. Destructuring Array

Mengambil elemen array berdasarkan urutan posisinya.

```js
const warna = ['merah', 'kuning', 'hijau'];

const [pertama, kedua] = warna;
console.log(pertama, kedua); // merah kuning

const [, , ketiga] = warna; // lewati dua elemen pertama dengan koma kosong
console.log(ketiga); // hijau
```

---

## 4. Spread `...` — Menyalin & Menggabungkan

Spread "membentangkan" isi array/object. Hasilnya **baru**, data asli tidak berubah.

```js
const keranjangA = ['Mouse', 'Keyboard'];
const keranjangB = ['Monitor'];

// gabung array
const semua = [...keranjangA, ...keranjangB];
console.log(semua); // ['Mouse', 'Keyboard', 'Monitor']

// salin array lalu tambah item di akhir (asli tidak berubah)
const keranjangA2 = [...keranjangA, 'Webcam'];
console.log(keranjangA);  // ['Mouse', 'Keyboard']
console.log(keranjangA2); // ['Mouse', 'Keyboard', 'Webcam']
```

```js
const produk = { nama: 'Mouse', harga: 85000, stok: 12 };

// salin object lalu timpa properti tertentu
const produkDiskon = { ...produk, harga: 76500 };
console.log(produkDiskon); // { nama: 'Mouse', harga: 76500, stok: 12 }
console.log(produk.harga); // 85000 (asli tidak berubah)

// urutan menentukan: key yang ditulis belakangan menang
const produkLain = { ...produk, stok: 99 };
console.log(produkLain.stok); // 99
```

> Spread hanya menyalin **satu level** (shallow copy). Object bersarang di dalamnya masih
> menunjuk data yang sama.

---

## 5. Rest `...` — Menampung Sisa

Di sisi kiri (parameter function / destructuring), `...` berarti **rest**: mengumpulkan sisanya
menjadi array.

```js
function jumlahkan(...angka) {
  let total = 0;
  for (const n of angka) {
    total = total + n;
  }
  return total;
}

console.log(jumlahkan(1, 2, 3));        // 6
console.log(jumlahkan(10, 20, 30, 40)); // 100
console.log(jumlahkan());               // 0
```

```js
const [kepala, ...ekor] = [1, 2, 3, 4];
console.log(kepala); // 1
console.log(ekor);   // [2, 3, 4]
```

Rest harus ditaruh paling belakang: `function f(a, ...sisa)` boleh, `function f(...sisa, a)` error.

---

## 6. `Set` — Kumpulan Nilai Unik

`Set` seperti array tapi **tidak boleh ada nilai duplikat**.

```js
const kota = ['Bandung', 'Jakarta', 'Bandung', 'Bekasi', 'Jakarta'];
const kotaUnik = new Set(kota);

console.log(kotaUnik.size);          // 3
console.log(kotaUnik.has('Bandung')); // true
kotaUnik.add('Surabaya');
kotaUnik.delete('Jakarta');
console.log([...kotaUnik]); // ['Bandung', 'Bekasi', 'Surabaya']
```

Pola yang sering dipakai untuk menghapus duplikat:

```js
const unik = [...new Set(kota)];
console.log(unik); // ['Bandung', 'Jakarta', 'Bekasi']
```

Urutan pada `Set` mengikuti kapan nilai pertama kali masuk. `Set` tidak punya `map`/`filter`;
kalau butuh array lagi, ubah dengan `[...set]`.

---

## 7. Kesalahan Umum

1. **`some` dan `every` tertukar** — "ada satu" pakai `some`, "semua" pakai `every`.
2. **Lupa array kosong** — `[].every(...)` bernilai `true`, jadi validasi bisa lolos padahal data kosong.
3. **Destructuring nama key salah** — `const { haraga } = produk` → `undefined` (tanpa error).
4. **Default destructuring tidak jalan untuk `null`** — default hanya dipakai kalau nilainya `undefined`.
5. **Spread dianggap salinan penuh** — nested object masih sama:
   ```js
   const produk = { nama: 'Mouse', kategori: { nama: 'Aksesoris' } };
   const salinan = { ...produk };
   salinan.kategori.nama = 'Lainnya';
   console.log(produk.kategori.nama); // 'Lainnya' (nested masih dipakai bersama)
   ```
6. **Tetap memakai `=` untuk menyalin** — `const b = a` bukan salinan; harus `{ ...a }` / `[...a]`.
7. **Rest tidak di posisi terakhir** — `function f(...a, b)` → SyntaxError.
8. **Mengira `Set` bisa langsung di-`map`** — ubah dulu ke array: `[...set].map(...)`.
9. **Mengubah data asli tanpa sadar** — lupa spread saat menambah item, lalu `push` ke array asli.

---

## 8. Latihan

Buka [../practices/day-06-practice.js](../practices/day-06-practice.js). Data: `daftarPengguna`
(5 pengguna dengan `umur`, `kota`, `aktif`, `peran`).

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `semuaAktif(daftar)`, `adaNonaktif(daftar)`, `semuaDewasa(daftar, umurMinimal)` | Latihan `every` dan `some` |
| 2 (wajib) | `ringkasPengguna(pengguna)`, `duaNamaPertama(daftar)` | Latihan destructuring object (termasuk di parameter) dan array |
| 3 (wajib) | `tambahPengguna(daftar, penggunaBaru)` | Kembalikan **array baru** berisi semua pengguna + yang baru; array asli tidak berubah |
| 4 (wajib) | `perbaruiPengguna(pengguna, perubahan)` | Kembalikan **object baru** dengan perubahan diterapkan; object asli tidak berubah |
| 5 (wajib) | `jumlahkanSemua(...angka)` | Jumlahkan semua argument (rest parameter) |
| 6 (wajib) | `unikkanKota(daftar)` | Array nama kota unik sesuai urutan kemunculan pertama (pakai `Set`) |
| 7 (bonus) | `gabungUnik(angkaA, angkaB)` | Gabung dua array lalu buang duplikat (spread + `Set`) |

Jalankan:

```bash
node week-02-array-object/practices/day-06-practice.js
```

## 9. Hasil yang Diharapkan

```js
semuaAktif(daftarPengguna); // false (Sari nonaktif)
adaNonaktif(daftarPengguna); // true
semuaDewasa(daftarPengguna, 17); // false (Budi 16, Andi 15)
semuaDewasa([{ umur: 20 }, { umur: 17 }], 17); // true

ringkasPengguna(daftarPengguna[0]); // 'Rina (admin) - Bandung'
ringkasPengguna(daftarPengguna[3]); // 'Andi (pelanggan) - Bekasi'
duaNamaPertama(daftarPengguna);     // 'Rina, Budi'

// tambahPengguna(daftarPengguna, penggunaBaru)
// -> array baru panjang 6, daftarPengguna asli tetap panjang 5
// -> hasil !== daftarPengguna (referensi berbeda)

// perbaruiPengguna(daftarPengguna[0], { kota: 'Surabaya', aktif: false })
// -> { id: 1, nama: 'Rina', umur: 17, kota: 'Surabaya', aktif: false, peran: 'admin' }
// -> daftarPengguna[0].kota tetap 'Bandung'

jumlahkanSemua(1, 2, 3);       // 6
jumlahkanSemua(10);            // 10
jumlahkanSemua();              // 0
jumlahkanSemua(2, 4, 6, 8);    // 20

unikkanKota(daftarPengguna);   // ['Bandung', 'Jakarta', 'Bekasi']

gabungUnik([1, 2, 3], [2, 3, 4]); // [1, 2, 3, 4]
```

## 10. Tantangan Tambahan (Bonus)

`gabungUnik(angkaA, angkaB)` di file latihan. Gabungkan dua array dengan spread, masukkan ke `Set`,
lalu kembalikan sebagai array. Untuk `['a','b']` dan `['b','c','a','d']` hasilnya
`['a','b','c','d']`.

## 11. Sebelum Lanjut, Cek Diri Sendiri

- Kapan pakai `some`, kapan `every`? Beri satu contoh masing-masing dari kasus stok.
- Apa bedanya `const { harga } = produk` dengan `const harga = produk.harga`? (Keduanya sama hasilnya — destructuring hanya cara singkat.)
- Kenapa `{ ...produk }` belum tentu cukup untuk menyalin object bersarang?
- Apa bedanya spread dan rest, padahal tulisannya sama-sama `...`?
- Bagaimana cara mengubah `Set` menjadi array?
