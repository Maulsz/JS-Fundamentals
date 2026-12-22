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

## 12. Tanya Jawab dari Kode Latihan

Catatan pertanyaan setelah `day-03-practice.js` lulus semua tes (Wajib 40/40, Bonus 5/5).

### 12.1 Kenapa `validasiJumlah` memakai `&&`, bukan `||`?

Kode Tugas 2:

```js
function validasiJumlah(jumlah) {
  if (Number.isInteger(jumlah) && jumlah >= 1 && jumlah <= 99) {
    return true;
  } else {
    return false;
  }
}
```

`&&` (AND) dipakai karena ketiga syarat harus benar **semua** supaya hasilnya `true`:

1. `jumlah` bilangan bulat,
2. minimal `1`,
3. maksimal `99`.

Kalau memakai `||` (OR), hasilnya jadi `true` kalau **salah satu** syarat benar — itu salah,
karena angka yang jelas tidak valid ikut lolos:

| `jumlah` | `isInteger` | `>= 1` | `<= 99` | dengan `&&` | dengan `||` (salah) |
|---|---|---|---|---|---|
| `50` | true | true | true | **true** (benar) | true |
| `0` | true | false | true | **false** (benar) | true ← padahal tidak valid |
| `100` | true | true | false | **false** (benar) | true ← padahal tidak valid |
| `2.5` | false | true | true | **false** (benar) | true ← padahal tidak valid |
| `'3'` | false | true | true | **false** (benar) | true ← padahal tidak valid |
| `-1` | true | false | true | **false** (benar) | true ← padahal tidak valid |

Kapan `||` dipakai? Saat kamu mengecek kondisi **gagal** (cukup satu yang benar → langsung
tolak), misalnya versi guard clause:

```js
function validasiJumlahVersiGuard(jumlah) {
  if (!Number.isInteger(jumlah)) {
    return false;
  }
  if (jumlah < 1 || jumlah > 99) { // di luar rentang: di bawah 1 ATAU di atas 99
    return false;
  }
  return true;
}
```

Intinya: `&&` untuk "semua syarat harus terpenuhi", `||` untuk "cukup satu kondisi bermasalah".

### 12.2 Apa itu `Number.isInteger` dan kenapa ditulis pakai `Number.`?

Di JavaScript, angka seperti `5` adalah tipe primitif `number`. JavaScript menyediakan object
bawaan bernama `Number` sebagai "kotak alat" berisi fungsi-fungsi bantu untuk angka:

- `Number.isInteger(x)` → apakah `x` bilangan bulat?
- `Number.isNaN(x)` → apakah `x` bernilai `NaN`?
- `Number.isFinite(x)` → apakah `x` angka hingga (bukan `Infinity`)?
- `Number('5')` → mengubah string jadi angka `5`.

Karena itu cara memanggilnya `Number.isInteger(jumlah)`, bukan `jumlah.isInteger()` —
`isInteger` bukan method milik nilai angka, tapi alat di object `Number`.

```js
console.log(Number.isInteger(5));         // true
console.log(Number.isInteger(5.5));       // false
console.log(Number.isInteger('5'));       // false (tidak mengubah string jadi angka dulu)
console.log(Number.isInteger(NaN));       // false
console.log(Number.isInteger(Infinity));  // false
```

Kenapa perlu, padahal sudah ada `typeof jumlah === 'number'`? Karena `typeof` hanya mengecek
tipenya. `2.5`, `NaN`, dan `Infinity` semuanya bertipe `'number'`. `Number.isInteger` sekaligus
menyaring: harus number asli, bulat, bukan `NaN`/`Infinity`, dan tidak mau mengubah string
seperti `'3'` jadi angka.

### 12.3 Kenapa cek `harga` memakai `||`? Apa itu `NaN` dan `Number.isNaN`?

Potongan logika cek harga di Tugas 3 (dibungkus function supaya bisa dijalankan):

```js
function cekHarga(harga) {
  if (typeof harga !== "number" || Number.isNaN(harga) || harga <= 0) {
    return "Harga tidak valid";
  }
  return "VALID";
}
```

