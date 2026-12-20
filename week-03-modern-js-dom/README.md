# Week 03 — Modern JavaScript & DOM (25–27 Desember)

Fokus minggu ini: **menghubungkan data JavaScript dengan tampilan HTML** — template literal,
seleksi DOM, event listener, form handling, render data, dan manipulasi elemen.

## File di Folder Ini

| Hari | Materi (baca dulu) | Latihan (buka `index.html` di browser) |
|---|---|---|
| Day 7 — 25 Des | [lessons/day-07-template-dom.md](lessons/day-07-template-dom.md) | [practices/day-07-render-produk/index.html](practices/day-07-render-produk/index.html) |
| Day 8 — 26 Des | [lessons/day-08-event-form.md](lessons/day-08-event-form.md) | [practices/day-08-form-produk/index.html](practices/day-08-form-produk/index.html) |
| Day 9 — 27 Des | [lessons/day-09-latihan.md](lessons/day-09-latihan.md) | [practices/day-09-daftar-belanja/index.html](practices/day-09-daftar-belanja/index.html) |
| Review | [review.md](review.md) | Tantangan tanpa panduan di file review |

## Cara Menjalankan Latihan DOM

1. Buka folder latihan di VS Code.
2. Klik dua kali `index.html` (atau klik kanan → Open with Live Server kalau ada).
3. Halaman akan menampilkan kotak **Hasil Tes** di bagian bawah. Semua tes wajib harus `LULUS`.
4. Buka Console browser (F12 → tab Console) kalau ingin melihat detail error.
5. Edit `practice.js`, **refresh browser** (F5) untuk melihat hasil terbaru.

Setiap latihan DOM terdiri dari dua file:

- `index.html` — struktur halaman + kotak hasil tes. **Jangan ubah bagian tes.**
- `practice.js` — tempat kamu menulis kode (function bertanda `TODO`).

## Selesai Jika

- [ ] Bisa membuat template literal dan memakainya untuk menyusun HTML
- [ ] Bisa menyeleksi elemen, mengubah `textContent` / `innerHTML`, menambah class
- [ ] Bisa membaca input form, mencegah reload, memvalidasi, dan mereset form
- [ ] Bisa menangani klik/change memakai event delegation
- [ ] Bisa menjelaskan alur: data berubah → render ulang → tampilan berubah
- [ ] Semua tes wajib Day 7–9 lulus dan pertanyaan di [review.md](review.md) terjawab
