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

## 12. Tanya Jawab dari Kode Latihan

Catatan setelah `day-06-practice.js` lulus semua tes (Wajib 26/26, Bonus 3/3).

### 12.1 Tugas 4 — Kenapa `{ ...pengguna, ...perubahan }` bisa membentuk object gabungan?

Pertanyaan dari komentar di Tugas 4:

> "Ini nanti lu tambahin penjelasan kok bisa di buat begini cughs, alur dan logic nya juga kek mana"

Kode:

```js
function perbaruiPengguna(pengguna, perubahan) {
  const penggunaBaru = { ...pengguna, ...perubahan };

  return penggunaBaru;
}
```

Cara membacanya, langkah demi langkah:

1. `{ }` menyiapkan **object baru** yang masih kosong.
2. `...pengguna` "membuka" object `pengguna` lalu menyalin semua pasangan `key: value`
   ke object baru: `id`, `nama`, `umur`, `kota`, `aktif`, `peran`.
3. `...perubahan` membuka object `perubahan` (`{ kota: 'Surabaya', aktif: false }`) lalu
   menyalin propertinya ke object yang sama.
4. Karena `kota` dan `aktif` sudah ada di object baru, nilai yang **ditulis belakangan
   menang** → `kota: 'Surabaya'`, `aktif: false`. Properti lain (`id`, `nama`, `umur`,
   `peran`) tetap dari `pengguna`.
5. Object asli `pengguna` tidak disentuh karena `penggunaBaru` adalah object baru (referensi
   berbeda). Itulah kenapa tes `daftarPengguna[0].kota` tetap `'Bandung'`.

Jejak isi `penggunaBaru`:

| Tahap | Isi object |
|---|---|
| `{ }` | `{}` |
| `{ ...pengguna }` | `{ id: 1, nama: 'Rina', umur: 17, kota: 'Bandung', aktif: true, peran: 'admin' }` |
| `{ ...pengguna, ...perubahan }` | `{ id: 1, nama: 'Rina', umur: 17, kota: 'Surabaya', aktif: false, peran: 'admin' }` |

**Kalau urutannya dibalik** `{ ...perubahan, ...pengguna }`: `kota` dan `aktif` dari
`pengguna` yang belakangan, jadi hasilnya kembali `kota: 'Bandung'`, `aktif: true` → salah.

**Dua pendekatan lain yang sempat terpikir dan kenapa tidak dipakai:**

- `pengguna = perubahan` → cuma mengganti variabel parameter `pengguna` agar menunjuk ke
  object `perubahan`. Object gabungan tidak terbentuk; `id`, `nama`, `umur`, `peran` hilang.
- Destructuring atau menulis `{ id: pengguna.id, kota: perubahan.kota, ... }` satu per satu →
  bisa saja, tapi harus menyebut setiap properti manual dan mudah ada yang terlewat.
  Spread melakukan penyalinan semua properti sekaligus.

**Detail penting:** spread hanya menyalin **satu level** (shallow copy). Kalau `pengguna`
punya object bersarang (misalnya `alamat: { kota: 'Bandung' }`), `penggunaBaru.alamat`
masih menunjuk object `alamat` yang sama dengan `pengguna.alamat`. Di latihan ini semua
propertinya nilai primitif (angka, string, boolean), jadi aman. (Ini juga sudah disebut
di materi bagian 4.)

### 12.2 Tugas 5 — `total = total + n` vs `total += n`, perlu pakai `+=`?

Pertanyaan dari komentar di Tugas 5:

> "apakah ini perlu pake +=? atau bisa + saja? kenapa?"

Kode:

```js
function jumlahkanSemua(...angka) {
  let total = 0;
  for (const n of angka) {
    total = total + n;
  }

  return total;
}
```

Jawaban:

- **Tidak wajib `+=`.** `total = total + n` dan `total += n` hasilnya sama; `+=` hanya
  singkatan dari "ambil nilai `total`, tambah `n`, lalu simpan lagi ke `total`".
- Yang **tidak boleh** adalah menulis `total + n;` saja tanpa `=`. Bentuk itu hanya
  menghitung lalu membuang hasilnya; `total` tidak berubah.
- Harus `let total = 0`, bukan `const`, karena `total` di-assign ulang setiap putaran.
  Mulai dari `0` supaya `jumlahkanSemua()` (tanpa argument) tetap `0`: `...angka` menjadi
  array kosong, loop tidak jalan, `return total` → `0`.