Di sini yang dicek adalah kondisi **gagal**. Kalau **salah satu saja** dari tiga hal buruk ini
benar, harga tidak valid → pakai `||` (OR):

1. tipenya bukan number → `typeof harga !== 'number'`,
2. nilainya `NaN` → `Number.isNaN(harga)`,
3. nilainya nol atau negatif → `harga <= 0`.

Beda sudut pandang dengan Tugas 2: Tugas 2 mengecek kondisi **berhasil** (semua harus benar →
`&&`); Tugas 3 mengecek kondisi **gagal** (cukup satu benar → `||`).

**Apa itu `NaN`?** `NaN` = *Not a Number*, nilai bertipe `number` yang muncul dari operasi angka
yang tidak masuk akal, misalnya `0 / 0`, `Number('abc')`, atau `undefined + 1`. Yang menjebak:

- `typeof NaN` adalah `'number'` → lolos dari cek `typeof harga !== 'number'`.
- Semua perbandingan dengan `NaN` hasilnya `false`, termasuk `NaN <= 0` → `false`!

Jadi kalau `NaN` tidak dicek terpisah dengan `Number.isNaN`, harga `NaN` bisa lolos dari
`harga <= 0`. Itulah kenapa `Number.isNaN(harga)` harus ada.

**Kenapa `Number.isNaN`, bukan `isNaN` biasa?** `isNaN('abc')` mengubah dulu argumennya ke angka
(`Number('abc')` → `NaN`) lalu menghasilkan `true`, padahal `'abc'` bukan number. Sedangkan
`Number.isNaN('abc')` → `false`; dia hanya `true` untuk nilai `NaN` asli. Perilakunya konsisten
dengan `Number.isInteger`.

Jejak cek harga di `validasiTransaksi`:

| `harga` | `typeof !== 'number'` | `Number.isNaN` | `<= 0` | Hasil |
|---|---|---|---|---|
| `'12000'` | true | (tidak dicek — short-circuit) | — | `'Harga tidak valid'` |
| `NaN` | false | true | false | `'Harga tidak valid'` |
| `0` | false | false | true | `'Harga tidak valid'` |
| `-5000` | false | false | true | `'Harga tidak valid'` |
| `12000` | false | false | false | lanjut → `'VALID'` |

### 12.4 Alur & logic `hitungTotalBayar` (Tugas 4)

Kode Tugas 4:

```js
function hitungTotalBayar(harga, jumlah, isMember = false) {
  const total = harga * jumlah;
  let presentaseDiskon = 0;

  if (total >= 100000) {
    presentaseDiskon = 15;
  } else if (total >= 50000) {
    presentaseDiskon = 10;
  }

  if (isMember) {
    presentaseDiskon += 5;
  }
  let diskon = (total * presentaseDiskon) / 100;
  let totalAkhir = total - diskon;

  return totalAkhir;
}
```

Alurnya enam langkah:

1. **Hitung total** = `harga * jumlah` (disimpan `const` karena tidak berubah).
2. **Siapkan persentase dasar dengan nilai awal `0`** → `let presentaseDiskon = 0;`.
   Ini sekaligus menangani kasus total < 50000 (diskon 0%) tanpa perlu cabang `else`.
3. **Tentukan persentase dasar dari total**: cek `>= 100000` dulu (15%), baru `else if
   >= 50000` (10%). Urutan ini penting — kalau dibalik, total 120000 akan masuk ke cabang
   `>= 50000` (10%) dan cabang 15% tidak pernah tercapai. `else if` memastikan hanya satu
   persentase dasar yang dipilih.

   Contoh konkret `hitungTotalBayar(30000, 4, false)` (total = 120000):

   | Urutan pengecekan | Cabang yang dipakai | Diskon | Hasil |
   |---|---|---|---|
   | `>= 100000` dulu (benar) | 15% | 18000 | **102000** |
   | `>= 50000` dulu (salah) | 10% | 12000 | **108000** |

   Jadi kalau urutannya dibalik, function tetap mengembalikan angka (tidak error), tapi angkanya
   salah: 108000 padahal seharusnya 102000.
