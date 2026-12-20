# Day 03 — Parameter Lanjutan, Conditional & Logical Thinking

> Materi utama: **default parameter, guard clause, operator logika, validasi data**
> Latihan: [day-03-practice.js](day-03-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Memakai **default parameter** dan tahu kapan default dipakai.
- Tahu apa yang terjadi kalau argument kurang atau lebih.
- Menulis conditional dengan **guard clause** (return lebih awal) supaya kode datar dan mudah dibaca.
- Menggabungkan kondisi dengan `&&`, `||`, `!` secara tepat.
- Memvalidasi data: cek tipe (`typeof`), angka bulat (`Number.isInteger`), dan string kosong (`trim`).

---

## 1. Argument Kurang atau Lebih

JavaScript tidak error kalau jumlah argument tidak cocok dengan parameter.

```js
function perkalian(a, b) {
  return a * b;
}

console.log(perkalian(4, 5));     // 20
console.log(perkalian(4));        // NaN   <- b bernilai undefined
console.log(perkalian(4, 5, 99)); // 20    <- argument ke-3 diabaikan
```

- Argument **kurang** → parameter yang tidak dapat nilai menjadi `undefined`.
- Argument **lebih** → dibuang, tidak ada parameter penampungnya (kecuali pakai rest parameter, dibahas Week 02).

Ini penting saat validasi: `harga` bisa saja `undefined` kalau pemanggil lupa mengirimnya.

---

## 2. Default Parameter

Kamu bisa memberi nilai bawaan untuk parameter:

```js
function buatLabel(nama, tipe = 'reguler') {
  return nama + ' - ' + tipe;
}

console.log(buatLabel('Rina'));             // Rina - reguler
console.log(buatLabel('Rina', 'member'));   // Rina - member
console.log(buatLabel('Rina', ''));         // Rina -   <- '' bukan undefined, default TIDAK dipakai
```

Default hanya dipakai kalau argument bernilai `undefined` (tidak dikirim, atau dikirim `undefined`).
Kalau argument-nya `''`, `0`, atau `null`, default **tidak** menggantikannya.

Parameter dengan default sebaiknya ditaruh di belakang:

```js
function hitungOngkir(beratKg, kota = 'Bandung', isMember = false) { /* ... */ }
```

---

## 3. Truthy & Falsy Singkat

Di dalam `if (...)`, JavaScript mengubah nilai menjadi `true` atau `false`. Yang dianggap **falsy**:
`false`, `0`, `-0`, `''` (string kosong), `null`, `undefined`, `NaN`. Selain itu **truthy**.

```js
if ('Rina') console.log('nama diisi');   // jalan
if ('') console.log('tidak jalan');      // string kosong -> falsy
if (0) console.log('tidak jalan');       // 0 -> falsy
if ('   ') console.log('jalan');         // spasi dianggap isi! -> truthy
```

Karena `'   '` (spasi doang) dianggap truthy, untuk input teks lebih aman cek `nama.trim().length`.

---

## 4. Guard Clause — Return Lebih Awal

Kalau kondisi gagal, langsung `return` dan keluar. Sisa function jadi datar (tidak bersarang dalam).

```js
function cekAksesUmur(umur) {
  if (umur < 13) {
    return 'Belum cukup umur';
  }
  if (umur < 18) {
    return 'Butuh izin orang tua';
  }
  return 'Boleh masuk';
}

console.log(cekAksesUmur(10)); // Belum cukup umur
console.log(cekAksesUmur(15)); // Butuh izin orang tua
console.log(cekAksesUmur(20)); // Boleh masuk
```

Bandingkan dengan versi bersarang:

```js
function cekAksesUmurBersarang(umur) {
  if (umur < 13) {
    return 'Belum cukup umur';
  } else {
    if (umur < 18) {
      return 'Butuh izin orang tua';
    } else {
      return 'Boleh masuk';
    }
  }
}
```

Hasilnya sama, tapi versi guard clause lebih enak dibaca. Urutan pengecekan penting: cek kondisi
paling awal dulu, `return` terakhir adalah "semua kondisi lolos".

---

## 5. Menggabungkan Kondisi: `&&`, `||`, `!`

```js
const total = 60000;
const isMember = true;

if (total >= 50000 && isMember) {
  console.log('Dapat diskon tambahan'); // jalan: dua-duanya true
}

const stok = 0;
if (stok <= 0 || stok > 100) {
  console.log('Stok tidak wajar'); // jalan: stok <= 0 true
}

const sudahBayar = false;
if (!sudahBayar) {
  console.log('Silakan bayar dulu'); // ! membalik false -> true
}
```

- `&&` (AND) → true kalau **kedua** sisi true.
- `||` (OR) → true kalau **salah satu** true.
- `!` (NOT) → membalik nilai boolean.

**Short-circuit:** JavaScript berhenti mengevaluasi kalau hasilnya sudah pasti. Pada
`total >= 50000 && isMember`, kalau `total >= 50000` false, `isMember` tidak dicek. Ini berguna
untuk "cek aman dulu, baru pakai":

```js
// typeof nama dicek dulu; kalau bukan string, nama.trim() tidak dijalankan
if (typeof nama === 'string' && nama.trim().length >= 3) {
  // ...
}
```

---

## 6. Validasi Data Dasar

Tiga alat yang sering dipakai:

```js
console.log(typeof 'Rina');          // 'string'
console.log(typeof 12000);           // 'number'
console.log(Number.isInteger(5));    // true  (bilangan bulat)
console.log(Number.isInteger(5.5));  // false
console.log(Number.isInteger('5'));  // false (string bukan number)
console.log(Number.isNaN(NaN));      // true  (NaN = Not a Number)

console.log('  Rina  '.trim());       // 'Rina'
console.log('  Rina  '.trim().length); // 4
```

Contoh function validasi kecil (kasus berbeda dari latihan):

```js
function validasiKodePos(kode) {
  if (typeof kode !== 'string') {
    return false;
  }
  const bersih = kode.trim();
  return bersih.length === 5 && !Number.isNaN(Number(bersih));
}

console.log(validasiKodePos('40123'));   // true
console.log(validasiKodePos(' 40123 ')); // true
console.log(validasiKodePos('4012'));    // false
console.log(validasiKodePos(40123));     // false
console.log(validasiKodePos('4012a'));   // false
```

Perhatikan polanya: **cek tipe dulu**, baru panggil method string seperti `.trim()`. Kalau tidak,
`validasiKodePos(40123)` akan error karena angka tidak punya method `trim`.

---

## 7. Kesalahan Umum

1. **Menulis `=` di dalam `if`** (`if (nama = 'Rina')`) → itu assignment, bukan perbandingan. Selalu `===`.
2. **Lupa `return` di jalur gagal** → function lanjut ke bawah dan mengembalikan hasil yang salah.
3. **`if (nama)` untuk cek input teks** → string berisi spasi `'   '` dianggap truthy. Pakai `nama.trim()`.
4. **Memanggil `.trim()` tanpa cek tipe** → error kalau nilainya `undefined`, `null`, atau angka.
5. **Mengira default parameter menggantikan `''`, `0`, `null`** → default hanya untuk `undefined`.
6. **Urutan pengecekan kacau** → mengembalikan pesan yang salah saat ada dua kesalahan sekaligus. Sepakati urutan prioritas dengan jelas.
7. **`if` bersarang terlalu dalam** → susah dibaca. Ganti dengan guard clause.
8. **Memakai `==`** → longgar dan bisa mengejutkan (`0 == ''` itu true, `null == undefined` itu true). Pakai `===` / `!==`.
9. **Dua `return` terpisah tapi salah satunya tidak mungkin tercapai** → baca ulang alur eksekusinya.

---

## 8. Latihan

Buka [day-03-practice.js](day-03-practice.js). Kasus: **validasi transaksi kasir**.

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `validasiNama(nama)` | `true` kalau `nama` string dan panjang setelah `trim` minimal 3 |
| 2 (wajib) | `validasiJumlah(jumlah)` | `true` kalau `jumlah` bilangan bulat 1–99 |
| 3 (wajib) | `validasiTransaksi(nama, harga, jumlah)` | Kembalikan `'VALID'` atau pesan error pertama: `'Nama tidak valid'`, `'Jumlah tidak valid'`, `'Harga tidak valid'` (urutan cek: nama → jumlah → harga). Harga valid = number, bukan NaN, dan > 0 |
| 4 (wajib) | `hitungTotalBayar(harga, jumlah, isMember = false)` | total = harga × jumlah; diskon dasar 15% kalau total ≥ 100000, 10% kalau total ≥ 50000, else 0%; member dapat tambahan 5% (persentase dijumlah dulu, baru dikalikan total). Kembalikan total − diskon |
| 5 (bonus) | `hitungTotalBayarMaks(harga, jumlah, isMember = false)` | Seperti Tugas 4, tapi diskon maksimal Rp50.000 |

Detail lengkap dan contoh ada di file latihan.

Jalankan:

```bash
node week-01-javascript-core/day-03-practice.js
```

## 9. Hasil yang Diharapkan

```js
validasiNama('Budi');        // true
validasiNama('Al');          // false
validasiNama('   ');         // false
validasiNama(123);           // false

validasiJumlah(1);           // true
validasiJumlah(99);          // true
validasiJumlah(0);           // false
validasiJumlah(100);         // false
validasiJumlah(2.5);         // false
validasiJumlah('3');         // false

validasiTransaksi('Budi', 12000, 3);      // 'VALID'
validasiTransaksi('Al', 12000, 3);        // 'Nama tidak valid'
validasiTransaksi('Budi', 12000, 0);      // 'Jumlah tidak valid'
validasiTransaksi('Budi', -5000, 2);      // 'Harga tidak valid'
validasiTransaksi('Al', -5000, 0);        // 'Nama tidak valid'  <- urutan prioritas

hitungTotalBayar(30000, 3, false);        // 81000
hitungTotalBayar(30000, 3, true);         // 76500
hitungTotalBayar(25000, 4, false);        // 85000
hitungTotalBayar(25000, 4, true);         // 80000
hitungTotalBayar(10000, 2, true);         // 19000
hitungTotalBayar(30000, 3);               // 81000  <- default isMember = false
```

Semua tes wajib harus `LULUS` sebelum lanjut ke Week 02.

## 10. Tantangan Tambahan (Bonus)

Ada di file latihan: `hitungTotalBayarMaks` — diskon dibatasi maksimal Rp50.000. Butuh `Math.min`
atau `if` tambahan. Contoh: `hitungTotalBayarMaks(500000, 1, true)` → `450000`.

## 11. Sebelum Lanjut, Cek Diri Sendiri

- Kenapa `validasiNama(123)` tidak boleh langsung memanggil `nama.trim()`?
- Apa bedanya `if (nama)` dengan `if (typeof nama === 'string' && nama.trim().length >= 3)`?
- Kenapa urutan pengecekan di `validasiTransaksi` penting?
- Pada `hitungTotalBayar(30000, 3, true)`, kenapa diskonnya 15% dan bukan 10% lalu 5% terpisah?
- Kapan nilai default `isMember = false` dipakai?
