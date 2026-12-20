# Evaluasi Akhir — Product Explorer

Dikerjakan setelah semua milestone Final Project selesai. Evaluasi terdiri dari tiga bagian
dengan total **100 poin**. Kerjakan **tanpa membuka materi dan tanpa AI**; mentor akan menilai
project, jawaban, dan penjelasan lisanmu.

- Target lulus: **total ≥ 75**, semua fitur wajib berfungsi, tidak ada error di Console, dan
  bagian project ≥ 30/50.
- Tulis jawaban Bagian B dan C di file baru `final-project/evaluation-answers.md` (atau lembar
  terpisah), lalu kirim ke mentor.

---

## Bagian A — Penilaian Project (50 poin)

Dinilai oleh mentor dari kode + demo aplikasi.

| Aspek | Poin | Kriteria |
|---|---:|---|
| Fetch & render katalog | 10 | Data DummyJSON diambil dengan `fetch` + `async/await`, dicek `response.ok`, dipetakan ke bentuk sederhana, dirender sebagai kartu sesuai kontrak |
| Pencarian & filter kategori | 8 | Bekerja sendiri dan bersamaan, case-insensitive, `#pesan-kosong` muncul saat hasil kosong, data asli tidak berubah |
| Keranjang | 12 | Tambah, `+`, `−` (jumlah 1 → hapus), hapus item, kosongkan; item tidak dobel; `#jumlah-keranjang` benar |
| Batas stok | 5 | Tidak bisa melebihi stok; produk stok 0 tidak bisa ditambahkan; tombol disabled tepat |
| Perhitungan total & diskon | 8 | `hitungRingkasanKeranjang` murni, diskon 10% untuk subtotal ≥ Rp500.000, format rupiah benar, tetap dihitung saat katalog difilter |
| Loading, error, Coba Lagi | 4 | Status loading/error/kosong tampil di kondisi yang tepat; tombol Coba Lagi berfungsi |
| Kualitas kode | 3 | Nama jelas, function satu tugas, listener delegasi dipasang sekali, tanpa `console.log` debug, tidak ada kode mati |
| **Total Project** | **50** | |

**Penalti:** error di Console saat penggunaan normal (−5 per jenis error), fitur wajib tidak
berfungsi (−poin aspek terkait), memakai framework/library di luar ketentuan (project dinilai 0
dan dibahas dengan mentor).

**Bonus (maks. +5, hanya jika total project sudah ≥ 40):** `localStorage`, sorting, modal
konfirmasi, debounce pencarian, atau peningkatan UX lain yang bisa dijelaskan.

---

## Bagian B — Soal Pemahaman (30 poin)

Masing-masing 3 poin. Jawab singkat, jelas, dengan contoh kode bila perlu.

1. **Function & return.** Tulis function `hitungTotal(harga, jumlah, member)` yang mengembalikan
   `harga * jumlah`, lalu dikurangi 10% kalau `member` bernilai `true`. Jelaskan beda `return`
   dengan `console.log` di dalam function tersebut.

2. **Scope & alur eksekusi.** Apa output kode berikut? Jelaskan kenapa.
   ```js
   let x = 1;
   function ubah() {
     let x = 2;
     x = 3;
   }
   ubah();
   console.log(x);
   ```

3. **Scope (lanjutan).** Apa output kode berikut? Jelaskan.
   ```js
   const nilai = 10;
   function cek() {
     if (true) {
       const nilai = 20;
     }
     return nilai;
   }
   console.log(cek());
   ```
   Apa yang terjadi kalau `const` di dalam blok diganti `var`? Kenapa?

4. **Array methods.** Dari data berikut, tulis satu baris untuk setiap permintaan:
   ```js
   const produk = [
     { nama: 'Mouse', harga: 85000, stok: 12 },
     { nama: 'Keyboard', harga: 450000, stok: 0 },
     { nama: 'Monitor', harga: 1750000, stok: 4 },
   ];
   ```
   a) Array nama produk yang stoknya > 0. b) Object produk dengan harga tertinggi (pakai `find`
   setelah mengurutkan salinan, atau `reduce`). c) Total nilai stok semua produk
   (`harga * stok`). d) Apakah semua produk harganya di atas 100.000? (pakai `every`)