4. **Tambahkan 5 kalau member**, SETELAH persentase dasar ditentukan. Kalau ditaruh sebelum
   langkah 3, nilainya akan tertimpa oleh persentase dasar. `presentaseDiskon += 5;` artinya
   "tambahkan 5 lalu simpan kembali ke variabel" (sama dengan `presentaseDiskon =
   presentaseDiskon + 5`). Kalau ditulis `presentaseDiskon + 5;` tanpa `=`, hasilnya dibuang
   dan variabel tidak berubah. Karena basisnya 0 pun bisa kena +5 (mis. total 20000 member →
   0 + 5 = 5%).
5. **Hitung diskon** = `(total * presentaseDiskon) / 100`. Persentase dijumlah dulu (10 + 5 =
   15%) baru dikalikan total → 15% dari 90000 = 13500. Kalau dihitung terpisah (10% dulu, lalu
   5% dari sisa) hasilnya beda: 90000 → 81000 → 76950, padahal yang diminta 76500.
6. **Kembalikan `total - diskon`** lewat `return`.

Kenapa `let` dan bukan `const`? `presentaseDiskon` diisi ulang beberapa kali (0 → 10/15 → +5),
jadi wajib `let`. `const` hanya untuk nilai yang tidak pernah diisi ulang. `diskon` dan
`totalAkhir` di Tugas 4 tidak diubah setelah dihitung, jadi sebenarnya bisa `const` juga.

Default parameter `isMember = false`: kalau function dipanggil dengan 2 argument
(`hitungTotalBayar(30000, 3)`), argument ketiga bernilai `undefined`, lalu diganti `false` oleh
default. Kalau pemanggil mengirim `true`/`false`, nilai itu yang dipakai (default tidak
berlaku).

Jejak eksekusi:

| Panggilan | total | % dasar | member? | % akhir | diskon | hasil |
|---|---|---|---|---|---|---|
| `(30000, 3, false)` | 90000 | 10 | tidak | 10 | 9000 | 81000 |
| `(30000, 3, true)` | 90000 | 10 | ya | 15 | 13500 | 76500 |
| `(25000, 4, false)` | 100000 | 15 | tidak | 15 | 15000 | 85000 |
| `(25000, 4, true)` | 100000 | 15 | ya | 20 | 20000 | 80000 |
| `(10000, 2, true)` | 20000 | 0 | ya | 5 | 1000 | 19000 |
| `(10000, 4, false)` | 40000 | 0 | tidak | 0 | 0 | 40000 |
| `(30000, 3)` | 90000 | 10 | default `false` | 10 | 9000 | 81000 |

### 12.5 Alur & logic `hitungTotalBayarMaks` (Tugas 5)

Kode Tugas 5:

```js
function hitungTotalBayarMaks(harga, jumlah, isMember = false) {
  const total = harga * jumlah;
  let presentaseDiskon = 0;

  if (total >= 100000) {
    presentaseDiskon = 15;
  } else if (total >= 50000) {
    presentaseDiskon = 10;
  }

  if (isMember) {
    presentaseDiskon += 5;
  }

  let diskon = (total * presentaseDiskon) / 100;

  if (diskon >= 50000) {
    diskon = 50000;
  }

  return total - diskon;
}
```

Langkah 1–5 sama persis dengan Tugas 4. Tambahan satu langkah sebelum `return`:

- **Batas diskon**: setelah `diskon` dihitung, kalau nilainya melewati batas, ganti jadi
  `50000`. Yang dibatasi adalah **nilai diskonnya**, bukan total pembayaran — lalu baru
  `total - diskon`.
- Kenapa `let diskon` (bukan `const`) di sini? Karena `diskon` diisi ulang di dalam `if`
  pembatas. Kalau memakai `const` lalu diisi ulang → error.