- Rest parameter `...angka` mengumpulkan semua argument menjadi satu array. Jadi
  `jumlahkanSemua(1, 2, 3)` membuat `angka = [1, 2, 3]`.

### 12.3 Tugas 6 — Kenapa `unikkanKota` perlu `map` dulu sebelum `Set`?

Pertanyaan dari komentar di Tugas 6:

> "ini juga lu jelasin baik baik sama kek tugas 4"

Kode:

```js
function unikkanKota(daftar) {
  const daftarKotaUnik = daftar.map((d) => d.kota);
  const daftarUnik = [...new Set(daftarKotaUnik)];

  return daftarUnik;
}
```

Alurnya:

1. `daftar.map((d) => d.kota)` → `d` adalah satu object pengguna; `d.kota` adalah string
   nama kotanya. Hasil: `['Bandung', 'Jakarta', 'Bandung', 'Bekasi', 'Jakarta']`.
2. `new Set(daftarKotaUnik)` → Set membandingkan **nilai**. String `'Bandung'` dan
   `'Bandung'` dianggap sama, jadi duplikat dibuang. Urutan mengikuti kemunculan pertama
   → Set berisi `'Bandung'`, `'Jakarta'`, `'Bekasi'`.
3. `[...new Set(...)]` → spread mengubah Set menjadi array biasa:
   `['Bandung', 'Jakarta', 'Bekasi']`.

Kenapa tidak langsung `new Set(daftar)` (tanpa `map`)?

- `daftar` berisi **object** pengguna, bukan string. Dua object berbeda dengan `kota` sama
  tetap dianggap dua nilai berbeda oleh Set, karena yang dibandingkan adalah referensi
  object-nya, bukan isi propertinya. Hasilnya semua 5 object ikut masuk.
- Tujuannya kan array **nama kota** (string), bukan array object pengguna.

Detail kecil yang sempat bikin bingung:

- `d` di callback mewakili satu pengguna. Menulis `daftar.map((d) => daftar.kota)` salah
  karena `daftar` itu array, bukan pengguna → `daftar.kota` bernilai `undefined`. Hasil
  `map` jadi `[undefined, undefined, ...]`, Set menyisakan satu `undefined`, dan
  `JSON.stringify([undefined])` tampil sebagai `[null]` di tes.
- `Set` tidak punya `.map()`/`.filter()`. Kalau mau pakai method array, ubah dulu dengan
  `[...set]`.

## 13. Alur & Logic Setiap Tugas Day 06

### 13.1 Tugas 1 — `some()` & `every()`

```js
function semuaAktif(daftar) {
  return daftar.every((d) => d.aktif === true);
}

function adaNonaktif(daftar) {
  return daftar.some((d) => d.aktif === false);
}

function semuaDewasa(daftar, umurMinimal) {
  return daftar.every((d) => d.umur >= umurMinimal);
}
```

- **`semuaAktif`** → `every` bertanya "apakah SEMUA lolos kondisi?". Karena Sari
  `aktif: false`, hasilnya `false`. Kalau semua `aktif: true` → `true`.
- **`adaNonaktif`** → `some` bertanya "apakah ADA minimal satu yang lolos?". Karena ada
  Sari yang `aktif: false` → `true`. Kalau tidak ada yang nonaktif (atau array kosong) →
  `false`.
- **`semuaDewasa`** → `every` dengan `d.umur >= umurMinimal`. Untuk `umurMinimal = 17`,
  Budi (16) dan Andi (15) tidak lolos → `false`. `[20, 17]` dengan batas 17 → `true`;
  `[17, 18]` dengan batas 18 → `false`.
- **Detail kosong:** `[].some(...)` → `false`, `[].every(...)` → `true`. `every` pada array
  kosong dianggap benar karena tidak ada elemen yang melanggar. Kalau dipakai validasi,
  cek dulu panjang array-nya.

### 13.2 Tugas 2 — Destructuring

```js
function ringkasPengguna(pengguna) {
  const { nama, kota, peran } = pengguna;

  return `${nama} (${peran}) - ${kota}`;
}

function duaNamaPertama(daftar) {
  const [pertama, kedua] = daftar;

  return `${pertama.nama}, ${kedua.nama}`;
}
```

