# JS Holiday Learn

Dashboard utama workspace belajar JavaScript pribadi.

- **Periode:** 19 Desember 2026 – 6 Januari 2027 (18 hari)
- **Target sesi:** ±15 sesi, 30–45 menit per sesi
- **Metode:** Hybrid — konsep singkat (5–10 mnt) → praktik coding (15–20 mnt) → review & evaluasi (5–10 mnt)
- **Stack:** Vanilla JavaScript, HTML, CSS, VS Code, Prettier (opsional)

## Tujuan

Menjadi lebih mandiri dalam menulis JavaScript: paham apa yang ditulis, kenapa kode bekerja, dan
bisa menerapkannya di project nyata — bukan sekadar kode yang jalan.

## Profil Belajar

- Siswa SMK RPL kelas 11.
- Sudah kenal: `let`/`const`, `if/else`, `&&`/`||`, perulangan, array, `forEach`/`map`/`find`/`filter`,
  object, `querySelector`/`querySelectorAll`, `textContent`/`innerHTML`, `addEventListener`.
- Ingin memperkuat: function & return, scope, logika, array/object, array methods, modern JS, DOM &
  event, async, Promise, async/await, Fetch API, error handling, debugging.
- OOP dan framework (React/Next/Vue) **bukan** prioritas.

## Target Kemampuan Akhir (6 Januari 2027)

1. Membuat function dengan parameter dan `return` secara mandiri.
2. Memahami scope dan alur eksekusi JavaScript.
3. Mengolah data dengan array dan object.
4. Memakai array methods untuk kasus nyata.
5. Memakai modern JavaScript (template literal, destructuring, spread/rest, `Set`).
6. Memanipulasi DOM dan menangani event.
7. Membuat halaman web interaktif sederhana.
8. Memahami synchronous vs asynchronous JavaScript.
9. Memakai Promise dan async/await.
10. Mengambil dan mengolah data API dengan Fetch.
11. Melakukan debugging tanpa selalu bergantung pada AI.
12. Membangun aplikasi sederhana dengan bantuan AI seminimal mungkin.

## Peta Folder

```text
js-holiday-learn/
├── README.md                <- dashboard ini
├── agents.md                <- aturan mentor (dibaca AI sebelum mendampingi)
├── week-01-javascript-core/ <- Day 1–3: function, return, scope, parameter, logika
│   ├── day-01-function-return.md / day-01-practice.js
│   ├── day-02-scope.md / day-02-practice.js
│   ├── day-03-parameter-argument.md / day-03-practice.js
│   └── review.md
├── week-02-array-object/    <- Day 4–6: array, object, array methods, modern data
│   ├── lessons/  day-04..day-06 (materi)
│   ├── practices/ day-04..day-06-practice.js (latihan)
│   └── review.md
├── week-03-modern-js-dom/   <- Day 7–9: template literal, DOM, event, form
│   ├── lessons/  day-07..day-09 (materi)
│   ├── practices/ day-07..day-09 (index.html + practice.js)
│   └── review.md
├── week-04-mini-project/    <- Day 10–12: Inventory Manager
│   └── inventory-manager/ README.md (brief + milestone), index.html, style.css, script.js
├── week-05-async-api/       <- Day 13–15: async, Promise, async/await, Fetch
│   ├── lessons/  day-13..day-15 (materi)
│   ├── practices/ day-13..day-15-practice.js
│   └── review.md
└── final-project/           <- Day 16–18: Product Explorer (spesifikasi + evaluasi)
    ├── README.md (brief + milestone), evaluation.md, index.html, style.css, script.js
```

## Roadmap Lengkap

### Week 01 — JavaScript Core (19–21 Des)

| Hari | Tanggal | Materi | Materi | Latihan |
|---|---|---|---|---|
| 1 | 19 Des | Function, parameter, argument, return, `return` vs `console.log` | [day-01-function-return.md](week-01-javascript-core/day-01-function-return.md) | [day-01-practice.js](week-01-javascript-core/day-01-practice.js) |
| 2 | 20 Des | Scope & alur eksekusi | [day-02-scope.md](week-01-javascript-core/day-02-scope.md) | [day-02-practice.js](week-01-javascript-core/day-02-practice.js) |
| 3 | 21 Des | Parameter & argument lanjutan, conditional, logical thinking, validasi | [day-03-parameter-argument.md](week-01-javascript-core/day-03-parameter-argument.md) | [day-03-practice.js](week-01-javascript-core/day-03-practice.js) |

### Week 02 — Array & Object (22–24 Des)

