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

## 13. Tanya Jawab dari Kode Latihan

Catatan setelah `day-05-practice.js` lulus semua tes (Wajib 16/16, Bonus 2/2).

### 13.1 Kenapa Tugas 5 tidak perlu kondisi "kalau tidak ada, kembalikan `undefined`"? (dan kenapa Tugas 4 tidak perlu `if` untuk hasil `0`?)

Pertanyaan dari komentar di Tugas 5:

> "yang di atas kalau gak ada kembalikan 0 dan kalau tugas 5 ini kembalikan undefined, gw belum nulis apa apa buat itu eh udah lolos ternyata."

Karena nilai "tidak ada" itu **sudah bawaan method-nya**:

- **`find()`** mengembalikan `undefined` kalau tidak ada elemen yang cocok. Jadi cukup
  `const transaksiPertama = daftar.find(...); return transaksiPertama;` — tidak perlu
  `if (transaksiPertama === undefined) return undefined;`.
- **Tugas 4** tidak perlu `if (transaksi.length === 0) return 0;`. Untuk Andi, `filter()`
  menghasilkan `[]`, `map()` menghasilkan `[]`, lalu `for...of` tidak menjalankan body sama
  sekali, dan `totalSubtotal` tetap di nilai awalnya: `0`. Jadi angka `0` muncul dari
  **akumulator yang dimulai dari `0`**, bukan dari pengondisian khusus.

Ringkasan nilai saat tidak ada yang cocok / array kosong:

| Method | Hasil saat tidak ada / kosong |
|---|---|
| `map()` | selalu array baru dengan panjang sama seperti aslinya (`[]` -> `[]`) |
| `filter()` | `[]` (array kosong) |
| `find()` | `undefined` |

Catatan: `filter(...)[0]` juga menghasilkan `undefined` saat tidak ada yang cocok, tapi
`filter` tetap memeriksa semua elemen dulu. Untuk "ambil yang PERTAMA", `find()` lebih tepat
karena langsung berhenti di kecocokan pertama dan memang mengembalikan `undefined` saat gagal.

### 13.2 Kenapa `ringkasanStatus` tidak perlu akumulator atau `if` khusus?

- `filter(...).length` langsung memberi **jumlah** elemen yang cocok.
- Array kosong -> `filter` menghasilkan `[]` -> `.length` adalah `0`. Jadi
  `{ selesai: 0, batal: 0 }` muncul otomatis tanpa pengondisian.
- Object literal `{ selesai: ..., batal: ... }` menyimpan key sesuai urutan penulisan. Tes
  membandingkan `JSON.stringify(hasil)`, jadi urutan `selesai` lalu `batal` harus sama dengan
  harapan.
- Bedanya dengan bonus Day 4 (`ringkasanStokKategori`): di sana nama kategorinya **dinamis**
  (tidak diketahui berapa banyak dan apa namanya), jadi butuh object akumulator + bracket
  notation. Di sini status hanya dua dan namanya tetap (`selesai`, `batal`), jadi dua
  `filter(...).length` sudah cukup dan sesuai petunjuk materi.

### 13.3 Kenapa Tugas 4 masih perlu loop penjumlah setelah `filter().map()`?

- `filter()` -> array transaksi (5 atau lebih sedikit, semua object).
- `map()` -> array **subtotal** (`[170000, 1100000]`), bentuknya masih array walaupun isinya
  angka. Ketentuan meminta **satu angka**, jadi perlu langkah ketiga: menjumlahkan.
- Chaining `daftar.filter(...).map(...)` boleh karena `filter()` mengembalikan array (punya
  method `map`). Sebaliknya `find().map()` tidak bisa karena `find()` menghasilkan object
  atau `undefined`, bukan array.
- Menyimpan hasil chaining ke `const transaksi` lalu loop akumulator setara dengan memakai
  dua variabel terpisah (`transaksiSukes` lalu `subtotal`). Nama `transaksi` sekarang berisi
  array subtotal; menamainya `daftarSubtotal` akan lebih jelas, tapi logikanya sudah benar.

## 14. Alur & Logic Setiap Tugas Day 05

### 14.1 `ambilIdTransaksi(daftar)` — Tugas 1

```js
function ambilIdTransaksi(daftar) {
  return daftar.map((transaksi) => transaksi.id);
}
```

- **Alur:** `map` menjalankan callback untuk tiap transaksi -> ambil `transaksi.id` -> array
  baru berisi semua id dengan urutan sama -> `return`.
