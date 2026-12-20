# Week 05 — Review & Evaluasi Diri

Jangan isi checklist sebelum kamu benar-benar bisa menjelaskan tanpa membuka materi.

## 1. Ceklis Konsep

- [ ] Saya bisa menjelaskan beda kode sinkron dan asinkron.
- [ ] Saya bisa memprediksi urutan output yang berisi `setTimeout` dan Promise.
- [ ] Saya bisa membuat Promise dengan `resolve` / `reject`.
- [ ] Saya bisa memakai `.then()`, `.catch()`, dan tahu kenapa `return` di dalam `.then()` penting.
- [ ] Saya bisa menulis function `async` dan memakai `await`.
- [ ] Saya bisa menangani error Promise dengan `try/catch/finally`.
- [ ] Saya bisa memakai `JSON.stringify` dan `JSON.parse` dengan aman.
- [ ] Saya tahu arti status code 200, 404, 500 dan cara mengecek `response.ok`.
- [ ] Saya bisa mengambil data dengan `fetch` dan mengolah `response.json()`.
- [ ] Saya bisa menjelaskan kenapa `fetch` ke URL 404 tidak otomatis masuk `catch`.

## 2. Laporkan Hasil Latihan

Jalankan ketiga file dan catat ringkasannya:

| File | Wajib lulus | Bonus lulus | Catatan |
|---|---|---|---|
| `practices/day-13-practice.js` | ... / 12 | ... / 3 | |
| `practices/day-14-practice.js` | ... / 15 | ... / 2 | |
| `practices/day-15-practice.js` | ... / 11 | ... / 2 | butuh internet |

## 3. Pertanyaan Pemahaman (jawab tanpa buka materi)

1. Tulis urutan output dari kode berikut:
   ```js
   console.log('1');
   setTimeout(() => console.log('2'), 0);
   Promise.resolve().then(() => console.log('3'));
   console.log('4');
   ```
2. Apa yang terjadi kalau `resolve` tidak pernah dipanggil di dalam `new Promise(...)`?
3. Kenapa `reject(new Error('Stok habis'))` lebih baik daripada `reject('Stok habis')`?
4. Apa yang dikembalikan function `async` kalau di dalamnya ada `return 10`? Kalau `throw new Error('x')`?
5. Kenapa `const data = ambilProduk(1); console.log(data.nama);` menghasilkan `undefined`?
6. Apa perbedaan `await fetch(url)` dan `await response.json()`?
7. Tulis URL pencarian DummyJSON untuk kata kunci `mouse wireless` dengan limit 5, memakai
   `encodeURIComponent`.
8. Kenapa `fetch('https://dummyjson.com/products/999999')` tidak melempar error walau produknya
   tidak ada? Bagaimana cara mendeteksinya?
9. Kapan sebaiknya memakai `Promise.all`? Kapan sebaiknya berurutan dengan `await`?
10. Di `muatProdukAman`, kenapa `try` harus membungkus `fetch` **dan** pengecekan `response.ok`?

## 4. Tantangan Tanpa Panduan

Buat file baru `week-05-async-api/tantangan.js` yang dijalankan dengan Node. Tema: **Simulasi
pengiriman pesanan dengan Promise**, tanpa internet.

Data awal:

```js
const gudang = {
  Mouse: { harga: 85000, stok: 12 },
  Keyboard: { harga: 450000, stok: 3 },
  Monitor: { harga: 1750000, stok: 0 },
};
```

Buat function berikut:

1. `tunggu(ms)` → mengembalikan Promise yang resolve setelah `ms` milidetik (tanpa nilai).
2. `cekPesanan(nama, jumlah)` (async, menunggu `tunggu(100)` dulu sebelum memeriksa):
   - barang tidak ada → `throw new Error('Barang tidak ditemukan')`
   - `stok < jumlah` → `throw new Error('Stok kurang')`
   - valid → kembalikan `{ nama, jumlah, total: harga * jumlah }`
3. `prosesPesanan(nama, jumlah)` (async): panggil `cekPesanan` dalam `try/catch/finally`.
   - sukses → return `{ sukses: true, data }`
   - gagal → return `{ sukses: false, pesan: error.message }`
   - `finally` → `console.log('Selesai memproses ' + nama)`
4. `prosesBanyakPesanan(daftarPesanan)` (async): `daftarPesanan` berisi `{ nama, jumlah }`.
   Jalankan semua `prosesPesanan` **bersamaan** dengan `Promise.all`, lalu kembalikan array
   hasilnya.

Uji sendiri dengan:

- `prosesPesanan('Mouse', 2)` → `{ sukses: true, data: { nama: 'Mouse', jumlah: 2, total: 170000 } }`
- `prosesPesanan('Monitor', 1)` → `{ sukses: false, pesan: 'Stok kurang' }`
- `prosesPesanan('Printer', 1)` → `{ sukses: false, pesan: 'Barang tidak ditemukan' }`
- `prosesPesanan('Keyboard', 4)` → `{ sukses: false, pesan: 'Stok kurang' }`
- `prosesBanyakPesanan([{ nama: 'Mouse', jumlah: 1 }, { nama: 'Keyboard', jumlah: 2 }])` → array 2
  hasil, keduanya `sukses: true`.

Setelah selesai, minta mentor: "Cek tantangan Week 05 gw".

## 5. Refleksi

| Materi | Sudah paham? (Y/T) | Bagian yang masih bingung |
|---|---|---|
| Sinkron vs asinkron | | |
| Callback | | |
| Promise, `.then()` / `.catch()` | | |
| `async` / `await` | | |
| `try/catch/finally` | | |
| JSON | | |
| HTTP & status code | | |
| `fetch`, `response.ok`, `response.json()` | | |
| `Promise.all` | | |

Setelah semua "Sudah paham" terisi Y dan mentor sudah menguji pemahamanmu, baru centang Week 05
di `README.md`.
