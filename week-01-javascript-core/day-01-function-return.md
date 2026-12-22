# Day 01 — Function, Parameter, Argument, Return

> Materi utama: **Function & Return** · Latihan: [day-01-practice.js](day-01-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Membuat function sendiri dan memanggilnya.
- Membedakan **parameter** dan **argument**.
- Memakai `return` untuk mengembalikan nilai.
- Menjelaskan beda `return` dan `console.log()`.
- Memakai lebih dari satu jalur `return` (di dalam `if`).

---

## 1. Function Itu Apa?

Function adalah **blok kode yang diberi nama** supaya bisa dipakai berulang kali tanpa
ditulis ulang. Bayangkan seperti tombol di mesin kasir: kita tekan tombolnya, mesin menjalankan
proses yang sama setiap kali.

```js
function hitungLuasPersegi(sisi) {
  return sisi * sisi;
}

const luasA = hitungLuasPersegi(5);
const luasB = hitungLuasPersegi(8);

console.log(luasA); // 25
console.log(luasB); // 64
```

Struktur dasar:

```js
function namaFunction(parameter1, parameter2) {
  // kode yang dijalankan
  return hasil;
}
```

- `function` → kata kunci untuk membuat function.
- `namaFunction` → nama function, ditulis dalam camelCase (`hitungLuas`, bukan `HitungLuas`).
- `( ... )` → tempat parameter.
- `{ ... }` → isi function (body).
- `return` → mengeluarkan nilai dari function.

Function baru berjalan **saat dipanggil**, yaitu saat namanya ditulis diikuti tanda kurung:
`hitungLuasPersegi(5)`. Kalau cuma ditulis `hitungLuasPersegi` tanpa `()`, isinya tidak jalan.

---

## 2. Parameter vs Argument

```js
function sapaPelanggan(nama, nomorAntrian) {   // nama & nomorAntrian = PARAMETER
  return 'Halo ' + nama + ', nomor antrian kamu ' + nomorAntrian;
}

const pesan = sapaPelanggan('Rina', 12);       // 'Rina' & 12 = ARGUMENT
console.log(pesan); // Halo Rina, nomor antrian kamu 12
```

| Istilah | Kapan muncul | Arti |
|---|---|---|
| **Parameter** | Saat *membuat* function | Variabel penampung di dalam kurung |
| **Argument** | Saat *memanggil* function | Nilai nyata yang dikirim |

Urutan penting: parameter pertama menerima argument pertama, parameter kedua menerima argument kedua.

```js
function kurangi(a, b) {
  return a - b;
}

console.log(kurangi(10, 3)); // 7
console.log(kurangi(3, 10)); // -7  <- urutan argument menentukan hasil
```

---

## 3. Return

`return` punya dua tugas:

1. **Mengeluarkan nilai** dari function ke tempat function dipanggil.
2. **Menghentikan function** saat itu juga. Baris setelah `return` tidak dijalankan.

```js
function cekKelulusan(nilai) {
  if (nilai >= 75) {
    return 'Lulus';
  }
  return 'Remedial';
}

console.log(cekKelulusan(80)); // Lulus
console.log(cekKelulusan(60)); // Remedial
```

Jejak eksekusi `cekKelulusan(80)`:

1. `80 >= 75` → `true`
2. Masuk ke `if`, menemukan `return 'Lulus'` → function **berhenti** dan mengembalikan `'Lulus'`
3. Baris `return 'Remedial'` tidak dieksekusi

Jejak eksekusi `cekKelulusan(60)`:

1. `60 >= 75` → `false`, lewati `if`
2. Sampai ke `return 'Remedial'` → function mengembalikan `'Remedial'`

Nilai yang di-`return` bisa disimpan ke variabel, dihitung lagi, atau dikirim ke function lain:

```js
function kaliDua(angka) {
  return angka * 2;
}

const hasil = kaliDua(5);          // 10
console.log(kaliDua(hasil) + 1);   // 21
```

---

## 4. Return vs console.log()

Ini yang paling sering bikin bingung di awal.

```js
function tambahTanpaReturn(a, b) {
  console.log(a + b);
}

function tambahDenganReturn(a, b) {
  return a + b;
}

console.log(tambahTanpaReturn(2, 3)); // 5, lalu undefined
console.log(tambahDenganReturn(2, 3)); // 5
console.log(tambahDenganReturn(2, 3) * 10); // 50
console.log(tambahTanpaReturn(2, 3) * 10); // NaN
```

| | `return` | `console.log()` |
|---|---|---|
| Hasilnya | nilai yang keluar dari function | tulisan di terminal/console |
| Bisa dipakai lagi? | bisa (disimpan, dihitung, dikirim) | tidak, hasil pemanggilannya `undefined` |
| Hanya untuk | mengembalikan hasil | melihat / debug |

Analogi: `return` = kasir menyerahkan uang kembalian ke tanganmu. `console.log()` = kasir
mengumumkan nominalnya lewat speaker — kamu dengar, tapi tidak memegang uangnya.

Function yang tidak punya `return` (atau `return;` tanpa nilai) selalu menghasilkan `undefined`.

---

## 5. Kesalahan Umum

1. **Lupa `return`** — function sudah menghitung, tapi hasilnya `undefined` karena hanya di-`console.log()` atau disimpan di variabel lokal tanpa dikembalikan.
2. **`return` cuma di satu cabang `if`** — kalau kondisi `false`, function selesai tanpa nilai (`undefined`). Pastikan semua kemungkinan punya hasil.
3. **Kode setelah `return`** — tidak akan pernah jalan. Contoh:
   ```js
   function salah(nilai) {
     return nilai * 2;
     console.log('baris ini tidak pernah jalan'); // unreachable
   }
   ```
4. **Menulis `return` tanpa nilai** (`return;`) padahal bermaksud mengembalikan hasil hitungan.
5. **Tertukar urutan argument** — `kurangi(3, 10)` berbeda hasilnya dengan `kurangi(10, 3)`.
6. **Memakai `console.log(...)` di dalam function lalu mengira itu sama dengan `return`** — nilai function tetap `undefined`.

---

## 6. Latihan

Buka [day-01-practice.js](day-01-practice.js). Di sana ada kasus **Sistem Harga Kasir** dengan
3 function yang harus kamu lengkapi (2 wajib, 1 bonus). Instruksi lengkap ada di file tersebut.

Ringkasan tugas wajib:

| Function | Ketentuan | Contoh |
|---|---|---|
| `hitungHargaAkhir(harga, jumlah)` | total = `harga * jumlah`; total ≥ 50000 → diskon 10%; total < 50000 → tanpa diskon; **kembalikan** harga akhir | `hitungHargaAkhir(12000, 3)` → `36000` |
| `hitungKembalian(uangBayar, totalBelanja)` | kembalikan selisih uang bayar dengan total belanja | `hitungKembalian(50000, 36000)` → `14000` |

Jalankan:

```bash
node week-01-javascript-core/day-01-practice.js
```

## 7. Hasil yang Diharapkan

```js
hitungHargaAkhir(12000, 3); // 36000
hitungHargaAkhir(25000, 2); // 45000  <- total pas 50000 tetap dapat diskon
hitungHargaAkhir(10000, 1); // 10000
hitungHargaAkhir(30000, 3); // 81000

hitungKembalian(50000, 36000);  // 14000
hitungKembalian(100000, 81000); // 19000
hitungKembalian(20000, 10000);  // 10000
```

Semua tes wajib harus `LULUS` sebelum lanjut ke Day 2.

## 8. Tantangan Tambahan (Bonus)

Ada di file latihan: `hitungHargaAkhirMember(harga, jumlah, isMember)` — member mendapat
tambahan potongan 5% **setelah** diskon reguler (kalau ada). Kerjakan kalau tugas wajib sudah lulus.

## 9. Sebelum Lanjut, Cek Diri Sendiri

- Apa bedanya parameter dan argument? Coba tunjuk salah satu di kode kamu.
- Kenapa `hitungHargaAkhir(12000, 3)` harus memakai `return`, bukan `console.log()`?
- Kalau `return` ada di dalam `if` dan kondisi `false`, apa yang dikembalikan function?
- Apa hasil `hitungHargaAkhir(25000, 2)`? Kenapa bukan `50000`?

Kalau ada yang belum bisa dijawab tanpa membuka materi, baca ulang bagian terkait atau tanya
mentor dengan kalimat: "Gw belum paham bagian ...".

## 10. Tanya Jawab dari Kode Latihan

Catatan pertanyaan yang muncul setelah `day-01-practice.js` lulus semua tes (Wajib 7/7, Bonus 4/4).

### 10.1 Kenapa diskon perlu ditampung di variabel dulu?

Kode Tugas 1:

```js
function hitungHargaAkhir(harga, jumlah) {
  const total = harga * jumlah;
  if (total >= 50000) {
    const diskon = total * 0.1;
    return total - diskon;
  }
  return total;
}
```

Jawaban singkat: **tidak wajib** — `return total - total * 0.1;` hasilnya sama persis. Tapi
menampungnya di variabel punya beberapa keuntungan:

1. **Lebih gampang dibaca.** Nama `diskon` menjelaskan arti angka `total * 0.1`; baris
   `return total - diskon;` langsung terbaca "bayar total dikurangi diskon".
2. **Rumus diskon cuma ditulis sekali.** Kalau persentase diskon berubah, cukup ubah satu baris.
3. **Nilainya bisa dipakai lagi.** Misalnya untuk struk (`{ total, diskon, bayar: total - diskon }`)
   atau untuk `console.log(diskon)` saat debug.
4. **Mengingatkan bahwa diskon ≠ harga akhir.** Bug pertama kamu dulu justru karena
   `return total * 0.1` mengembalikan nilai diskon, bukan harga yang harus dibayar.

Catatan penting (block scope, dibahas lebih detail di Day 2): `const diskon` yang dideklarasikan
di dalam blok `if` **hanya hidup di dalam blok itu**. Di luar `if`, variabel `diskon` tidak ada.
Inilah salah satu alasan di Tugas Bonus kita butuh variabel penampung yang dideklarasikan di luar
blok `if`.

### 10.2 Di bonus, kenapa perlu `let hargaAkhir = total;`?

Kode Tugas 3:

```js
function hitungHargaAkhirMember(harga, jumlah, isMember) {
  const total = harga * jumlah;
  let hargaAkhir = total;

  if (total >= 50000) {
    const diskon = total * 0.1;
    hargaAkhir = total - diskon;
  }

  if (isMember) {
    hargaAkhir = hargaAkhir - hargaAkhir * 0.05;
  }

  return hargaAkhir;
}
```

Bedanya dengan Tugas 1 & 2:

- Tugas 1 & 2 hanya punya **satu keputusan**, jadi cukup `return` di tiap cabang.
- Bonus punya **dua tahap berurutan yang bisa dua-duanya kena**:
  1. diskon reguler 10% kalau `total >= 50000`,
  2. potongan member 5% dari harga **setelah** diskon reguler.

Kalau di `if (total >= 50000)` kamu langsung `return`, function berhenti di situ dan tahap member
tidak pernah dihitung. Contoh: `hitungHargaAkhirMember(25000, 2, true)` harusnya `42750`, bukan
`45000`.

Jadi harga yang masih bisa berubah perlu disimpan di variabel `let` di luar blok `if`:

- `let hargaAkhir = total;` → **nilai awal / default**: kalau tidak ada diskon, harga akhir = total.
  Dengan ini tidak perlu `else` di tahap mana pun; kalau syarat tidak terpenuhi, nilainya tetap.
- `hargaAkhir = total - diskon;` → tahap 1 memperbarui nilai **kalau** total ≥ 50000.
- `hargaAkhir = hargaAkhir - hargaAkhir * 0.05;` → tahap 2 memperbarui nilai lagi **kalau** member.
- `return hargaAkhir;` dipakai di akhir setelah semua tahap selesai.

Kenapa `let` dan bukan `const`? Karena nilainya memang diubah di dalam `if`. Kenapa `total` tetap
`const`? Karena total awal tidak pernah berubah — kita menjaga "harga awal" dan "harga yang sedang
diproses" tetap terpisah, jadi kodenya gampang dilacak.

### 10.3 Cara lain menyelesaikan tugas ini

Semua versi di bawah menghasilkan nilai yang sama. Pilih sesuai kebutuhan.

**Tugas 1 — `hitungHargaAkhir`**

a. Tanpa `else`, pakai early return:

```js
function hitungHargaAkhir(harga, jumlah) {
  const total = harga * jumlah;
  if (total >= 50000) {
    return total - total * 0.1;
  }
  return total;
}
```

b. Ternary (kondisi ? nilai benar : nilai salah):

```js
function hitungHargaAkhir(harga, jumlah) {
  const total = harga * jumlah;
  return total >= 50000 ? total * 0.9 : total;
}
```

c. Variabel tarif/pengali:

```js
function hitungHargaAkhir(harga, jumlah) {
  const total = harga * jumlah;
  const tarif = total >= 50000 ? 0.9 : 1;
  return total * tarif;
}
```

> Catatan uang & desimal: `total * 0.9` artinya membayar 90% dari total (diskon 10%). Di
> JavaScript, perkalian desimal kadang menghasilkan angka sedikit meleset (contoh
> `0.1 * 3` → `0.30000000000000004`). Untuk aplikasi kasir sungguhan, hasil akhir biasanya
> dibulatkan dengan `Math.round()` ke rupiah terdekat.

**Tugas 3 — `hitungHargaAkhirMember`**

a. Panggil ulang `hitungHargaAkhir` (paling disarankan untuk kode rapi):

```js
function hitungHargaAkhirMember(harga, jumlah, isMember) {
  const hargaReguler = hitungHargaAkhir(harga, jumlah);
  if (!isMember) {
    return hargaReguler;
  }
  return hargaReguler - hargaReguler * 0.05;
}
```

Aturan diskon reguler hanya ditulis sekali. Kalau suatu saat diskon reguler berubah, function
bonus ikut benar otomatis.

b. Variasi early return dengan ternary:

```js
function hitungHargaAkhirMember(harga, jumlah, isMember) {
  const hargaReguler = hitungHargaAkhir(harga, jumlah);
  return isMember ? hargaReguler * 0.95 : hargaReguler;
}
```

c. Pengali bertingkat (diskon ditumpuk dengan perkalian):

```js
function hitungHargaAkhirMember(harga, jumlah, isMember) {
  const total = harga * jumlah;
  let pengali = 1;
  if (total >= 50000) pengali = pengali * 0.9;
  if (isMember) pengali = pengali * 0.95;
  return total * pengali;
}
```

Hati-hati: 10% lalu 5% **bukan** 15%. `0.9 × 0.95 = 0.855`, jadi diskon efektifnya 14,5%.
Contoh: total 50000 → member kena 42750, bukan 42500.

d. Menghitung tiap diskon terpisah (berguna kalau mau menampilkan rincian struk):

```js
function hitungHargaAkhirMember(harga, jumlah, isMember) {
  const total = harga * jumlah;
  const diskonReguler = total >= 50000 ? total * 0.1 : 0;
  const setelahReguler = total - diskonReguler;
  const diskonMember = isMember ? setelahReguler * 0.05 : 0;
  return setelahReguler - diskonMember;
}
```

### 10.4 Ringkasan cara memilih

| Situasi | Pilihan yang enak dibaca |
|---|---|
| Satu keputusan (Tugas 1 & 2) | `return` langsung di cabang `if`, atau ternary |
| Beberapa tahap yang bisa bertumpuk (bonus) | `let` penampung di luar `if`, atau panggil function lain |
| Aturan yang sama dipakai di beberapa function | Panggil function yang sudah ada (`hitungHargaAkhir`) |
| Butuh nilai antara (total, diskon, subtotal) | Simpan di variabel bernama atau kembalikan object rincian |

Yang paling penting: hasilnya benar dan aturannya tidak ditulis dobel di banyak tempat.

### 10.5 Jawaban tes pemahaman: `hitungHargaAkhirMember(10000, 4, true)`

Hasilnya **38000**. Jejak eksekusinya:

| Langkah | Nilai |
|---|---|
| `total = 10000 * 4` | `40000` |
| `hargaAkhir = total` (nilai awal) | `40000` |
| `total >= 50000`? | tidak → `hargaAkhir` tetap `40000` |
| `isMember`? | ya → `40000 - (40000 * 0.05)` = `38000` |
| `return hargaAkhir` | `38000` |

**Kenapa perlu `let hargaAkhir = total;`?** Bayangkan `hargaAkhir` seperti angka yang ditulis di
struk dan bisa dicoret lalu diganti beberapa kali:

1. Awalnya ditulis `40000` (harga sebelum diskon) → ini nilai default kalau tidak ada diskon.
2. Kalau dapat diskon reguler, angkanya dicoret dan diganti harga setelah diskon.
3. Kalau member, angkanya dicoret lagi dan diganti setelah potongan member.
4. Angka terakhir itulah yang di-`return`.

Variabelnya harus dibuat **di luar** blok `if` supaya nilainya tetap hidup dari tahap pertama
sampai tahap terakhir. Kalau langsung `return` di dalam `if` pertama, function berhenti dan tahap
member tidak pernah dihitung. Karena nilainya berubah beberapa kali, pakai `let`; sedangkan
`total` tidak pernah berubah, jadi tetap `const`.

**Catatan istilah:** "member dapat tambahan 5%" artinya **potongan** 5% dari harga, bukan harga
ditambah 5%. Jadi harganya dikurangi 5% (sama dengan dikali `0.95`), bukan ditambah.