- **Kenapa:** `map` dipakai untuk "ubah setiap elemen jadi bentuk lain". Panjang hasil selalu
  sama dengan panjang asli (7 masuk -> 7 keluar; `[]` -> `[]`). Array asli tidak berubah.
  Arrow singkat tanpa `{ }` otomatis mengembalikan nilai.

### 14.2 `transaksiSelesai(daftar)` — Tugas 2

```js
function transaksiSelesai(daftar) {
  return daftar.filter((transaksi) => {
    return transaksi.status === "selesai";
  });
}
```

- **Alur:** `filter` mengecek tiap transaksi -> callback `true` hanya kalau
  `transaksi.status === "selesai"` -> elemen yang lolos dikumpulkan ke array baru -> `return`.
- **Kenapa:** `filter` dipakai untuk menyaring data. Hasilnya selalu array; dari 7 transaksi
  yang lolos 5: TRX-001, TRX-002, TRX-004, TRX-005, TRX-007. Karena callback memakai `{ }`,
  `return` wajib ditulis.

### 14.3 `cariTransaksi(daftar, id)` — Tugas 3

```js
function cariTransaksi(daftar, id) {
  const cariTransaksi = daftar.find((transaksi) => {
    return transaksi.id === id;
  });

  return cariTransaksi;
}
```

- **Alur:** `find` memeriksa dari depan -> berhenti di transaksi pertama yang `id`-nya sama
  -> hasilnya object transaksi itu; kalau tidak ada -> `undefined`.
- **Kenapa:** `find` mengambil satu elemen pertama yang cocok (bukan array). Nama variabel
  `cariTransaksi` di dalam function sama dengan nama function-nya sendiri; jalan, tapi lebih
  jelas pakai `transaksiKetemu`.

### 14.4 `totalBelanjaPelanggan(daftar, namaPelanggan)` — Tugas 4

```js
function totalBelanjaPelanggan(daftar, namaPelanggan) {
  const transaksi = daftar
    .filter(
      (produk) =>
        produk.pelanggan === namaPelanggan && produk.status === "selesai",
    )
    .map((produk) => produk.jumlah * produk.hargaSatuan);

  let totalSubtotal = 0;

  for (const subtotals of transaksi) {
    totalSubtotal += subtotals;
  }

  return totalSubtotal;
}
```

- **Alur:** `filter` menyaring dua syarat sekaligus (`pelanggan === namaPelanggan` **dan**
  `status === "selesai"`) -> `map` mengubah tiap transaksi yang lolos menjadi subtotal
  `jumlah * hargaSatuan` -> akumulator `totalSubtotal` mulai dari `0`, loop `for...of`
  menambahkan tiap subtotal -> `return totalSubtotal`.
- **Kenapa:** `&&` berarti dua-duanya harus benar, sehingga transaksi batal milik pelanggan
  yang sama tidak ikut (TRX-003 Rina, TRX-006 Sari). `filter` dulu baru `map` karena urutannya
  "saring dulu, baru ubah". Akumulator mulai `0` membuat kasus tanpa transaksi (Andi) otomatis
  `0` — loop tidak jalan sama sekali dan `return 0`.

| Pelanggan | Hasil `filter` + `map` | Setelah dijumlahkan |
|---|---|---|
| Rina | `[170000, 1100000]` (TRX-001, TRX-007) | 1270000 |
| Budi | `[1750000, 275000]` (TRX-002, TRX-005) | 2025000 |
| Sari | `[360000]` (TRX-004; TRX-006 batal) | 360000 |
| Andi | `[]` | 0 |

### 14.5 `cariTransaksiPertamaDiAtas(daftar, minimal)` — Tugas 5

```js
function cariTransaksiPertamaDiAtas(daftar, minimal) {
  const transaksiPertama = daftar.find(
    (transaksi) =>
      transaksi.status === "selesai" &&
      transaksi.jumlah * transaksi.hargaSatuan > minimal,
  );

  return transaksiPertama;
}
```

- **Alur:** `find` memeriksa transaksi sesuai urutan array -> callback `true` hanya kalau
  `status === "selesai"` **dan** subtotal `jumlah * hargaSatuan` **lebih dari** `minimal`
  -> transaksi pertama yang lolos dikembalikan; kalau tidak ada -> `undefined` (bawaan `find`).