| Hari | Tanggal | Materi | Materi | Latihan |
|---|---|---|---|---|
| 4 | 22 Des | Array, object, akses & ubah data, nested, array of objects | [day-04-array-object.md](week-02-array-object/lessons/day-04-array-object.md) | [day-04-practice.js](week-02-array-object/practices/day-04-practice.js) |
| 5 | 23 Des | `map()`, `filter()`, `find()`, chaining | [day-05-map-filter-find.md](week-02-array-object/lessons/day-05-map-filter-find.md) | [day-05-practice.js](week-02-array-object/practices/day-05-practice.js) |
| 6 | 24 Des | `some()`, `every()`, destructuring, spread/rest, `Set` | [day-06-some-every-destructuring.md](week-02-array-object/lessons/day-06-some-every-destructuring.md) | [day-06-practice.js](week-02-array-object/practices/day-06-practice.js) |

### Week 03 — Modern JavaScript & DOM (25–27 Des)

| Hari | Tanggal | Materi | Materi | Latihan |
|---|---|---|---|---|
| 7 | 25 Des | Template literals, DOM selection, rendering data | [day-07-template-dom.md](week-03-modern-js-dom/lessons/day-07-template-dom.md) | [day-07-render-produk/](week-03-modern-js-dom/practices/day-07-render-produk/index.html) |
| 8 | 26 Des | Event listener, form handling, manipulasi elemen | [day-08-event-form.md](week-03-modern-js-dom/lessons/day-08-event-form.md) | [day-08-form-produk/](week-03-modern-js-dom/practices/day-08-form-produk/index.html) |
| 9 | 27 Des | Latihan gabungan: interaksi pengguna | [day-09-latihan.md](week-03-modern-js-dom/lessons/day-09-latihan.md) | [day-09-daftar-belanja/](week-03-modern-js-dom/practices/day-09-daftar-belanja/index.html) |

### Week 04 — Mini Project: Inventory Manager (28–30 Des)

| Hari | Tanggal | Fokus | Brief |
|---|---|---|---|
| 10 | 28 Des | Milestone 1: tampilkan daftar barang + tambah barang | [inventory-manager/README.md](week-04-mini-project/inventory-manager/README.md) |
| 11 | 29 Des | Milestone 2: edit, hapus, cari barang | [inventory-manager/README.md](week-04-mini-project/inventory-manager/README.md) |
| 12 | 30 Des | Milestone 3: kelola stok + rapikan kode | [inventory-manager/README.md](week-04-mini-project/inventory-manager/README.md) |

### Week 05 — Async JavaScript & API (31 Des–2 Jan)

| Hari | Tanggal | Materi | Materi | Latihan |
|---|---|---|---|---|
| 13 | 31 Des | Sync vs async, callback, Promise, `.then()`/`.catch()` | [day-13-async-dasar.md](week-05-async-api/lessons/day-13-async-dasar.md) | [day-13-practice.js](week-05-async-api/practices/day-13-practice.js) |
| 14 | 1 Jan | async/await, `try/catch`, JSON, HTTP dasar | [day-14-async-await.md](week-05-async-api/lessons/day-14-async-await.md) | [day-14-practice.js](week-05-async-api/practices/day-14-practice.js) |
| 15 | 2 Jan | Fetch API, olah response, error handling | [day-15-fetch-api.md](week-05-async-api/lessons/day-15-fetch-api.md) | [day-15-practice.js](week-05-async-api/practices/day-15-practice.js) |

### Week 06 — Final Project & Evaluasi (3–6 Jan)

| Hari | Tanggal | Fokus | Brief |
|---|---|---|---|
| 16 | 3 Jan | Rencana + Milestone 1: ambil data API & tampilkan produk | [final-project/README.md](final-project/README.md) |
| 17 | 4 Jan | Milestone 2: cari, filter kategori, keranjang | [final-project/README.md](final-project/README.md) |
| 18 | 5–6 Jan | Milestone 3: total & diskon, loading/error, polishing, evaluasi | [final-project/README.md](final-project/README.md) & [evaluation.md](final-project/evaluation.md) |

Hari tanpa sesi (mis. 6 Jan sore) dipakai untuk istirahat atau mengejar materi yang belum paham.

## Cara Menggunakan Workspace

1. Buka folder `js-holiday-learn` di VS Code.
2. Mulai dari `week-01-javascript-core/day-01-function-return.md` (atau lanjutkan dari progress tracker).
3. Baca materi ±5–10 menit, lalu langsung buka file latihan di hari yang sama.
4. Kerjakan latihan **sendiri** sampai test case `LULUS`.
5. Minta AI melakukan code review dengan mengirim kode kamu (AI membaca `agents.md`).
6. Setelah paham dan lulus pertanyaan pemahaman, centang progress tracker.
7. Jika stuck: baca bagian "Kesalahan umum" di materi, lalu tanya AI dengan kalimat seperti
   "kasih petunjuk, jangan kasih jawaban".

