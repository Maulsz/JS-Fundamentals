# Week 01 — Review & Evaluasi Diri

Jangan isi checklist sebelum kamu benar-benar bisa menjelaskan tanpa membuka materi.

## 1. Ceklis Konsep

Centang kalau kamu bisa **menjelaskan dengan kata-kata sendiri** dan **menunjukkan contohnya**.

- [ ] Saya bisa membuat function dengan parameter dan mengembalikan nilai dengan `return`.
- [ ] Saya bisa menjelaskan beda parameter dan argument.
- [ ] Saya bisa menjelaskan kenapa `return` berbeda dari `console.log()`.
- [ ] Saya tahu apa yang terjadi kalau `if` di dalam function tidak punya `return` di salah satu cabang.
- [ ] Saya bisa membedakan global scope, function scope, dan block scope.
- [ ] Saya bisa menjelaskan shadowing (variabel dalam menutupi variabel luar).
- [ ] Saya tahu isi function baru jalan saat dipanggil, bukan saat ditulis.
- [ ] Saya bisa menelusuri urutan output saat function memanggil function lain.
- [ ] Saya bisa memakai default parameter dan tahu kapan default dipakai.
- [ ] Saya bisa menulis validasi dengan `typeof`, `trim()`, `Number.isInteger()`.
- [ ] Saya bisa memakai guard clause supaya kode tidak bersarang dalam.

## 2. Laporkan Hasil Latihan

Jalankan ketiga file dan tulis hasil ringkasannya:

| File | Wajib lulus | Bonus lulus | Catatan |
|---|---|---|---|
| `day-01-practice.js` | ... / 7 | ... / 4 | |
| `day-02-practice.js` | ... / 13 | ... / 3 | |
| `day-03-practice.js` | ... / 40 | ... / 5 | |

## 3. Pertanyaan Pemahaman (jawab tanpa buka materi)

Kirim jawabanmu ke mentor, atau tulis di bawah pertanyaannya:

1. Apa yang dikembalikan sebuah function kalau tidak ada `return` di dalamnya?
2. Buat contoh singkat: function yang boleh mengembalikan nilai berbeda di dua cabang `if` berbeda.
3. Kenapa kode ini mencetak `0`, bukan `20`?
   ```js
   let total = 0;
   function hitung() {
     let total = 20;
     return total;
   }
   hitung();
   console.log(total);
   ```
4. Apa beda `let stok` di dalam `if` dengan `let stok` di luar `if`?
5. Kapan nilai default parameter dipakai, dan kapan TIDAK dipakai?
6. Kenapa `if ('   ')` dianggap benar, dan kenapa itu berbahaya untuk validasi nama?
7. Apa yang terjadi kalau `validasiNama(123)` langsung memanggil `nama.trim()`?
8. Kenapa urutan pengecekan di `validasiTransaksi` memengaruhi pesan yang dikembalikan?

## 4. Tantangan Tanpa Panduan

Buat file baru `week-01-javascript-core/tantangan.js` (boleh kamu buat sendiri), lalu tulis function:

`hitungBiayaParkir(lamaJam, isMember = false)`

Ketentuan:

- `lamaJam` adalah bilangan bulat minimal 1.
- Jam pertama: Rp5.000.
- Setiap jam berikutnya: Rp3.000 per jam.
- Member mendapat potongan 20% dari total biaya.
- Kembalikan total biaya parkir (angka).

Test case (tulis sendiri tesnya, atau minta mentor memeriksa):

```js
hitungBiayaParkir(1);         // 5000
hitungBiayaParkir(3);         // 11000
hitungBiayaParkir(3, true);   // 8800
hitungBiayaParkir(10, true);  // 25600
```

Kalau sudah selesai, kirim ke mentor: "Cek tantangan Week 01 gw". Minta petunjuk kalau stuck,
jangan minta jawaban.

## 5. Refleksi

| Materi | Sudah paham? (Y/T) | Bagian yang masih bingung |
|---|---|---|
| Function, parameter, argument, return | | |
| `return` vs `console.log()` | | |
| Scope & shadowing | | |
| Alur eksekusi | | |
| Conditional & guard clause | | |
| Validasi data | | |

Setelah kolom "Sudah paham" terisi semua dan mentor sudah menguji pemahamanmu, baru centang
Week 01 di `README.md`.
