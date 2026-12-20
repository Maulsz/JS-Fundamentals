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