5. **Referensi & salinan.** Apa output kode berikut? Jelaskan beda `const salinan = [...produk]`
   dengan `const salinan = produk`.
   ```js
   const produk = [{ nama: 'Mouse', stok: 12 }];
   const salinan = [...produk];
   salinan[0].stok = 0;
   console.log(produk[0].stok);
   ```

6. **DOM & event.** Kenapa pada form di project ini perlu `event.preventDefault()`? Lalu mengapa
   tombol `+`, `−`, dan `Hapus` di keranjang wajib memakai `type="button"`?

7. **Event delegation.** Jelaskan kenapa listener klik cukup dipasang sekali di `#keranjang`,
   padahal item keranjang dibuat ulang setiap kali `renderKeranjang()` dipanggil. Apa yang terjadi
   kalau listener dipasang di dalam `renderKeranjang()`?

8. **Async/await.** Apa output kode berikut? Jelaskan urutannya.
   ```js
   async function proses() {
     console.log('1');
     const hasil = await Promise.resolve('selesai');
     console.log(hasil);
   }
   console.log('mulai');
   proses();
   console.log('akhir');
   ```

9. **Fetch & error handling.** Kenapa kode berikut bisa membuat `data.title` bernilai `undefined`
   padahal tidak ada error yang tertangkap `catch`? Perbaiki dengan memakai `response.ok`.
   ```js
   try {
     const response = await fetch('https://dummyjson.com/products/999999');
     const data = await response.json();
     console.log(data.title);
   } catch (error) {
     console.log('Gagal:', error.message);
   }
   ```

10. **JSON & data API.** Tulis JSON yang valid untuk object `{ nama: 'Mouse', harga: 85000, stok: 12 }`.
    Lalu jelaskan kenapa `JSON.parse("{nama: 'Mouse'}")` gagal dan bagaimana cara menanganinya
    supaya aplikasi tidak crash.

---

## Bagian C — Logika & Debugging (20 poin)

### C1. Logika Diskon (8 poin)

Tulis function `hitungTotalSetelahDiskon(subtotal)` yang mengembalikan total akhir dengan aturan:
diskon 10% jika subtotal ≥ 500.000 (dibulatkan ke rupiah terdekat), selain itu tanpa diskon.
Sertakan minimal 3 test case beserta hasil yang diharapkan (di bawah batas, tepat di batas, di
atas batas).

### C2. Prediksi Bug (6 poin)

Di final project, user menemukan bug: setelah menambah item ke keranjang, ringkasan total di
layar tidak berubah walau item sudah muncul di daftar keranjang. Sebutkan **tiga** kemungkinan
penyebab dan cara mengecek masing-masing.

### C3. Perbaiki Kode (6 poin)

Kode berikut bermaksud menampilkan produk yang namanya mengandung kata kunci. Ada beberapa bug.
Sebutkan bug-nya dan tulis perbaikannya.

```js
let daftarProduk = [
  { nama: 'Mouse Wireless', harga: 85000 },
  { nama: 'Keyboard Mekanik', harga: 450000 },
];

function cari(kataKunci) {
  const hasil = daftarProduk.filter((produk) => {
    produk.nama.toLowerCase().includes(kataKunci);
  });
  const katalog = document.querySelector('#katalog');
  katalog.innerHTML = hasil.map((p) => `<div>${p.nama} - Rp${p.harga}</div>`).join('');
}
```

---

## Lembar Penilaian Mentor

| Bagian | Nilai Maks | Nilai |
|---|---:|---:|
| A. Project | 50 (+5 bonus) | |
| B. Soal pemahaman (10 × 3) | 30 | |
| C. Logika & debugging | 20 | |
| **Total** | **100** | |

Catatan mentor:

- Kekuatan:
- Yang perlu diperdalam:
- Rekomendasi latihan setelah program selesai:

Setelah evaluasi selesai dan nilainya ≥ 75, centang checklist Final Project & Evaluasi di
`README.md`, lalu isi bagian "Sudah Dikuasai" dan "Masih Perlu Latihan".