- **Kenapa:** `>` adalah "lebih dari" strict, jadi subtotal yang sama persis dengan `minimal`
  tidak dihitung. Syarat status mencegah transaksi batal bersubtotal besar (TRX-006 = 3.500.000)
  ikut terpilih. `find` berhenti di kecocokan pertama, sesuai ketentuan "PERTAMA".

| `minimal` | Proses | Hasil |
|---|---|---|
| 100000 | TRX-001 selesai, 170000 > 100000 -> cocok | TRX-001 |
| 500000 | TRX-001 170000 tidak >; TRX-002 1750000 > -> cocok | TRX-002 |
| 1750000 | TRX-002 1750000 tidak > (sama); semua selesai lain lebih kecil; TRX-006 batal | `undefined` |
| 2000000 | tidak ada transaksi selesai dengan subtotal > 2000000 | `undefined` |

### 14.6 `ringkasanStatus(daftar)` — Bonus

```js
function ringkasanStatus(daftar) {
  return {
    selesai: daftar.filter((transaksi) => transaksi.status === "selesai")
      .length,
    batal: daftar.filter((transaksi) => transaksi.status === "batal").length,
  };
}
```

- **Alur:** hitung jumlah transaksi berstatus `"selesai"` dengan
  `filter(...).length` -> 5; hitung jumlah transaksi berstatus `"batal"` dengan
  `filter(...).length` -> 2; susun object `{ selesai, batal }` dengan urutan key tersebut
  -> `return`.
- **Kenapa:** `filter(...).length` adalah cara singkat menghitung banyak elemen yang cocok.
  Untuk `[]`, hasil filter `[]` dan `.length` = `0`, sehingga `{ selesai: 0, batal: 0 }`
  otomatis. Dua `filter` terpisah dipakai karena butuh dua hitungan berbeda; total
  transaksi 7 = 5 selesai + 2 batal.

### 14.7 Kesalahan umum yang sudah terbukti di latihan ini

- **Tugas 4:** berhenti di `map()` lalu `return` array subtotal -> hasilnya
  `[170000, 1100000]` padahal diminta satu angka; langkah menjumlahkan belum ditulis.
- **Tugas 4:** akumulator tanpa nilai awal `0` -> kasus array kosong tidak menghasilkan `0`.
- **Tugas 5:** memakai `>=` alih-alih `>` -> `minimal = 1750000` akan salah memilih TRX-002.
- **Tugas 5:** lupa syarat `status === "selesai"` -> TRX-006 (batal, subtotal 3500000) bisa
  terpilih untuk `minimal` tertentu.
- **Tugas 6:** urutan key object terbalik (`batal` dulu) -> gagal karena tes membandingkan
  `JSON.stringify` yang peka urutan key.
- **Callback panah `{ }` tanpa `return`** -> callback menghasilkan `undefined`.
- **Nama variabel yang membingungkan** (`cariTransaksi` di dalam `cariTransaksi`, atau
  `transaksi`/`subtotals` yang isinya array subtotal) -> bukan bug, tapi bisa dirapikan
  supaya mudah dibaca.

## 15. Evaluasi Pemahaman & Koreksi Jawaban

Setelah latihan Day 05 lulus (Wajib 16/16, Bonus 2/2), mentor mengajukan 3 pertanyaan
pemahaman. Berikut jawabanmu, penilaiannya, dan koreksinya.

### 15.1 Pertanyaan 1 — Kenapa `totalBelanjaPelanggan(daftarTransaksi, 'Andi')` bisa `0` tanpa `if` khusus? Apa yang terjadi pada loop `for...of` saat array-nya `[]`?

**Jawabanmu:**

> "Mungkin karena filter ngitung nya bgitu kali mengembalikan 0 kalau gaada hasil filter.
> ya dia gak bakal jalanin apa apa karena gak ada yang mau di for/ulang gitu loh, orang
> isi datanya aja gak ada."

**Status: sebagian benar.**

- **Yang sudah benar:** loop `for...of` memang **tidak dijalankan sama sekali** karena data
  yang mau diulang tidak ada. Alur langsung menuju `return totalSubtotal`.
- **Yang perlu dikoreksi:** `filter()` yang tidak menemukan apa-apa **tidak mengembalikan
  angka `0`**, melainkan **array kosong `[]`**. `map()` juga menghasilkan `[]`. Angka `0`
  berasal dari `let totalSubtotal = 0` — nilai awal akumulator yang tidak pernah diubah
  karena body loop tidak pernah jalan. Kalau akumulator dimulai dari `undefined` atau angka
  lain, hasilnya bukan `0`.

