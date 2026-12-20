# Day 13 — Synchronous vs Asynchronous, Callback & Promise

> Materi utama: **async dasar, callback, Promise, `.then()` / `.catch()`**
> Latihan: [../practices/day-13-practice.js](../practices/day-13-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Menjelaskan beda kode **sinkron** dan **asinkron**.
- Memprediksi urutan output saat ada `setTimeout` dan Promise.
- Memakai **callback** dan tahu masalahnya.
- Membuat **Promise** dengan `new Promise((resolve, reject) => ...)`.
- Memakai `.then()`, `.catch()`, dan chaining.

---

## 1. Sinkron vs Asinkron

**Sinkron** = dikerjakan berurutan, baris berikutnya menunggu baris sebelumnya selesai.
**Asinkron** = pekerjaan yang butuh waktu (ambil data, baca file, timer) dijalankan tanpa
menghentikan baris berikutnya.

```js
console.log('1 - mulai');

setTimeout(function () {
  console.log('2 - dari setTimeout');
}, 1000);

console.log('3 - setelah setTimeout ditulis');

// Output:
// 1 - mulai
// 3 - setelah setTimeout ditulis
// (1 detik kemudian) 2 - dari setTimeout
```

`setTimeout(callback, ms)` menjadwalkan `callback` untuk dijalankan setelah ±`ms` milidetik.
Kode setelahnya **tidak menunggu** — langsung lanjut.

Analogi: pesan makanan di kasir. Kamu tetap bisa cari meja dan ngobrol (baris berikutnya jalan),
pesanan datang belakangan (callback dipanggil).

---

## 2. Callback

Callback = function yang dikirim sebagai argument, lalu dipanggil ketika proses selesai.

```js
function antarPaket(namaPaket, callback) {
  console.log('Mulai mengantar ' + namaPaket + '...');

  setTimeout(function () {
    callback(namaPaket + ' sudah diterima');
  }, 500);
}

antarPaket('Paket A', function (pesan) {
  console.log(pesan); // (0,5 detik kemudian) Paket A sudah diterima
});

console.log('Kasir lanjut melayani pembeli lain');
```

Urutan: `Mulai mengantar Paket A...` → `Kasir lanjut melayani pembeli lain` → (0,5 dtk) `Paket A sudah diterima`.

**Masalah callback:** kalau ada banyak langkah berurutan yang saling bergantung, callback jadi
bersarang dan sulit dibaca (sering disebut *callback hell*). Karena itu ada Promise.

---

## 3. Promise

Promise = object yang mewakili hasil sebuah proses asinkron **yang belum selesai**.
Statusnya salah satu dari:

- **pending** — belum selesai.
- **fulfilled** — berhasil → nilainya keluar lewat `resolve(nilai)`.
- **rejected** — gagal → alasannya keluar lewat `reject(new Error('...'))`.

```js
function cekJadwalKereta(kode) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (kode === 'KRL-01') {
        resolve({ kode: 'KRL-01', kursi: 24 }); // berhasil
      } else {
        reject(new Error('Jadwal tidak tersedia')); // gagal
      }
    }, 300);
  });
}
```

Isi function `(resolve, reject) => { ... }` disebut **executor** — dijalankan langsung saat
`new Promise(...)` dibuat. Kamu yang memutuskan kapan dan bagaimana Promise selesai.

### Memakai Promise: `.then()` dan `.catch()`

```js
cekJadwalKereta('KRL-01')
  .then(function (hasil) {
    console.log('Kursi ' + hasil.kode + ': ' + hasil.kursi); // Kursi KRL-01: 24
  })
  .catch(function (error) {
    console.log('Gagal: ' + error.message);
  });

cekJadwalKereta('KRL-99')
  .then(function (hasil) {
    console.log('Kursi ' + hasil.kode + ': ' + hasil.kursi); // tidak jalan
  })
  .catch(function (error) {
    console.log('Gagal: ' + error.message); // Gagal: Jadwal tidak tersedia
  });
```

- `.then(fn)` → dijalankan saat **fulfilled**, menerima nilainya.
- `.catch(fn)` → dijalankan saat **rejected**, menerima alasan error (`error.message`).
- `.finally(fn)` → selalu dijalankan (sukses maupun gagal), tidak menerima nilai.

### Chaining

`.then()` mengembalikan Promise baru berisi nilai yang di-**return** dari callback-nya.
Kalau yang di-return adalah Promise, Promise berikutnya menunggu itu selesai.

```js
cekJadwalKereta('KRL-01')
  .then(function (hasil) {
    return hasil.kursi * 2; // nilai ini diteruskan ke .then berikutnya
  })
  .then(function (kursiGanda) {
    console.log(kursiGanda); // 48
  })
  .catch(function (error) {
    console.log('Gagal: ' + error.message);
  });
```

Kalau lupa `return`, `.then()` berikutnya menerima `undefined` — ini kesalahan paling umum.

---

## 4. Urutan Eksekusi: Promise vs `setTimeout`

```js
console.log('A');

setTimeout(function () {
  console.log('B');
}, 0);

Promise.resolve().then(function () {
  console.log('C');
});

console.log('D');
```

Output: `A`, `D`, `C`, `B`.

Alasannya: kode utama (sinkron) selesai dulu (`A`, `D`). Setelah itu JavaScript menjalankan
antrean **microtask** (callback `.then()` → `C`), baru **macrotask** (`setTimeout` → `B`),
walaupun `setTimeout` diberi delay `0`.

---

## 5. Kesalahan Umum

1. **Lupa `return` di dalam `.then()`** → `.then()` berikutnya menerima `undefined`.
2. **Lupa memanggil `resolve`/`reject`** → Promise menggantung selamanya (pending).
3. **Lupa `.catch()`** → kalau gagal, muncul `UnhandledPromiseRejection`.
4. **`throw` di dalam `setTimeout` bukan rejection** → Promise tidak otomatis menangkap error di dalam callback timer. Panggil `reject(new Error(...))`.
5. **Mengira `resolve` menghentikan kode di bawahnya** → tetap pakai `return resolve(...)` atau `if/else` supaya kode setelahnya tidak jalan.
6. **Mengira callback `.then` jalan sebelum kode sinkron selesai** → tidak; kode sinkron selalu selesai dulu.
7. **Memakai `resolve` dua kali** → panggilan kedua diabaikan.
8. **`reject('pesan')` tanpa `new Error`** → bisa, tapi lebih baik `new Error('pesan')` supaya ada `error.message` dan stack trace.
9. **Callback bersarang terlalu dalam** → pertanda perlu Promise / async-await.

---

## 6. Latihan

Buka [../practices/day-13-practice.js](../practices/day-13-practice.js). Semua simulasi memakai
`setTimeout` 20ms (tanpa internet). Data stok: `{ Mouse: 12, Keyboard: 3, Monitor: 0 }`.

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `prosesPesanan(nama, callback)` | Setelah 20ms, panggil `callback('Pesanan <nama> siap')` |
| 2 (wajib) | `cekStok(nama)` | Promise: resolve `{ nama, stok }` kalau ada & stok > 0; reject `Error('Stok habis')` kalau stok 0; reject `Error('Barang tidak ditemukan')` kalau nama tidak ada |
| 3 (wajib) | `hitungTotalBayar(harga, jumlah)` | Promise: validasi `Error('Harga tidak valid')` / `Error('Jumlah tidak valid')`, else resolve `harga * jumlah` |
| 4 (wajib) | `prediksiUrutan` | Isi array urutan output potongan kode di file latihan |
| 5 (bonus) | `ambilBarang(nama)` | Pakai `cekStok` + `.then()`/`.catch()`: sukses → `'<nama> tersedia: <stok>'`, gagal → `'Gagal: <error.message>'` |

Jalankan:

```bash
node week-05-async-api/practices/day-13-practice.js
```

## 7. Hasil yang Diharapkan

```js
// Tugas 1
prosesPesanan('Kopi', (pesan) => console.log(pesan)); // 'Pesanan Kopi siap'

// Tugas 2
cekStok('Mouse');   // resolve { nama: 'Mouse', stok: 12 }
cekStok('Monitor'); // reject Error('Stok habis')
cekStok('Printer'); // reject Error('Barang tidak ditemukan')
cekStok('Keyboard').then((h) => h.stok); // 3

// Tugas 3
hitungTotalBayar(12000, 3);   // resolve 36000
hitungTotalBayar(12000, 3).then((t) => t * 2); // 72000
hitungTotalBayar(0, 3);       // reject Error('Harga tidak valid')
hitungTotalBayar(12000, 0);   // reject Error('Jumlah tidak valid')
hitungTotalBayar(12000, 2.5); // reject Error('Jumlah tidak valid')

// Tugas 4
prediksiUrutan; // ['A', 'D', 'C', 'B']

// Tugas 5 (bonus)
ambilBarang('Mouse');   // 'Mouse tersedia: 12'
ambilBarang('Monitor'); // 'Gagal: Stok habis'
ambilBarang('Printer'); // 'Gagal: Barang tidak ditemukan'
```

## 8. Tantangan Tambahan (Bonus)

`ambilBarang(nama)` di file latihan. Tidak boleh memakai `async/await` (itu materi besok) — pakai
`.then()` dan `.catch()`.

## 9. Sebelum Lanjut, Cek Diri Sendiri

- Kenapa `setTimeout(..., 0)` tetap jalan setelah `Promise.resolve().then(...)`?
- Apa yang terjadi kalau `resolve` tidak pernah dipanggil?
- Di `new Promise((resolve, reject) => ...)`, siapa yang memanggil `resolve`? Kapan?
- Apa bedanya `.then()` yang tidak me-`return` apa pun dengan yang me-`return` nilai?
- Kenapa `reject(new Error('...'))` lebih baik daripada `reject('...')`?
