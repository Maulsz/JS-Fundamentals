# Day 02 — Scope & Alur Eksekusi

> Materi utama: **Scope & alur eksekusi kode** · Latihan: [day-02-practice.js](day-02-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Menjelaskan apa itu **scope** dan kenapa penting.
- Membedakan **global scope**, **function scope**, dan **block scope**.
- Memprediksi variabel mana yang dipakai saat ada nama yang sama (**shadowing**).
- Membaca urutan eksekusi program: baris mana jalan dulu, kapan isi function dijalankan.
- Memperbaiki bug yang disebabkan salah scope.

---

## 1. Apa Itu Scope?

**Scope = wilayah "hidup" sebuah variabel.** Variabel hanya bisa dipakai di dalam wilayah tempat
ia dideklarasikan. Di luar wilayah itu, JavaScript menganggap variabel tersebut tidak ada.

Ada tiga scope utama di JavaScript:

| Scope | Tempat deklarasi | Bisa diakses dari |
|---|---|---|
| **Global** | Di luar semua function dan blok | Mana saja dalam file |
| **Function (local)** | Di dalam function | Hanya di dalam function itu |
| **Block** | Di dalam `{ }` seperti `if` atau `for` (pakai `let`/`const`) | Hanya di dalam blok itu |

```js
const namaToko = 'Toko Maju'; // GLOBAL

function cetakStruk(pelanggan) {
  const pesan = 'Terima kasih, ' + pelanggan; // FUNCTION SCOPE

  if (pelanggan) {
    let diskon = 0.1; // BLOCK SCOPE (hidup cuma di dalam if ini)
    console.log('Diskon:', diskon);
  }

  // console.log(diskon);  // ERROR: diskon is not defined
  return pesan;
}

console.log(namaToko);            // bisa: global
console.log(cetakStruk('Rina'));  // bisa: hasil return
// console.log(pesan);            // ERROR: pesan tidak dikenal di luar function
```

Analogi: scope seperti ruangan. `namaToko` ditulis di papan umum kantor (semua bisa lihat).
`pesan` ditulis di papan putih di dalam ruang kasir (hanya yang di ruang itu yang lihat).
`diskon` ditulis di sticky note yang ditempel di dalam lemari `if` (hilang begitu keluar lemari).

---

## 2. Shadowing — Nama Sama, Variabel Beda

Kalau variabel di scope dalam memakai nama yang sama dengan variabel di scope luar, variabel
dalam **menutupi** yang luar. Mereka tetap dua variabel yang berbeda.

```js
let total = 100; // global

function hitung() {
  let total = 50;      // variabel BARU, bukan yang global
  total = total + 10;
  return total;
}

console.log(hitung()); // 60
console.log(total);    // 100  <- global tidak berubah
```

Yang diubah di dalam function adalah `total` milik function. `total` global tidak tersentuh.

Untuk mengubah variabel global dari dalam function, function harus mengakses variabel yang memang
tidak dideklarasikan ulang di dalamnya:

```js
let stok = 5;

function tambahStok() {
  stok = stok + 1; // tidak ada 'let stok' di sini -> memakai stok global
}

tambahStok();
console.log(stok); // 6
```

---

## 3. Alur Eksekusi

JavaScript menjalankan kode **dari atas ke bawah, satu per satu**. Tapi ada yang perlu diingat:

**Isi function TIDAK dijalankan saat function ditulis. Isi function baru dijalankan saat dipanggil.**

```js
console.log('1 - mulai');

function langkahKedua() {
  console.log('3 - di dalam function');
}

console.log('2 - sebelum memanggil');
langkahKedua();
console.log('4 - selesai');
```

Output:

```text
1 - mulai
2 - sebelum memanggil
3 - di dalam function
4 - selesai
```

Urutannya:

1. Baris `console.log('1 - mulai')` dijalankan.
2. Baris `function langkahKedua() { ... }` **hanya mendaftarkan** function. Isinya belum jalan.
3. Baris `console.log('2 - sebelum memanggil')` dijalankan.
4. `langkahKedua()` dipanggil → JavaScript masuk ke isi function → `console.log('3 ...')` → selesai → kembali ke baris setelah pemanggilan.
5. Baris `console.log('4 - selesai')` dijalankan.

**Saat function memanggil function lain**, JavaScript menyelesaikan function yang paling dalam
dulu sampai ketemu `return`, baru melanjutkan baris setelah pemanggilan:

```js
function hargaSetelahPajak(harga) {
  return harga + harga * 0.1;
}

function cetakTotal(harga, jumlah) {
  const total = harga * jumlah;
  const akhir = hargaSetelahPajak(total);
  console.log(akhir);
}

cetakTotal(10000, 2); // 22000
```

Urutan: `cetakTotal` jalan → hitung `total` (20000) → memanggil `hargaSetelahPajak(20000)` →
function itu selesai dan mengembalikan 22000 → kembali ke `cetakTotal` → `console.log(22000)`.

---

## 4. Parameter Itu Salinan (untuk Nilai Sederhana)

Saat kamu mengirim angka/string ke function, JavaScript menyalin nilainya ke parameter. Mengubah
parameter di dalam function **tidak mengubah variabel asli di luar**.

```js
let harga = 10000;

function ubahHarga(harga) {
  harga = harga + 5000; // mengubah salinan lokal
  return harga;
}

console.log(ubahHarga(harga)); // 15000
console.log(harga);            // 10000  <- aslinya tetap
```

---

## 5. Kesalahan Umum

1. **Mengira variabel lokal bisa dipakai di luar function** → `ReferenceError: ... is not defined`.
2. **Bingung karena nama variabel sama (shadowing)** → mengubah variabel dalam, tapi lupa kalau itu variabel berbeda. Cara cek: baca letaknya, `let`/`const` di blok mana?
3. **Lupa memanggil function** → menulis `cetakTotal;` tanpa `()` membuat isinya tidak jalan.
4. **Mengira `if` di dalam function ikut membocorkan variabel `let`/`const` ke luar blok** → variabel `let`/`const` di dalam `{ }` mati setelah `}`.
5. **Mendeklarasikan ulang variabel yang tidak perlu** dengan nama sama di dalam function lalu bingung kenapa nilai luar tidak berubah.
6. **Mengira function dijalankan mengikuti urutan tulisnya** → yang menentukan adalah urutan *pemanggilan*.
7. **Memakai variabel sebelum dideklarasikan** (khususnya `let`/`const`) → error `Cannot access '...' before initialization`.

---

## 6. Latihan

Buka [day-02-practice.js](day-02-practice.js). Ada 4 tugas wajib + 1 bonus:

| Tugas | Jenis | Inti |
|---|---|---|
| 1 | Prediksi output | Baca dua potongan kode (di komentar), tulis output yang muncul di array `prediksiOutput1` dan `prediksiOutput2` |
| 2 | Prediksi urutan | Tentukan urutan huruf yang tercetak pada `urutanOutput` |
| 3 | Perbaiki bug | `hitungPoin` selalu mengembalikan `0` — cari penyebabnya dan perbaiki |
| 4 | Coding | Buat `hitungDiskon(total)` lalu `hitungTotalBayar(harga, jumlah)` yang memanggil `hitungDiskon` |
| Bonus | Coding | `rincianPembayaran(harga, jumlah)` mengembalikan object `{ total, diskon, bayar }` |

Penting: untuk Tugas 1 dan 2, **tulis prediksimu dulu sebelum menjalankan file**. Kalau salah,
itu justru bagian belajarnya — baca ulang kode dan cari baris yang bikin beda.

Jalankan:

```bash
node week-01-javascript-core/day-02-practice.js
```

## 7. Hasil yang Diharapkan

- `prediksiOutput1` → `['30000', '0', '0.1']`
- `prediksiOutput2` → `['7', '5']`
- `urutanOutput` → `['A', 'E', 'B', 'C', 'D']`
- `hitungPoin(75000)` → `7`, `hitungPoin(20000)` → `0`, `hitungPoin(50000)` → `5`, `hitungPoin(99999)` → `9`
- `hitungDiskon(40000)` → `0`, `hitungDiskon(50000)` → `5000`, `hitungDiskon(90000)` → `9000`
- `hitungTotalBayar(12000, 3)` → `36000`, `hitungTotalBayar(25000, 2)` → `45000`, `hitungTotalBayar(30000, 3)` → `81000`

## 8. Tantangan Tambahan (Bonus)

`rincianPembayaran(harga, jumlah)` → object `{ total, diskon, bayar }`:
`(12000, 3)` → `{ total: 36000, diskon: 0, bayar: 36000 }`,
`(25000, 2)` → `{ total: 50000, diskon: 5000, bayar: 45000 }`,
`(30000, 3)` → `{ total: 90000, diskon: 9000, bayar: 81000 }`.

## 9. Sebelum Lanjut, Cek Diri Sendiri

- Kenapa `console.log(total)` setelah `hitung()` di contoh shadowing masih `100`?
- Apa bedanya variabel yang dideklarasikan di luar function dan di dalam `if`?
- Pada contoh `langkahKedua`, kenapa `'3 - di dalam function'` tidak tercetak paling awal?
- Kalau sebuah function memanggil function lain, function mana yang selesai lebih dulu?

## 10. Tanya Jawab dari Kode Latihan

Catatan pertanyaan setelah `day-02-practice.js` lulus semua tes (Wajib 13/13, Bonus 3/3).

### 10.1 Kenapa `console.log` di dalam function tidak menghasilkan `undefined` di file ini?

Di Day 1 kita belajar: function yang isinya cuma `console.log(...)` **tanpa `return`** menghasilkan
`undefined` saat dipanggil. Di Day 02 hasilnya beda karena function yang di-`console.log` di sini
**punya `return` bernilai**.

Contoh dari Potongan A:

```js
function hitungTotal(harga) {
  let total = harga * 2;
  console.log(total);
  return total;
}
```

Yang perlu dipisahkan ada tiga hal:

| Hal | Nilainya pada `hitungTotal(15000)` |
|---|---|
| teks yang dicetak `console.log(total)` di dalam function | `30000` |
| nilai `return` dari `hitungTotal` | `30000` |
| nilai `return` dari pemanggilan `console.log(...)` itu sendiri | `undefined` |

Penjelasannya:

1. **`console.log(...)` selalu mengembalikan `undefined`**, tapi nilai kembalian itu cuma
   kelihatan kalau kamu menulis `console.log(console.log('x'))`. Kalau ditulis sebagai pernyataan
   biasa (`console.log(total);`), nilai `undefined`-nya dibuang — yang terlihat hanya teks yang
   dicetak.
2. **`hitungTotal` punya `return total`**, jadi nilai function-nya `30000`, bukan `undefined`.
   Di Potongan A, `hitungTotal(15000);` dipanggil tanpa disimpan atau di-`console.log`, jadi
   `30000` dari `return` tidak ikut tercetak. Yang tercetak hanya `30000` dari `console.log`
   di dalam function.
3. **Di Tugas 2, `console.log(pesan())`**: `pesan()` dijalankan dulu → `console.log('B')`
   mencetak `B`, lalu `return 'C'` membuat `pesan()` bernilai `'C'`. Nilai `'C'` itulah yang
   masuk ke `console.log` luar → mencetak `C`. Tidak ada `undefined` karena `pesan()` punya
   `return`.

Jadi `undefined` baru muncul di pemanggil kalau function **tidak punya `return` bernilai**
(seperti `tambahTanpaReturn` di Day 1) atau `return;` tanpa nilai. `console.log` di dalam
function tidak mengubah nilai `return` function.

### 10.2 Di Tugas 5, apakah harus dibuat seperti itu? Bisa langsung `return`? Bisa pakai variabel lain dulu?

Kode Tugas 5:

```js
function rincianPembayaran(harga, jumlah) {
  let total = harga * jumlah;
  const diskon = hitungDiskon(total);

  return {
    total: total,
    diskon: diskon,
    bayar: total - diskon,
  };
}
```

Tidak harus persis seperti itu. Yang **wajib**:

- mengembalikan **object** dengan properti `total`, `diskon`, `bayar`;
- **urutan properti** sama: `total`, lalu `diskon`, lalu `bayar` — tes membandingkan dengan
  `JSON.stringify`, yang peka terhadap urutan kunci;
- diskon dihitung lewat `hitungDiskon(total)`.

**a. Bisa langsung `return` object tanpa variabel perantara?**

Bisa:

```js
function rincianPembayaran(harga, jumlah) {
  const total = harga * jumlah;
  return {
    total: total,
    diskon: hitungDiskon(total),
    bayar: total - hitungDiskon(total),
  };
}
```

Tapi `hitungDiskon(total)` jadi dipanggil **dua kali** untuk nilai yang sama. Hasilnya tetap
benar, tapi boros dan ada dua tempat yang harus diubah kalau rumusnya berubah. Menyimpan
`const diskon = hitungDiskon(total)` dulu seperti kode kamu lebih rapi.

**b. Bisa hitung di variabel bernama lain dulu, baru dimasukkan ke object?**

Bisa, dan sering justru lebih jelas:

```js
function rincianPembayaran(harga, jumlah) {
  const totalBelanja = harga * jumlah;
  const potongan = hitungDiskon(totalBelanja);
  const bayar = totalBelanja - potongan;

  return {
    total: totalBelanja,
    diskon: potongan,
    bayar: bayar,
  };
}
```

Nama variabel lokal (`totalBelanja`, `potongan`, `bayar`) **bebas** — yang menentukan hasil
tes adalah **nama properti** di object (`total`, `diskon`, `bayar`) beserta urutannya.
Variabel lokal hanya wadah sementara sebelum disusun menjadi object.

**c. Catatan kecil untuk kode kamu:**

- `let total` di Tugas 4 dan Tugas 5 tidak pernah diubah → lebih tepat `const total`.
- `total: total` dan `diskon: diskon` nanti bisa disingkat jadi `total,` dan `diskon,`
  (property shorthand, dibahas di materi object).
- Di `hitungTotalBayar`, `return total - hitungDiskon(total);` sudah benar. Kalau ingin seragam
  dengan Tugas 5, boleh tampung dulu `const diskon = hitungDiskon(total);` lalu
  `return total - diskon;`.

### 10.3 Rangkuman Logic & Konsep Penting Day 02

**Konsep inti**

1. **Scope = wilayah hidup variabel.**
   - **Global**: dideklarasikan di luar semua function/blok → bisa diakses di mana saja dalam file.
   - **Function scope**: variabel di dalam function → mati setelah function selesai dipanggil.
   - **Block scope**: `let`/`const` di dalam `{ ... }` (`if`, `for`) → mati setelah `}`.
2. **Shadowing**: variabel di scope dalam dengan nama sama **menutupi** variabel luar. Keduanya
   variabel berbeda; mengubah yang dalam tidak mengubah yang luar.
3. **Alur eksekusi**: kode jalan dari atas ke bawah. Deklarasi `function` hanya **mendaftarkan**
   function; isinya baru jalan saat dipanggil (`nama()`). Saat function memanggil function lain,
   yang dipanggil selesai dulu sampai `return`, baru pemanggil melanjutkan baris berikutnya.
4. **Parameter = salinan nilai** (untuk angka/string): mengubah parameter di dalam function tidak
   mengubah variabel asli di luar.
5. **`return` menghasilkan nilai; `console.log` hanya mencetak.** Nilai `console.log` sendiri
   `undefined`, tapi itu tidak mengubah nilai `return` function yang memuatnya.

**Logic tiap tugas**

| Tugas | Inti logic |
|---|---|
| 1A | `total` di dalam `hitungTotal` (30000) menutupi `total` global (0). Function mencetak 30000 dan me-`return` 30000 (tidak tercetak karena pemanggilnya tidak mencetak). Setelah itu `console.log(total)` global → 0; `pajak` global → 0.1. |
| 1B | `let stok = 10` di dalam `if` menutupi `stok = 5` di luar. `stok = stok - 3` → 7 dicetak dari dalam blok; setelah `}`, `console.log(stok)` memakai yang luar → 5. |
| 2 | `A` dan `E` dicetak di luar. `proses()` → `console.log(pesan())`: `pesan()` dulu (cetak `B`, return `'C'`) → `console.log` luar cetak `C` → lanjut `D`. Urutan: A, E, B, C, D. |
| 3 | Bug: `let poin` di dalam `if` adalah variabel **baru** yang menutupi `poin` luar; setelah blok selesai, `poin` luar tetap 0. Perbaikan: jangan deklarasi ulang — isi `poin` luar (`poin = ...`) atau langsung `return` di dalam `if` lalu `return 0` di luar. |
| 4 | `hitungDiskon` = 10% kalau total ≥ 50000, selain itu 0. `hitungTotalBayar` menghitung total lalu `total - hitungDiskon(total)` — memanggil function yang sudah ada, tidak menulis ulang rumus 10%. |
| 5 | Menyusun tiga nilai (`total`, `diskon` dari `hitungDiskon(total)`, `bayar = total - diskon`) menjadi object dengan urutan properti `total`, `diskon`, `bayar`. |

**Kesalahan umum yang sudah terbukti di latihan ini**

- Mendeklarasikan `let` dengan nama sama di blok dalam → shadowing tanpa sadar (Tugas 3).
- Mengira `let`/`const` di dalam `if` membocorkan nilainya ke luar blok.
- Mengira `console.log(pesan())` mencetak `undefined` padahal `pesan()` punya `return`.
- Menyamakan urutan penulisan function dengan urutan eksekusi — yang menentukan adalah urutan
  **pemanggilan**.
- Lupa `return` di salah satu cabang → hasil `undefined`.