- **`ringkasPengguna`** → destructuring object `const { nama, kota, peran } = pengguna;`
  mengambil properti berdasarkan **nama key** (urutan tidak penting). Setelah jadi variabel
  biasa, hasilnya disusun ulang dengan template literal menjadi `'<nama> (<peran>) - <kota>'`.
  Nama variabel harus sama dengan nama key; kalau salah ketik (mis. `kota` jadi `kta`),
  hasilnya `undefined` tanpa error.
- **`duaNamaPertama`** → destructuring array `const [pertama, kedua] = daftar;` mengambil
  elemen berdasarkan **posisi** (indeks 0 dan 1). `pertama` dan `kedua` di sini masih
  object pengguna, makanya di return diambil `.nama` lagi. Contoh: `pertama.nama` → `'Rina'`,
  `kedua.nama` → `'Budi'`.

### 13.3 Tugas 3 — `tambahPengguna(daftar, penggunaBaru)`

```js
function tambahPengguna(daftar, penggunaBaru) {
  const hasil = [...daftar, penggunaBaru];

  return hasil;
}
```

- **Alur:** `[...daftar, penggunaBaru]` membuka isi `daftar` ke array baru, lalu menaruh
  `penggunaBaru` di urutan akhir → `return hasil`.
- **Kenapa:** spread membuat array **baru** dengan referensi berbeda, sehingga array asli
  panjangnya tetap 5. Kalau memakai `daftar.push(penggunaBaru); return daftar;`, array asli
  ikut berubah (langgar ketentuan). Elemen di dalamnya tetap object yang sama (shallow copy),
  tapi di sini yang dibutuhkan cuma menambah elemen tanpa mengubah isi object.

### 13.4 Tugas 4 — `perbaruiPengguna(pengguna, perubahan)`

```js
function perbaruiPengguna(pengguna, perubahan) {
  const penggunaBaru = { ...pengguna, ...perubahan };

  return penggunaBaru;
}
```

- **Alur:** object baru kosong → salin semua properti `pengguna` → salin semua properti
  `perubahan` (yang menimpa key sama) → `return penggunaBaru`.
- **Kenapa:** `{ ...pengguna, ...perubahan }` membuat object baru tanpa mengubah `pengguna`
  asli. Urutan spread menentukan pemenang: `perubahan` harus di belakang supaya nilai
  barunya menimpa yang lama. Penjelasan detail + jejak ada di bagian 12.1.

### 13.5 Tugas 5 — `jumlahkanSemua(...angka)`

```js
function jumlahkanSemua(...angka) {
  let total = 0;
  for (const n of angka) {
    total = total + n;
  }

  return total;
}
```

- **Alur:** rest parameter `...angka` mengumpulkan semua argument jadi array → siapkan
  akumulator `total = 0` → loop tiap angka dan tambahkan ke `total` → `return total`.
- **Kenapa:** `...` di **parameter function** artinya rest (menampung sisa argument).
  Karena `angka` array, `for...of` bisa dipakai. Tanpa argument, `angka` = `[]`, loop tidak
  jalan, `return 0`. Detail `+=` vs `+` ada di bagian 12.2.

### 13.6 Tugas 6 — `unikkanKota(daftar)`

```js
function unikkanKota(daftar) {
  const daftarKotaUnik = daftar.map((d) => d.kota);
  const daftarUnik = [...new Set(daftarKotaUnik)];

  return daftarUnik;
}
```

- **Alur:** `map` mengambil `kota` tiap pengguna → array string (boleh ada duplikat) → `Set`
  membuang string duplikat → `[...]` mengubah Set jadi array → `return`.
- **Kenapa:** Set menyimpan nilai unik berdasarkan kesamaan nilai primitif; urutannya
  sesuai kemunculan pertama sehingga `['Bandung', 'Jakarta', 'Bekasi']`. Harus `map` dulu
  karena Set atas array object tidak bisa mendeteksi kota yang sama. Detail di bagian 12.3.

### 13.7 Tugas 7 (Bonus) — `gabungUnik(angkaA, angkaB)`

```js
function gabungUnik(angkaA, angkaB) {
  const gabungan = [...angkaA, ...angkaB];
  const gabunganUnik = [...new Set(gabungan)];

  return gabunganUnik;
}
```

