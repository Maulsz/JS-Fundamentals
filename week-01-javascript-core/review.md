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

## 6. Catatan Tantangan Tanpa Panduan — `hitungBiayaParkir`

File: `week-01-javascript-core/tantangan.js`. Semua test case lulus:

| Panggilan | Hasil | Harapan | Status |
|---|---|---|---|
| `hitungBiayaParkir(1)` | 5000 | 5000 | LULUS |
| `hitungBiayaParkir(3)` | 11000 | 11000 | LULUS |
| `hitungBiayaParkir(3, true)` | 8800 | 8800 | LULUS |
| `hitungBiayaParkir(10, true)` | 25600 | 25600 | LULUS |

Kode akhir:

```js
function hitungBiayaParkir(lamaJam, isMember = false) {
  if (!Number.isInteger(lamaJam) || lamaJam <= 0) {
    return "Angka Tidak Valid";
  }
  let tambahJamBerikutnya = 3000;
  const jamPertama = 5000;

  let presentasePotongan = 0;

  if (isMember) {
    presentasePotongan += 20;
  } else {
    presentasePotongan += 0;
  }

  let total = jamPertama + (lamaJam - 1) * tambahJamBerikutnya;
  let diskon = (total * presentasePotongan) / 100;
  return total - diskon;
}
```

### 6.1 Alur eksekusi

1. **Validasi input (guard clause)** — kalau `lamaJam` bukan bilangan bulat **atau** ≤ 0, langsung
   `return "Angka Tidak Valid"` dan sisa kode tidak dijalankan. `||` dipakai karena cukup salah
   satu kondisi buruk untuk menolak. `Number.isInteger` menolak `2.5`, `'3'`, `NaN`;
   `lamaJam <= 0` menolak `0` dan angka negatif.
2. **Siapkan tarif** — jam pertama Rp5.000; setiap jam berikutnya Rp3.000 per jam.
3. **Tentukan persentase potongan** — nilai awal `0` (aman untuk non-member); kalau `isMember`
   bernilai `true`, menjadi `20` (persen).
4. **Hitung total biaya dasar** — jam pertama + sisa jam × tarif per jam:
   `jamPertama + (lamaJam - 1) * 3000`. Dikurangi 1 karena jam pertama sudah dihitung dengan
   tarif Rp5.000. Contoh: 3 jam → `5000 + 2 × 3000 = 11000`; 10 jam → `5000 + 9 × 3000 = 32000`.
5. **Hitung diskon** — `(total * persentase) / 100`. Non-member: 0; member: 20% dari total.
6. **Kembalikan `total - diskon`** — harga akhir yang dibayar. Contoh 10 jam member:
   `32000 - 6400 = 25600`.

### 6.2 Jejak eksekusi per test case

| Panggilan | Validasi | Total dasar | % potongan | Diskon | Return |
|---|---|---|---|---|---|
| `(1)` | lolos | `5000 + 0 × 3000 = 5000` | 0 | 0 | 5000 |
| `(3)` | lolos | `5000 + 2 × 3000 = 11000` | 0 | 0 | 11000 |
| `(3, true)` | lolos | 11000 | 20 | 2200 | 8800 |
| `(10, true)` | lolos | `5000 + 9 × 3000 = 32000` | 20 | 6400 | 25600 |
| `(0)` | gagal (≤ 0) | — | — | — | `"Angka Tidak Valid"` |
| `(2.5)` | gagal (bukan integer) | — | — | — | `"Angka Tidak Valid"` |

### 6.3 Kenapa harus dibuat begitu

- **`lamaJam - 1`** — jam pertama sudah masuk ke `jamPertama`; yang dikali Rp3.000 hanya jam
  sisanya. Kalau memakai `lamaJam` langsung, jam pertama terhitung dua kali.
- **`||` di validasi** — dua-duanya kondisi gagal; dengan `&&`, input seperti `0` atau `2.5`
  bisa lolos.
- **`presentasePotongan = 0` sebagai nilai awal** — kalau tidak diberi nilai, isinya
  `undefined` → perhitungan jadi `NaN`.
- **`total - diskon`** — `(total * persentase) / 100` menghasilkan **nilai diskonnya**, bukan
  harga yang harus dibayar; harga bayar = total dikurangi diskon.
- **`isMember = false`** — kalau argument ketiga tidak dikirim, dianggap non-member.
- **`let` vs `const`** — hanya variabel yang nilainya diisi ulang yang perlu `let`; sisanya boleh
  `const`.

### 6.4 Yang bisa dirapikan (opsional, bukan bug)

- `let tambahJamBerikutnya`, `let total`, `let diskon` tidak diubah setelah diisi → bisa `const`.
- Blok `else { presentasePotongan += 0; }` tidak perlu karena nilai awalnya sudah `0`.
- `presentasePotongan += 20` bisa ditulis `presentasePotongan = 20` karena sebelumnya `0`
  (atau versi ringkas: `const presentasePotongan = isMember ? 20 : 0;`).
- Nama `tambahJamBerikutnya` lebih jelas jika dinamai `tarifJamBerikutnya` — isinya tarif per
  jam, bukan jumlah jam.
- Mengembalikan `"Angka Tidak Valid"` (string) untuk input salah adalah pilihan desain; jalur
  ini tidak diuji test case. Untuk latihan ini tidak masalah, tapi kalau pemanggil butuh angka,
  pertimbangkan nilai yang konsisten tipenya.
