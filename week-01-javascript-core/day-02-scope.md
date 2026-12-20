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