Jejak `totalBelanjaPelanggan(daftarTransaksi, 'Andi')`:

| Langkah | Hasil |
|---|---|
| `daftar.filter(...)` | `[]` (tidak ada transaksi Andi) |
| `.map(...)` | `[]` |
| `let totalSubtotal = 0` | `0` |
| `for (const subtotals of [])` | body tidak dijalankan |
| `return totalSubtotal` | `0` |

### 15.2 Pertanyaan 2 — Kenapa Tugas 5 tidak perlu menulis `return undefined` saat tidak ada transaksi yang cocok?

**Jawabanmu:**

> "karena itu otomatis dari function find nya gak sih"

**Status: benar.**

`find()` sudah punya perilaku bawaan: kalau tidak ada elemen yang cocok, hasilnya
`undefined`. Karena itu cukup `const transaksiPertama = daftar.find(...); return transaksiPertama;`
tanpa `if` tambahan. Yang penting dipahami: kalau `find()` gagal, pemanggil menerima
`undefined`, sehingga mengakses `.id` atau `.produk` tanpa pengecekan bisa error — itu
sebabnya tes Tugas 5 hanya mengakses `.id` pada kasus yang pasti ketemu.

### 15.3 Pertanyaan 3 — Kenapa bonus `ringkasanStatus` cukup pakai `filter().length`, sedangkan bonus Day 4 (`ringkasanStokKategori`) butuh object akumulator?

**Jawabanmu:**

> "ini gw masih gak ngerti jujur, mungkin karena filter tuh ngebalikin array baru return
> nya jadi bisa gak perlu di simpen di mana mana gitu"

**Status: belum tepat.**

- **Bagian yang benar:** `filter()` memang mengembalikan array baru, sehingga hasilnya bisa
  langsung diambil `.length` tanpa harus disimpan ke variabel dulu:
  `daftar.filter(...).length`.
- **Yang menjadi alasan sebenarnya:** bedanya ada pada **jumlah dan nama key yang dihitung**,
  bukan pada "array baru" milik `filter`.
  - Di `ringkasanStatus`, status yang dihitung **tetap dan cuma dua**: `selesai` dan `batal`.
    Namanya sudah diketahui saat menulis kode, jadi bisa ditulis dua ekspresi
    `daftar.filter(...).length` langsung ke dalam object literal `{ selesai: ..., batal: ... }`.
  - Di `ringkasanStokKategori`, nama kategori datang **dari data** dan jumlahnya tidak
    diketahui sebelumnya (bisa 2, bisa 10, bisa berubah-ubah). Tidak mungkin menulis satu
    `filter` untuk tiap kategori yang namanya belum diketahui. Karena itu dibutuhkan wadah
    object kosong (`const hasil = {}`) dan key dinamis (`hasil[namaKategori]`) di dalam loop.

Singkatnya: **key tetap dan sedikit -> boleh ditulis langsung; key dinamis dan jumlahnya
belum diketahui -> butuh object akumulator + bracket notation.**

### 15.4 Status pemahaman Day 05

| Aspek | Status |
|---|---|
| Latihan Wajib | 16/16 lulus |
| Latihan Bonus | 2/2 lulus |
| Pemahaman pertanyaan 2 | benar |
| Pemahaman pertanyaan 1 | sebagian benar — masih perlu diperbaiki soal `filter` mengembalikan `[]`, bukan `0` |
| Pemahaman pertanyaan 3 | belum tepat — perlu penjelasan ulang |
| Checklist `README.md` | belum dicentang (menunggu pertanyaan lanjutan dijawab dengan benar) |

**Pertanyaan lanjutan untuk memastikan pemahaman:**

1. Untuk Andi, apa hasil `daftar.filter(...)` dan `.map(...)`, dan dari mana angka `0` di
   hasil akhir berasal?
2. Kalau suatu saat data punya status baru `"pending"` dan hasil `ringkasanStatus` wajib
   punya key `pending`, apakah cara `filter().length` masih bisa dipakai? Bagian mana yang
   harus diubah?
3. Kapan sebuah soal butuh object akumulator + bracket notation seperti Day 4, dan kapan
   cukup memakai object literal dengan key tetap seperti Day 5?
