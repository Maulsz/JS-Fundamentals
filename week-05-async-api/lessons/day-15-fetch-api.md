# Day 15 — Fetch API, Mengolah Response & Error Handling

> Materi utama: **fetch, `response.ok`, `response.json()`, mengolah data API, error handling**
> Latihan: [../practices/day-15-practice.js](../practices/day-15-practice.js)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Mengambil data dari API memakai `fetch(url)` + `async/await`.
- Mengecek `response.ok` dan membaca status code.
- Mengubah body response menjadi object dengan `response.json()`.
- Memetakan field API ke bentuk data yang kamu mau.
- Menangani dua jenis error: **error jaringan** dan **status HTTP gagal (4xx/5xx)**.
- Memakai `encodeURIComponent` untuk query pencarian.

---

## 1. `fetch` Pertama

`fetch(url)` mengembalikan **Promise** yang resolve ke object `Response` (begitu server menjawab).
Karena itu `fetch` hampir selalu dipakai dengan `async/await` atau `.then()`.

```js
async function ambilPenggunaPertama() {
  const response = await fetch('https://dummyjson.com/users/1');
  console.log(response.status); // 200
  console.log(response.ok);     // true

  const data = await response.json(); // body dibaca sebagai JSON -> object
  console.log(data.firstName); // Emily
  console.log(data.age);       // 29
}

ambilPenggunaPertama();
```

Dua langkah penting:

1. `await fetch(url)` → dapat **Response** (belum tentu isinya sudah siap dibaca).
2. `await response.json()` → membaca body dan mengubah JSON menjadi object/array JavaScript.
   `response.json()` juga mengembalikan Promise, jadi wajib di-`await`.

### Bentuk respons daftar data

Contoh memakai endpoint daftar pengguna:

```text
GET https://dummyjson.com/users?limit=3&select=id,firstName,age

{
  "users": [
    { "id": 1, "firstName": "Emily", "age": 29, ... },
    ...
  ],
  "total": 208,
  "skip": 0,
  "limit": 3
}
```

Daftarnya ada di properti `users`, bukan langsung array. Di endpoint produk (yang dipakai latihan),
bentuknya serupa: daftar ada di `products`, dan nama field-nya `title`, `price`, `stock`,
`category`, `thumbnail`.

Nama field API sering beda dengan istilah kita. Solusinya, buat function pemeta yang mengubah
data mentah API menjadi bentuk yang dipakai aplikasi. Contoh untuk pengguna:

```js
function kePenggunaSederhana(penggunaApi) {
  return {
    id: penggunaApi.id,
    nama: penggunaApi.firstName,
    umur: penggunaApi.age,
  };
}
```

Dengan pemetaan seperti ini, sisa aplikasi tidak perlu tahu bentuk mentah API. Kalau nanti sumber
API berubah, cukup ubah satu function pemeta itu.

---

## 2. `fetch` Tidak Reject Saat Status 404 / 500

Ini jebakan terbesar pemula:

```js
async function contohSalah() {
  try {
    const response = await fetch('https://dummyjson.com/users/999999');
    const data = await response.json(); // TIDAK error, isinya { message: "User ... not found" }
    console.log(data.firstName); // undefined
  } catch (error) {
    console.log('Masuk catch?'); // TIDAK, karena fetch tidak reject untuk 404
  }
}
```

`fetch` hanya **reject** kalau request-nya gagal total (tidak ada internet, domain salah, diblokir).
Kalau server menjawab dengan status 404 atau 500, `fetch` tetap **resolve** — `response.ok` bernilai
`false`. Jadi selalu cek `response.ok`:

```js
async function ambilPengguna(id) {
  const response = await fetch('https://dummyjson.com/users/' + id);

  if (!response.ok) {
    throw new Error('Pengguna tidak ditemukan'); // status 404 -> kita lempar sendiri
  }

  const data = await response.json();
  return kePenggunaSederhana(data);
}
```

| Kejadian | `fetch` | `response.ok` | Cara menangani |
|---|---|---|---|
| Sukses 200 | resolve | `true` | baca `response.json()` |
| 404 / 500 | resolve | `false` | cek `response.ok`, `throw new Error(...)` |
| Internet mati / domain salah | reject | — | `try/catch` di pemanggil |

`throw new Error(...)` di dalam function `async` membuat Promise-nya reject, sehingga bisa
ditangkap pemanggil dengan `try/catch` (atau `.catch()`).

---

## 3. `try/catch` di Sekitar `fetch`