- **Alur:** spread menggabungkan `angkaA` lalu `angkaB` ke array baru `gabungan` → masukkan
  ke Set untuk menghapus duplikat → spread lagi ke array biasa → `return`.
- **Kenapa:** urutan terjaga karena Set mempertahankan kemunculan pertama. Jejak
  `gabungUnik([1, 2, 3], [2, 3, 4])`: gabungan `[1, 2, 3, 2, 3, 4]` → Set `{1, 2, 3, 4}`
  → `[1, 2, 3, 4]`. Untuk `gabungUnik([], [5, 5])` → gabungan `[5, 5]` → `[5]`.
- Sebenarnya bisa satu baris `[...new Set([...angkaA, ...angkaB])]`, tapi memakai variabel
  perantara lebih mudah dibaca dan di-debug.

### 13.8 Kesalahan umum yang sudah terbukti di latihan ini

- **Lupa spread di object perubahan:** `{ ...pengguna, perubahan }` → terbentuk key
  bernama `"perubahan"` yang isinya object, `kota`/`aktif` lama tidak tertimpa.
- **Urutan spread terbalik:** `{ ...perubahan, ...pengguna }` → nilai lama menang.
- **`pengguna = perubahan`** → mengganti referensi variabel, bukan menggabung object;
  properti lain hilang.
- **Memakai `const` untuk akumulator** yang di-assign ulang → error; pakai `let`.
- **Menulis `total + n` tanpa `=`** → hasil tambahan tidak tersimpan.
- **`map((d) => daftar.kota)`** → `undefined`, hasil akhir tampil `[null]` di tes.
- **`new Set(daftar)`** untuk object → tidak membuang kota duplikat karena object
  dibandingkan berdasarkan referensi.
- **Memanggil `.map()` pada `Set`** → error; ubah dulu `[...set]`.
- **Mengira `every` pada `[]` bernilai `false`** → justru `true`; `some` pada `[]` → `false`.

## 14. Detail Kecil yang Berpotensi Membingungkan

1. **`...` bisa berarti spread atau rest tergantung posisi.**
   - Di dalam array/object literal atau saat memanggil function: **spread** (membuka isi).
     Contoh: `[...daftar]`, `{ ...pengguna }`.
   - Di parameter function atau sisi kiri destructuring: **rest** (mengumpulkan).
     Contoh: `function f(...angka)`, `const [kepala, ...ekor] = arr`.
2. **Urutan dalam object literal menentukan pemenang.** Key yang ditulis belakangan menimpa
   yang duluan. `{ ...lama, ...baru }` → nilai baru menang; `{ ...baru, ...lama }` → nilai
   lama menang. Saat menimpa, posisi key di object hasil tetap di posisi kemunculan
   pertamanya, dan key yang benar-benar baru ditaruh di belakang.
3. **Spread = shallow copy.** Hanya menyalin satu level. Object/array bersarang masih
   berbagi referensi dengan aslinya; mengubah properti di dalamnya bisa ikut mengubah data
   asli. Untuk salinan dalam perlu teknik lain (di luar materi ini).
4. **`Set` membandingkan nilai primitif, bukan isi object.** `new Set(['Bandung', 'Bandung'])`
   → satu elemen; `new Set([{ kota: 'Bandung' }, { kota: 'Bandung' }])` → dua elemen karena
   dua object itu referensinya berbeda.
5. **`Set` mempertahankan urutan kemunculan pertama** dan tidak punya `map`/`filter`.
   Untuk kembali ke array: `[...set]`.
6. **`some`/`every` pada array kosong:** `some` → `false`, `every` → `true`. Ini masuk akal
   secara logika ("tidak ada yang cocok" / "tidak ada yang melanggar"), tapi sering bikin
   kaget saat dipakai validasi.
7. **Destructuring array berdasarkan urutan, object berdasarkan nama key.** Menukar urutan
   `const { kota, nama } = pengguna` tetap benar; menukar urutan `const [kedua, pertama]`
   menukar isi variabel.
8. **Parameter callback `map`/`some`/`every` adalah elemennya, bukan array-nya.** Di
   `daftar.map((d) => d.kota)`, gunakan `d.kota`, bukan `daftar.kota`.
9. **`JSON.stringify` mengubah `undefined` dalam array menjadi `null`.** Itu sebabnya hasil
   `[undefined]` tampil sebagai `[null]` di laporan tes — nilai aslinya tetap `undefined`.
