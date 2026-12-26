# Week 03 — Review & Evaluasi Diri

Jangan isi checklist sebelum kamu benar-benar bisa menjelaskan tanpa membuka materi.

## 1. Ceklis Konsep

- [ ] Saya bisa memakai template literal dan `${...}` untuk menyusun teks/HTML.
- [ ] Saya bisa menyeleksi elemen dengan `querySelector` dan `querySelectorAll`.
- [ ] Saya tahu beda `textContent` dan `innerHTML` serta kapan memakai masing-masing.
- [ ] Saya bisa merender array of objects dengan `map()` + template literal + `join('')`.
- [ ] Saya bisa menambah/menghapus class dengan `classList` dan membaca `dataset`.
- [ ] Saya bisa menangani `submit` form: `preventDefault`, validasi, reset, pesan error.
- [ ] Saya bisa mengubah nilai input menjadi number dan memvalidasinya.
- [ ] Saya bisa memakai event delegation untuk tombol yang dibuat lewat render.
- [ ] Saya bisa menjelaskan pola "ubah data → panggil render → tampilan berubah".

## 2. Laporkan Hasil Latihan

Buka tiap `index.html` di browser dan catat ringkasan di kotak Hasil Tes:

| Latihan | Wajib lulus | Bonus lulus | Catatan |
|---|---|---|---|
| `day-07-render-produk` | ... / 12 | ... / 5 | |
| `day-08-form-produk` | ... / 25 | ... / 4 | |
| `day-09-daftar-belanja` | ... / 32 | ... / 4 | |

## 3. Pertanyaan Pemahaman (jawab tanpa buka materi)

1. Apa yang terjadi kalau `map()` pada render lupa di-`.join('')`?
2. Kenapa `querySelector('#x')` bisa mengembalikan `null`, dan apa yang biasanya salah?
3. Kenapa input dari user lebih aman ditampilkan dengan `textContent` daripada `innerHTML`?
4. Apa dua hal yang wajib dilakukan di awal listener `submit` form?
5. Kenapa tombol hapus di dalam daftar harus `type="button"`?
6. Jelaskan alur dari "user mencentang checkbox" sampai tampilan berubah di latihan Day 9.
7. Kenapa listener delegasi dipasang sekali di luar function render, bukan di dalam render?
8. Di latihan Day 9, kenapa `Number(event.target.dataset.id)` perlu `Number(...)`?

## 4. Tantangan Tanpa Panduan

Buat halaman baru dari nol di folder `week-03-modern-js-dom/tantangan/` (file `index.html` dan
`script.js` buatanmu sendiri). Tema: **Daftar Tugas (To-Do) Sederhana**.

Kebutuhan:

- Data awal 2 tugas: `{ id: 1, teks: 'Belajar template literal', selesai: true }`,
  `{ id: 2, teks: 'Latihan event delegation', selesai: false }`.
- Form tambah tugas (input teks + tombol Tambah). Teks kosong → pesan `Tugas tidak boleh kosong`.
- Tiap tugas tampil dengan checkbox (status selesai), teks tugas, dan tombol Hapus.
  Tugas selesai diberi class `selesai` (coret teksnya lewat CSS).
- Counter di bawah daftar: `Sisa tugas: N` (hitung yang belum selesai).
- Semua tombol/checkbox memakai event delegation.
- Semua perubahan langsung terlihat di halaman (render ulang dari data).

Uji manual sendiri:

- [ ] Tambah tugas baru → muncul di bawah, counter bertambah.
- [ ] Tambah teks kosong / spasi saja → pesan error muncul, data tidak berubah.
- [ ] Centang tugas → teks tercoret, counter berkurang.
- [ ] Hapus tugas → hilang dari halaman, counter menyesuaikan.
- [ ] Refresh halaman → kembali ke data awal (normal, belum ada penyimpanan).

Setelah selesai, minta mentor: "Cek tantangan Week 03 gw".

## 5. Refleksi

| Materi | Sudah paham? (Y/T) | Bagian yang masih bingung |
|---|---|---|
| Template literal | | |
| `querySelector` / `querySelectorAll` | | |
| `textContent` vs `innerHTML` | | |
| Render data (`map` + `join`) | | |
| `classList` & `dataset` | | |
| Form handling & validasi | | |
| Event delegation | | |
| Pola data → render → event | | |

Setelah semua "Sudah paham" terisi Y dan mentor sudah menguji pemahamanmu, baru centang Week 03
di `README.md`.

## 6. Day 7 — Tes Pemahaman (belum dijawab)

Materi, alur logic, koreksi, dan alternatif Day 7 ada di
[lessons/day-07-template-dom.md](lessons/day-07-template-dom.md) bagian 11.

Jawab 5 pertanyaan ini tanpa buka catatan:

1. Apa beda `childNodes` dan `children`? Kenapa template literal multi-baris di Tugas 1 bisa
   membuat tes Tugas 2 gagal?
2. Kenapa `daftar.map(buatKartuProduk).join("")` perlu `map` dan `join` sebelum masuk
   `innerHTML`? Kenapa `buatKartuProduk` dipanggil tanpa `()`?
3. Di `tandaiStokHabis`, kenapa `d.classList.add("habis")` tidak bisa dipakai, dan kenapa
   `querySelector(".kartu")` menghasilkan kartu yang salah?
4. Kenapa `renderRingkasan` memakai `filter` untuk stok habis, bukan `map`?
5. Kenapa `renderPencarian` memakai `.includes()` dan `toLowerCase()` di kedua sisi?

Status Day 7: latihan wajib 12/12 dan bonus 5/5 lulus. Checklist `review.md` bagian 1 dan
`README.md` belum dicentang sampai 5 pertanyaan di atas dijawab dengan benar.
