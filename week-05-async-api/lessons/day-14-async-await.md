# Day 14 — Async/Await, Try/Catch, JSON & HTTP Dasar

> Materi utama: **async/await, try/catch, JSON, HTTP**
> Latihan: [../practices/day-14-practice.js](../practices/day-14-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Menulis function `async` dan memakai `await` untuk menunggu Promise.
- Menangani error Promise dengan `try/catch/finally` dan `throw new Error(...)`.
- Mengubah object/array menjadi teks JSON (`JSON.stringify`) dan sebaliknya (`JSON.parse`).
- Menangani JSON yang rusak dengan `try/catch`.
- Menjelaskan dasar HTTP: method, URL, status code, header, body.

---

## 1. `async` dan `await`

`async/await` adalah cara menulis kode Promise yang terlihat seperti kode biasa (atas ke bawah).

```js
function tunggu(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

async function ambilNilaiSiswa(nama) {
  console.log('Mencari nilai ' + nama + '...');
  await tunggu(300); // tunggu 300ms tanpa menghentikan kode lain di luar function ini
  return { nama: nama, nilai: 85 };
}

ambilNilaiSiswa('Rina').then(function (hasil) {
  console.log(hasil.nilai); // 85
});

console.log('Kode lain tetap jalan duluan');
```

Aturan penting:

- `async` ditulis sebelum `function`. Function `async` **selalu mengembalikan Promise**.
- Nilai yang di-`return` dari function `async` menjadi nilai **resolve** dari Promise-nya.
- `throw new Error('...')` di dalam function `async` menjadi **reject** dengan error itu.
- `await` menunggu Promise selesai, lalu menghasilkan nilainya. `await` **hanya boleh** di dalam function `async`.
- Saat `await` "menunggu", JavaScript tetap menjalankan kode lain di luar function tersebut.

Perbandingan:

```js
// Promise chain
function totalDuaKali(harga) {
  return ambilHarga(harga).then(function (h) {
    return h * 2;
  });
}

// async/await
async function totalDuaKaliAwait(harga) {
  const h = await ambilHarga(harga);
  return h * 2;
}
```

(Function `ambilHarga` di atas hanya ilustrasi.)

---

## 2. `try/catch/finally`

Kalau Promise di-`await` gagal (reject), `await` akan **melempar error**. Tangkap dengan `try/catch`.

```js
function ambilNilaiSiswa(nama) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (nama === 'Rina') {
        resolve({ nama: 'Rina', nilai: 85 });
      } else {
        reject(new Error('Siswa tidak ditemukan'));
      }
    }, 200);
  });
}

async function tampilkanNilai(nama) {
  try {
    const siswa = await ambilNilaiSiswa(nama);
    console.log(nama + ': ' + siswa.nilai);
  } catch (error) {
    console.log('Gagal: ' + error.message);
  } finally {
    console.log('Selesai memproses ' + nama);
  }
}

tampilkanNilai('Rina');
// Rina: 85
// Selesai memproses Rina

tampilkanNilai('Budi');
// Gagal: Siswa tidak ditemukan
// Selesai memproses Budi
```

- `try` → kode yang mungkin gagal.
- `catch (error)` → dijalankan kalau ada error; `error.message` berisi pesan.
- `finally` → selalu dijalankan, mau sukses atau gagal (mis. untuk menyembunyikan loading).
- Melempar error sendiri: `throw new Error('Pesan error')`.

---

## 3. JSON

JSON = format **teks** untuk pertukaran data (mirip object/array JavaScript, tapi aturannya lebih ketat).

```js
const produk = { id: 1, nama: 'Mouse', harga: 85000, aktif: true, kategori: null };

const teks = JSON.stringify(produk);
console.log(teks); // {"id":1,"nama":"Mouse","harga":85000,"aktif":true,"kategori":null}
console.log(typeof teks); // 'string'

const kembali = JSON.parse(teks);
console.log(kembali.nama); // Mouse  (kembali jadi object)

console.log(JSON.stringify([{ id: 1 }, { id: 2 }])); // [{"id":1},{"id":2}]
```

Aturan JSON yang sering bikin `JSON.parse` gagal:

- Key **wajib** pakai kutip ganda: `{"nama": "Mouse"}` — bukan `{nama: "Mouse"}` dan bukan `{'nama': 'Mouse'}`.
- String wajib kutip ganda.
- Tidak boleh ada koma di akhir (`{"a": 1,}` salah).
- Tidak bisa menyimpan function atau `undefined` (properti `undefined` hilang saat `stringify`).

```js
try {
  const data = JSON.parse('{nama: "Mouse"}');
  console.log(data);
} catch (error) {
  console.log('JSON tidak valid: ' + error.message);
}
```

---

## 4. HTTP Dasar

Setiap kali aplikasi mengambil data dari server, terjadi **HTTP request → HTTP response**.

**Request** berisi:
- **Method**: `GET` (ambil data), `POST` (kirim/buat data baru), `PUT`/`PATCH` (ubah), `DELETE` (hapus).
- **URL / endpoint**: alamat resource, mis. `https://dummyjson.com/products/1`.
  Bagian setelah `?` disebut **query string**: `?limit=5&skip=0` (pasangan key=value).
- **Headers**: informasi tambahan, mis. `Content-Type: application/json`.
- **Body** (opsional): data yang dikirim, biasanya JSON.

**Response** berisi:
- **Status code**:

| Kode | Arti |
|---|---|
| 200 OK | berhasil |
| 201 Created | berhasil membuat data baru |
| 400 Bad Request | permintaan salah / data tidak valid |
| 401 / 403 | belum login / tidak punya izin |
| 404 Not Found | data/alamat tidak ditemukan |
| 500 Internal Server Error | server error |

- **Headers** dan **body** (sering berupa teks JSON).
- Status 200–299 disebut **OK** (`response.ok === true`).

Contoh bentuk respons API nyata (DummyJSON):

```text
GET https://dummyjson.com/products?limit=5

{
  "products": [
    { "id": 1, "title": "Essence Mascara Lash Princess", "price": 9.99, "stock": 99, ... },
    ...
  ],
  "total": 194,
  "skip": 0,
  "limit": 5
}
```

Perhatikan: nama field dari API belum tentu sama dengan yang kamu mau (`title` = nama produk,
`price` = harga, `stock` = stok). Nanti di latihan kamu memetakan field API ke bentuk data sendiri.

> Di browser, kamu bisa melihat semua request di DevTools → tab **Network** (dibahas besok saat
> memakai `fetch`).

---

## 5. Menjalankan Beberapa Promise Sekaligus: `Promise.all`

```js
async function ambilTigaHarga() {
  const hasil = await Promise.all([
    tunggu(100).then(function () {
      return 10000;
    }),
    tunggu(100).then(function () {
      return 25000;
    }),
    tunggu(100).then(function () {
      return 40000;
    }),
  ]);
  return hasil;
}

ambilTigaHarga().then(function (harga) {
  console.log(harga); // [10000, 25000, 40000]
});
```

- `Promise.all([p1, p2, p3])` menjalankan semuanya **bersamaan** dan menunggu semuanya selesai.
- Hasilnya array berisi hasil sesuai urutan.
- Kalau salah satu reject, `Promise.all` ikut reject dengan error pertama.
- Kalau `await` satu per satu, prosesnya berurutan (lebih lambat).

---

## 6. Kesalahan Umum

1. **Lupa `await`** → yang didapat adalah object Promise, bukan nilainya:
   ```js
   function tunggu(ms) {
     return new Promise(function (resolve) {
       setTimeout(resolve, ms);
     });
   }

   async function contoh() {
     const hasil = tunggu(10); // SALAH: tidak ada await
     console.log(hasil); // Promise { <pending> }
   }
   ```
2. **Memakai `await` di function yang bukan `async`** → `SyntaxError`.
3. **`try/catch` tanpa `await`** → rejection tidak tertangkap karena belum ditunggu.
4. **Menulis `console.log(error)`** → menampilkan seluruh object error; biasakan `error.message`.
5. **`JSON.parse` pada data yang sudah berupa object** → error; `JSON.parse` hanya untuk string.
6. **JSON dengan kutip tunggal atau key tanpa kutip** → `SyntaxError` saat `JSON.parse`.
7. **Lupa `return` di dalam function `async`** → Promise resolve dengan `undefined`.
8. **Mengira `finally` hanya jalan saat sukses** → `finally` selalu jalan.

---

## 7. Latihan

Buka [../practices/day-14-practice.js](../practices/day-14-practice.js). Data: `daftarProduk`
(4 produk), helper `tunggu(ms)` sudah disediakan.

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `keJson(nilai)` | Kembalikan `JSON.stringify(nilai)` |
| 2 (wajib) | `dariJsonAman(teks)` | `JSON.parse` dalam `try/catch`: sukses `{ sukses: true, data }`, gagal `{ sukses: false, error: 'JSON tidak valid' }` |
| 3 (wajib) | `muatProduk(id)` (async) | `await tunggu(20)`, cari produk by id; tidak ada → `throw new Error('Produk tidak ditemukan')`; return produknya |
| 4 (wajib) | `muatDuaProduk(idA, idB)` (async) | `await muatProduk(idA)` dan `await muatProduk(idB)`, kembalikan `[produkA, produkB]` |
| 5 (wajib) | `muatProdukAman(id)` (async) | Bungkus `muatProduk` dengan `try/catch`: sukses `{ sukses: true, data }`, gagal `{ sukses: false, pesan: error.message }` |
| 6 (bonus) | `muatDuaProdukCepat(idA, idB)` (async) | Sama seperti Tugas 4 tapi memakai `Promise.all` |

Jalankan:

```bash
node week-05-async-api/practices/day-14-practice.js
```

## 8. Hasil yang Diharapkan

```js
keJson({ nama: 'Mouse', stok: 12 }); // '{"nama":"Mouse","stok":12}'
keJson([1, 2, 3]);                   // '[1,2,3]'

dariJsonAman('{"id":1,"aktif":true}'); // { sukses: true, data: { id: 1, aktif: true } }
dariJsonAman('{nama: "Mouse"}');       // { sukses: false, error: 'JSON tidak valid' }

await muatProduk(1);  // { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 12 }
await muatProduk(99); // throw Error('Produk tidak ditemukan')

await muatDuaProduk(1, 3); // [produk id 1, produk id 3]
await muatDuaProduk(1, 99); // throw Error('Produk tidak ditemukan')

await muatProdukAman(2);  // { sukses: true, data: { id: 2, nama: 'Keyboard Mekanik', ... } }
await muatProdukAman(99); // { sukses: false, pesan: 'Produk tidak ditemukan' }

await muatDuaProdukCepat(2, 4); // [produk id 2, produk id 4]
```

## 9. Tantangan Tambahan (Bonus)

`muatDuaProdukCepat(idA, idB)` di file latihan — gunakan `Promise.all([muatProduk(idA), muatProduk(idB)])`
lalu `await` hasilnya.

## 10. Sebelum Lanjut, Cek Diri Sendiri

- Apa yang dikembalikan function `async` kalau di dalamnya `return 5`? Kalau `throw new Error('x')`?
- Kenapa `const data = muatProduk(1); console.log(data.nama);` menghasilkan `undefined`?
- Apa bedanya `catch (error) { console.log(error); }` dengan `console.log(error.message)`?
- Tulis JSON yang valid untuk object `{ nama: 'Mouse', harga: 85000 }`.
- Status code 404 dan 500 artinya apa? Bagaimana cara tahu response sukses dari angka statusnya?
- Kapan memakai `Promise.all` daripada `await` satu per satu?