```js
async function ambilPenggunaAman(id) {
  try {
    const response = await fetch('https://dummyjson.com/users/' + id);

    if (!response.ok) {
      throw new Error('Pengguna tidak ditemukan');
    }

    const data = await response.json();
    return { sukses: true, data: kePenggunaSederhana(data) };
  } catch (error) {
    return { sukses: false, pesan: error.message };
  }
}
```

Hasil:

- `ambilPenggunaAman(1)` → `{ sukses: true, data: { id: 1, nama: 'Emily', umur: 29 } }`
- `ambilPenggunaAman(999999)` → `{ sukses: false, pesan: 'Pengguna tidak ditemukan' }`
- Internet mati → `{ sukses: false, pesan: 'fetch failed' }` (pesan tergantung runtime)

Mengembalikan object `{ sukses, data/pesan }` membuat pemanggil tidak perlu `try/catch` lagi,
mirip pola di Day 14.

---

## 4. Query String & `encodeURIComponent`

Query string dimulai dengan `?` dan berisi pasangan `key=value` yang dipisah `&`:

```text
https://dummyjson.com/products?limit=5&skip=10
https://dummyjson.com/products/search?q=phone&limit=5
```

Kalau nilai berasal dari input user, **selalu** bungkus dengan `encodeURIComponent` supaya spasi,
`&`, `?`, `#`, dan karakter khusus tidak merusak URL:

```js
const kataKunci = 'emily johnson';
const url = 'https://dummyjson.com/users/search?q=' + encodeURIComponent(kataKunci) + '&limit=5';
// .../users/search?q=emily%20johnson&limit=5
```

Endpoint DummyJSON yang dipakai di contoh dan latihan:

| Kebutuhan | Endpoint | Bentuk hasil |
|---|---|---|
| Daftar pengguna (contoh) | `GET /users?limit=3` | `{ users: [...], total, skip, limit }` |
| Satu pengguna (contoh) | `GET /users/1` | object pengguna langsung |
| Pengguna tidak ada (contoh) | `GET /users/999999` | status 404, `{ message: "..." }` |
| Daftar produk (latihan) | `GET /products?limit=5` | `{ products: [...], total, skip, limit }` |
| Satu produk (latihan) | `GET /products/1` | object produk langsung |
| Cari produk (latihan) | `GET /products/search?q=phone&limit=5` | `{ products: [...], total, skip, limit }` |

`limit` dan `skip` adalah contoh query parameter. `limit=5` artinya ambil maksimal 5 data.

---

## 5. Memproses Banyak Permintaan Sekaligus

```js
async function ambilDuaPengguna(idA, idB) {
  const [a, b] = await Promise.all([
    ambilPenggunaAman(idA),
    ambilPenggunaAman(idB),
  ]);
  return [a, b];
}
```

Kalau `idA` dan `idB` diambil satu per satu dengan `await`, total waktunya jumlah keduanya.
Dengan `Promise.all`, dua request berjalan bersamaan.

---

## 6. Bentuk Lengkap di Browser (gambaran Final Project)

Nanti di final project, pola `fetch` dipakai di dalam function yang mengubah tampilan:

```js
async function muatData() {
  // 1. tampilkan status loading, sembunyikan error
  // 2. try {
  //      const response = await fetch(URL);
  //      if (!response.ok) throw new Error('Gagal mengambil data');
  //      const data = await response.json();
  //      daftarItem = data.<namaArray>.map(keItemSederhana);
  //      renderDaftar();
  //    } catch (error) {
  //      tampilkanPesanError(error.message);
  //    } finally {
  //      sembunyikanLoading();
  //    }
}
```

Di latihan hari ini kamu fokus pada **function pengambilan datanya** dulu (bisa dijalankan di
Node). Tampilan DOM-nya baru digabung di final project.

---

## 7. Kesalahan Umum

1. **Tidak mengecek `response.ok`** → data 404 dianggap sukses, lalu field yang dicari jadi `undefined`.
2. **Lupa `await response.json()`** → mendapat object Promise, bukan data.
3. **Lupa `await fetch(...)`** → `response.ok` bernilai `undefined` (karena `response` masih Promise).
4. **Lupa `async` pada function yang memakai `await`** → `SyntaxError`.
5. **`try/catch` hanya membungkus `response.json()`** → error jaringan dari `fetch` tidak tertangkap.
6. **Mengira daftar produk langsung array** → harus `data.products`, bukan `data` (di endpoint list).
7. **Nama field salah** → `data.nama` padahal API mengirim `data.title` → `undefined`.
8. **Tidak memakai `encodeURIComponent`** untuk input user di query string.
9. **Mengandalkan `error.message` berbahasa Indonesia** untuk error jaringan — pesan asli runtime
   bisa `fetch failed`; untuk status 404 baru pesan buatanmu.
