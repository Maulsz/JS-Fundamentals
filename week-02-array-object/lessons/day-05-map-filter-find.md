# Day 05 — `map()`, `filter()`, `find()`

> Materi utama: **array methods untuk mengolah data** · Latihan: [../practices/day-05-practice.js](../practices/day-05-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Memakai `map()` untuk mengubah setiap elemen menjadi bentuk lain.
- Memakai `filter()` untuk menyaring data sesuai kondisi.
- Memakai `find()` untuk mengambil satu data pertama yang cocok.
- Memilih method yang tepat: kapan `map`, kapan `filter`, kapan `find`.
- Menggabungkan method (**chaining**) untuk kasus nyata seperti laporan transaksi.

---

## 1. Kenapa Perlu Array Methods?

Dengan loop biasa, "ambil semua nama produk" ditulis seperti ini:

```js
const produk = [
  { nama: 'Mouse', harga: 85000, stok: 12 },
  { nama: 'Keyboard', harga: 450000, stok: 5 },
  { nama: 'Monitor', harga: 1750000, stok: 0 },
];

const namaLoop = [];
for (const item of produk) {
  namaLoop.push(item.nama);
}
console.log(namaLoop); // ['Mouse', 'Keyboard', 'Monitor']
```

Dengan `map()`:

```js
const namaMap = produk.map((item) => item.nama);
console.log(namaMap); // ['Mouse', 'Keyboard', 'Monitor']
```

Lebih singkat, dan niatnya jelas: *"ubah setiap produk menjadi namanya"*.

Method ini menerima **callback** — function yang dijalankan untuk setiap elemen.

---

## 2. `map()` — Ubah Setiap Elemen

`map()` selalu mengembalikan **array baru dengan panjang yang sama**. Elemen barunya adalah hasil
callback untuk masing-masing elemen.

```js
const produk = [
  { nama: 'Mouse', harga: 85000, stok: 12 },
  { nama: 'Keyboard', harga: 450000, stok: 5 },
  { nama: 'Monitor', harga: 1750000, stok: 0 },
];

const labelHarga = produk.map((item) => item.nama + ': Rp' + item.harga);
console.log(labelHarga);
// ['Mouse: Rp85000', 'Keyboard: Rp450000', 'Monitor: Rp1750000']

const hargaPlusOngkir = [12000, 30000, 55000].map((harga) => harga + 5000);
console.log(hargaPlusOngkir); // [17000, 35000, 60000]
```

Hal penting:
- `produk` aslinya **tidak berubah**.
- Panjang hasil = panjang asli (3 masuk → 3 keluar).
- Kalau callback tidak mengembalikan apa-apa, hasilnya array berisi `undefined`.

---

## 3. `filter()` — Saring Data

`filter()` mengembalikan **array baru berisi elemen yang lolos kondisi**. Callback harus
menghasilkan `true` (lolos) atau `false` (dibuang).

```js
const produk = [
  { nama: 'Mouse', harga: 85000, stok: 12 },
  { nama: 'Keyboard', harga: 450000, stok: 5 },
  { nama: 'Monitor', harga: 1750000, stok: 0 },
];

const mahal = produk.filter((item) => item.harga >= 100000);
console.log(mahal.length); // 2
console.log(mahal[0].nama); // Keyboard
console.log(mahal[1].nama); // Monitor

const stokHabis = produk.filter((item) => item.stok === 0);
console.log(stokHabis.length); // 1
console.log(stokHabis[0].nama); // Monitor

const semua = produk.filter((item) => item.stok > 0);
console.log(semua.length); // 2 (Mouse, Keyboard)
```

Hal penting:
- Hasilnya **selalu array**, walaupun cuma satu atau nol yang cocok (`[]`).
- Kalau ingin mengambil satu elemen dari hasil filter, pakai index: `filter(...)[0]`.
- `produk` aslinya tidak berubah.

---

## 4. `find()` — Ambil Satu yang Pertama Cocok

`find()` mengembalikan **elemen pertama** yang lolos kondisi. Kalau tidak ada, hasilnya `undefined`.

```js
const produk = [
  { nama: 'Mouse', harga: 85000, stok: 12 },
  { nama: 'Keyboard', harga: 450000, stok: 5 },
  { nama: 'Monitor', harga: 1750000, stok: 0 },
];

const dicari = produk.find((item) => item.nama === 'Keyboard');
console.log(dicari.harga); // 450000

const tidakAda = produk.find((item) => item.nama === 'Printer');
console.log(tidakAda); // undefined

const murah = produk.find((item) => item.harga < 100000);
console.log(murah.nama); // Mouse (yang pertama cocok, berhenti mencari)
```

> `find()` mengembalikan **object aslinya**, bukan salinan. Kalau kamu mengubah
> `dicari.stok = 0`, maka data di `produk` ikut berubah.

---

## 5. Chaining — Menggabungkan Method

Karena `filter()` dan `map()` sama-sama mengembalikan array, hasilnya bisa langsung dipanggil method lagi.

```js
const produk = [
  { nama: 'Mouse', harga: 85000, stok: 12 },
  { nama: 'Keyboard', harga: 450000, stok: 5 },
  { nama: 'Monitor', harga: 1750000, stok: 0 },
];

// Filter dulu, baru ambil namanya
const namaMahal = produk
  .filter((item) => item.harga >= 100000)
  .map((item) => item.nama);
console.log(namaMahal); // ['Keyboard', 'Monitor']

const angka = [1, 2, 3, 4, 5, 6];
const genapDikaliSepuluh = angka.filter((n) => n % 2 === 0).map((n) => n * 10);
console.log(genapDikaliSepuluh); // [20, 40, 60]
```

Urutan penting. `filter` lalu `map` artinya "saring dulu, baru ubah". Kalau dibalik, hasilnya bisa beda.

Perhatikan: kamu **tidak bisa** lanjut `.map()` setelah `find()`, karena `find()` menghasilkan object
bukan array.

---

## 6. Callback Panah: Kapan Perlu `return`?

```js
// Ekspresi singkat: nilai setelah => otomatis dikembalikan
const a = [1, 2, 3].map((n) => n * 2);

// Pakai kurung kurawal { }: WAJIB menulis return
const b = [1, 2, 3].map((n) => {
  return n * 2;
});

// SALAH: ada { } tapi tanpa return -> hasilnya [undefined, undefined, undefined]
const c = [1, 2, 3].map((n) => {
  n * 2;
});
```

---

## 7. Ringkasan Cepat

| Method | Hasil | Panjang hasil | Dipakai untuk |
|---|---|---|---|
| `map()` | array baru | sama dengan asli | mengubah bentuk setiap elemen |
| `filter()` | array baru | 0 sampai sepanjang asli | menyaring elemen yang lolos kondisi |
| `find()` | satu elemen / `undefined` | — | mencari satu data pertama yang cocok |

---

## 8. Kesalahan Umum

1. **Lupa `return` saat callback pakai `{ }`** → hasil `map` berisi `undefined`.
2. **Salah pilih method** — ingin menyaring data tapi pakai `map` (hasilnya tetap sepanjang asli), atau ingin mengubah semua elemen tapi pakai `filter`.
3. **Menganggap hasil `filter`/`find` langsung object** — `filter` menghasilkan array; `find` menghasilkan object. `find(...).map(...)` akan error.
4. **Mengira `map`/`filter` mengubah array asli** — array asli tetap; hasilnya array baru. (Tapi `find` mengembalikan object asli yang bisa termutasi.)
5. **Lupa menampung hasil chaining** — `produk.filter(...).map(...)` tanpa disimpan/di-`console.log` tidak berguna.
6. **Callback mengembalikan nilai yang bukan boolean di `filter`** — masih jalan karena truthy/falsy, tapi bisa menipu. Contoh `filter((item) => item.stok)` menyaring stok 0, tapi juga membuang `undefined`.
7. **Mengakses properti nested tanpa aman** — `item.kategori.nama` error kalau `kategori` tidak ada. Pakai `item.kategori?.nama`.

---

## 9. Latihan

Buka [../practices/day-05-practice.js](../practices/day-05-practice.js). Data: `daftarTransaksi`
(7 transaksi dengan `status` `'selesai'` / `'batal'`). Subtotal satu transaksi = `jumlah * hargaSatuan`.

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `ambilIdTransaksi(daftar)` | Array semua `id` transaksi (pakai `map`) |
| 2 (wajib) | `transaksiSelesai(daftar)` | Array transaksi ber-`status` `'selesai'` (pakai `filter`) |
| 3 (wajib) | `cariTransaksi(daftar, id)` | Object transaksi ber-`id` tersebut, atau `undefined` (pakai `find`) |
| 4 (wajib) | `totalBelanjaPelanggan(daftar, namaPelanggan)` | Jumlah subtotal transaksi **selesai** milik pelanggan itu (`filter` → `map` → jumlahkan) |
| 5 (wajib) | `cariTransaksiPertamaDiAtas(daftar, minimal)` | Transaksi **selesai** pertama dengan subtotal **lebih dari** `minimal` (pakai `find`), atau `undefined` |
| 6 (bonus) | `ringkasanStatus(daftar)` | Object `{ selesai: <jumlah>, batal: <jumlah> }` |

Jalankan:

```bash
node week-02-array-object/practices/day-05-practice.js
```

## 10. Hasil yang Diharapkan

```js
ambilIdTransaksi(daftarTransaksi);
// ['TRX-001', 'TRX-002', 'TRX-003', 'TRX-004', 'TRX-005', 'TRX-006', 'TRX-007']

transaksiSelesai(daftarTransaksi).map((t) => t.id);
// ['TRX-001', 'TRX-002', 'TRX-004', 'TRX-005', 'TRX-007']  (5 transaksi)

cariTransaksi(daftarTransaksi, 'TRX-004').produk; // 'Laptop Stand'
cariTransaksi(daftarTransaksi, 'TRX-999');        // undefined

totalBelanjaPelanggan(daftarTransaksi, 'Rina');   // 1270000  (TRX-003 batal tidak dihitung)
totalBelanjaPelanggan(daftarTransaksi, 'Budi');   // 2025000
totalBelanjaPelanggan(daftarTransaksi, 'Sari');   // 360000
totalBelanjaPelanggan(daftarTransaksi, 'Andi');   // 0

cariTransaksiPertamaDiAtas(daftarTransaksi, 100000).id;  // 'TRX-001' (170000)
cariTransaksiPertamaDiAtas(daftarTransaksi, 500000).id;  // 'TRX-002' (1750000)
cariTransaksiPertamaDiAtas(daftarTransaksi, 2000000);    // undefined (TRX-006 batal, tidak dihitung)

ringkasanStatus(daftarTransaksi); // { selesai: 5, batal: 2 }
```

## 11. Tantangan Tambahan (Bonus)

`ringkasanStatus(daftar)` di file latihan. Untuk array kosong hasilnya `{ selesai: 0, batal: 0 }`.
Petunjuk: hitung jumlah tiap status dengan `filter(...).length`.

## 12. Sebelum Lanjut, Cek Diri Sendiri

- Apa bedanya hasil `filter()` dan hasil `find()`?
- Kalau `map()` dipanggil pada array berisi 7 data, berapa panjang hasilnya?
- Kenapa `totalBelanjaPelanggan` butuh `filter` **dan** `map`?
- Pada `cariTransaksiPertamaDiAtas`, apa yang terjadi kalau transaksi batal tidak ikut disaring? (Lihat TRX-006.)
- Kapan callback `(item) => { ... }` butuh `return`?