## Cara Menjalankan File JavaScript

Semua latihan Week 1, 2, dan 5 dijalankan dengan Node.js dari terminal VS Code di folder
`js-holiday-learn`:

```bash
node week-01-javascript-core/day-01-practice.js
node week-02-array-object/practices/day-04-practice.js
node week-05-async-api/practices/day-13-practice.js
```

Latihan DOM (Week 3) dan project dijalankan di browser:

- Klik dua kali file `index.html`, atau
- VS Code → klik kanan `index.html` → **Open with Live Server** (jika ada), atau
- buka lewat terminal: `start week-03-modern-js-dom/practices/day-07-render-produk/index.html`

Hasil latihan DOM muncul di halaman (kotak "Hasil Tes") dan di Console browser (F12 → Console).
Final project membutuhkan koneksi internet karena mengambil data dari API publik.

Cek versi Node: `node --version` (disarankan v18 ke atas agar `fetch` tersedia).

## Menggunakan `agents.md`

`agents.md` adalah aturan main untuk AI yang mendampingi. Sebelum bertanya, kamu bisa menulis:

> "Baca agents.md dan README.md dulu. Lanjut dari progress terakhir."

Contoh perintah lain: "Cek kode gw", "Kasih petunjuk jangan kasih jawaban", "Tes pemahaman gw",
"Jelaskan baris ini", "Kasih latihan tambahan", "Lanjut ke materi berikutnya".

## Progress Tracker

Centang hanya setelah latihan lulus, bisa menjelaskan ulang, dan menjawab pertanyaan pemahaman.

### Week 01 — JavaScript Core

- [ ] Day 1 — Function, parameter, argument, return, `return` vs `console.log`
- [ ] Day 2 — Scope dan alur eksekusi
- [ ] Day 3 — Parameter lanjutan, conditional, logical thinking, validasi
- [ ] Week 01 review selesai ([review.md](week-01-javascript-core/review.md))

### Week 02 — Array & Object

- [ ] Day 4 — Array, object, akses & ubah data
- [ ] Day 5 — `map`, `filter`, `find`
- [ ] Day 6 — `some`, `every`, destructuring, spread/rest, `Set`
- [ ] Week 02 review selesai ([review.md](week-02-array-object/review.md))

### Week 03 — Modern JavaScript & DOM

- [ ] Day 7 — Template literals, DOM selection, rendering data
- [ ] Day 8 — Event listener, form handling, manipulasi elemen
- [ ] Day 9 — Latihan gabungan interaksi pengguna
- [ ] Week 03 review selesai ([review.md](week-03-modern-js-dom/review.md))

### Week 04 — Inventory Manager

- [ ] Milestone 1 — Tampilkan daftar barang + tambah barang
- [ ] Milestone 2 — Edit, hapus, cari barang
- [ ] Milestone 3 — Kelola stok + rapikan kode
- [ ] Mini project selesai & bisa dijelaskan sendiri

### Week 05 — Async JavaScript & API

- [ ] Day 13 — Sync/async, callback, Promise, `.then()`/`.catch()`
- [ ] Day 14 — async/await, `try/catch`, JSON, HTTP dasar
- [ ] Day 15 — Fetch API, olah response, error handling
- [ ] Week 05 review selesai ([review.md](week-05-async-api/review.md))

### Final Project & Evaluasi

- [ ] Milestone 1 — Ambil data API & tampilkan produk
- [ ] Milestone 2 — Cari, filter kategori, keranjang
- [ ] Milestone 3 — Total & diskon, loading/error, polish
- [ ] Evaluasi akhir selesai ([evaluation.md](final-project/evaluation.md))

## Sudah Dikuasai

Isi dengan yang sudah lolos latihan **dan** bisa dijelaskan sendiri.

- _(belum ada)_

## Masih Perlu Latihan

- _(belum ada — akan diisi setelah evaluasi pertama)_

## Aturan Belajar

1. Coba dulu minimal 10 menit sebelum bertanya.
2. Kode yang jalan belum berarti sudah paham — harus bisa menjelaskan.
3. Satu sesi satu konsep. Tidak perlu buru-buru pindah materi.
4. Boleh istirahat. Boleh mengulang.
5. Jangan menyalin solusi AI tanpa mengetik ulang dan memahaminya.