10. **Menganggap API selalu online** → selalu sediakan `try/catch` dan pesan error yang bisa
    ditampilkan ke user.

---

## 8. Latihan

Buka [../practices/day-15-practice.js](../practices/day-15-practice.js). Latihan memakai
`fetch` bawaan Node 18+ ke `https://dummyjson.com` — **butuh internet**.

| Tugas | Function | Ringkasan |
|---|---|---|
| 1 (wajib) | `keProdukSederhana(produkApi)` | Ubah `{ id, title, price, stock, ... }` menjadi `{ id, nama, harga, stok }` |
| 2 (wajib) | `ambilDaftarProduk(batas = 5)` (async) | `fetch` daftar produk (`limit=batas`), cek `response.ok`, return array hasil `keProdukSederhana` |
| 3 (wajib) | `ambilProduk(id)` (async) | `fetch` satu produk; kalau `!response.ok` → `throw new Error('Produk tidak ditemukan')`; return hasil `keProdukSederhana` |
| 4 (wajib) | `ambilProdukAman(id)` (async) | Bungkus `ambilProduk` dengan `try/catch`: sukses `{ sukses: true, data }`, gagal `{ sukses: false, pesan: error.message }` |
| 5 (bonus) | `cariProduk(kataKunci)` (async) | `fetch` `/products/search?q=<kataKunci>&limit=5` (pakai `encodeURIComponent`), return array hasil `keProdukSederhana` |

Jalankan:

```bash
node week-05-async-api/practices/day-15-practice.js
```

> Tes memakai batas waktu 8 detik per panggilan. Kalau internet mati, tes yang butuh jaringan akan
> `BELUM` dengan pesan `ERROR: ...` — itu normal, bukan bug kodemu.

## 9. Hasil yang Diharapkan

```js
keProdukSederhana({ id: 1, title: 'Mouse', price: 85000, stock: 12, category: 'x' });
// { id: 1, nama: 'Mouse', harga: 85000, stok: 12 }

await ambilDaftarProduk();     // array 5 produk, tiap item { id, nama, harga, stok }
await ambilDaftarProduk(3);    // array 3 produk
await ambilProduk(1);          // { id: 1, nama: 'Essence Mascara Lash Princess', harga: 9.99, stok: 99 }
await ambilProduk(999999);     // throw Error('Produk tidak ditemukan')

await ambilProdukAman(1);      // { sukses: true, data: { id: 1, nama: '...', ... } }
await ambilProdukAman(999999); // { sukses: false, pesan: 'Produk tidak ditemukan' }

await cariProduk('phone');     // array maksimal 5 produk hasil pencarian
await cariProduk('zzzzq');     // []
```

Nilai `harga`/`stok`/`nama` produk tertentu bisa berubah sewaktu-waktu mengikuti data DummyJSON.
Tes memeriksa **bentuk dan tipe data**, bukan isi teks produk.

## 10. Tantangan Tambahan

Setelah semua tes lulus, coba sendiri di file terpisah (boleh `week-05-async-api/tantangan.js`):

- `ambilProdukAman(0)` → apa yang terjadi? (produk id 0 tidak ada di DummyJSON)
- `cariProduk('  ')` (spasi saja) → apa yang dikembalikan API? Bagaimana kamu akan menanganinya di
  aplikasi supaya tidak mengirim request yang tidak perlu?
- Buat `ambilKategori()` yang memanggil `https://dummyjson.com/products/category-list` dan
  mengembalikan array nama kategori.

## 11. Sebelum Lanjut ke Final Project, Cek Diri Sendiri

- Kenapa `fetch` ke URL yang 404 tidak masuk ke `catch` kalau tidak dicek `response.ok`?
- Apa bedanya `await fetch(url)` dan `await response.json()`? Apa yang dihasilkan masing-masing?
- Kapan error `fetch` benar-benar reject?
- Kenapa `data.products` dipakai, bukan `data`, pada endpoint daftar produk?
- Kenapa input pencarian dari user perlu `encodeURIComponent`?
- Bagaimana kamu menampilkan pesan error yang berbeda untuk "tidak ada internet" dan "produk tidak
  ditemukan" di halaman web nanti?