- `diskon >= 50000` atau `diskon > 50000` hasilnya sama saja: kalau diskonnya pas 50000,
  menggantinya dengan 50000 tidak mengubah apa-apa. Alternatif yang lebih ringkas adalah
  `Math.min((total * presentaseDiskon) / 100, 50000)` — ambil nilai terkecil di antara diskon
  hasil hitungan dan batas 50000.

Jejak eksekusi:

| Panggilan | total | % akhir | diskon awal | setelah batas | hasil |
|---|---|---|---|---|---|
| `(500000, 1, true)` | 500000 | 20 | 100000 | 50000 | 450000 |
| `(500000, 1, false)` | 500000 | 15 | 75000 | 50000 | 450000 |
| `(30000, 3, true)` | 90000 | 15 | 13500 | 13500 | 76500 |
| `(100000, 1, true)` | 100000 | 20 | 20000 | 20000 | 80000 |
| `(30000, 2, false)` | 60000 | 10 | 6000 | 6000 | 54000 |

### 12.6 Rangkuman alur & logic semua tugas Day 03

| Tugas | Alur | Kenapa harus begitu |
|---|---|---|
| 1 `validasiNama` | Cek `typeof nama === 'string'` → `trim()` → cek panjang ≥ 3 → `true`, selain itu `false`. | `&&` karena kedua syarat harus terpenuhi. `typeof` harus di depan karena short-circuit: kalau `nama` angka/`null`/`undefined`, `nama.trim()` tidak dievaluasi sehingga tidak error. `trim()` membuat `'  Budi  '` dihitung 4 karakter dan `'   '` dihitung 0. |
| 2 `validasiJumlah` | Cek `Number.isInteger(jumlah) && jumlah >= 1 && jumlah <= 99`. | Semua syarat harus benar bersamaan; `Number.isInteger` menyaring desimal, string, `NaN`, `Infinity`; batas bawah dan atas dua-duanya wajib dicek. |
| 3 `validasiTransaksi` | Guard clause berurutan: cek nama → jumlah → harga → `'VALID'`. Tiap kegagalan langsung `return`. | Urutan menentukan pesan mana yang muncul saat ada beberapa kesalahan sekaligus: `('Al', -5000, 0)` → `'Nama tidak valid'` karena nama dicek duluan. Memanggil `validasiNama`/`validasiJumlah` membuat aturan tidak ditulis dobel. Cek harga pakai `||` karena ini kondisi gagal (cukup satu masalah langsung tolak); `Number.isNaN` perlu karena `NaN <= 0` bernilai `false`. |
| 4 `hitungTotalBayar` | total → persen dasar (default 0%) → pilih 15%/10% dari ambang besar ke kecil → tambah 5 kalau member → diskon = total × persen / 100 → `total - diskon`. | Urutan ambang dari besar ke kecil supaya total ≥ 100000 tidak tertangkap 10%; persen dasar harus ditentukan sebelum tambahan member; `+=` untuk menyimpan hasil penjumlahan; persentase dijumlah dulu baru dikalikan total; `let` untuk variabel yang berubah; `isMember = false` untuk panggilan 2 argument. |
| 5 `hitungTotalBayarMaks` | Sama seperti Tugas 4, lalu batasi `diskon` maksimal 50000 sebelum dikurangkan dari total. | Yang dibatasi adalah diskonnya, bukan total bayar; `diskon` harus `let` karena bisa diisi ulang saat kena batas. |

**Kesalahan umum yang sudah terbukti di latihan ini**

- `presentaseDiskon + 5;` tanpa `=` → hasil penjumlahan dibuang, variabel tidak berubah.
- Variabel `let` tanpa nilai awal lalu dipakai hitungan → `undefined` → hasil `NaN` (di tes
  tampil sebagai `null` karena `JSON.stringify(NaN)`).
- Menaruh cek member sebelum persen dasar → nilainya tertimpa.
- Memakai `||` untuk syarat "semua harus benar" → data tidak valid ikut lolos.
- Memanggil `.trim()` sebelum cek `typeof` → error untuk input non-string.
- Lupa `else` / nilai awal untuk kasus 0% → `presentaseDiskon` tidak terdefinisi.
