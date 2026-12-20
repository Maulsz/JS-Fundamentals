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
