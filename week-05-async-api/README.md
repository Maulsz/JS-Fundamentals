# Week 05 — Async JavaScript & API (31 Des–2 Jan)

Fokus minggu ini: **bagaimana JavaScript menangani proses yang butuh waktu** — callback, Promise,
async/await, try/catch, JSON, HTTP, dan Fetch API. Semua latihan dijalankan dengan Node.js.

## File di Folder Ini

| Hari | Materi (baca dulu) | Latihan (kerjakan) |
|---|---|---|
| Day 13 — 31 Des | [lessons/day-13-async-dasar.md](lessons/day-13-async-dasar.md) | [practices/day-13-practice.js](practices/day-13-practice.js) |
| Day 14 — 1 Jan | [lessons/day-14-async-await.md](lessons/day-14-async-await.md) | [practices/day-14-practice.js](practices/day-14-practice.js) |
| Day 15 — 2 Jan | [lessons/day-15-fetch-api.md](lessons/day-15-fetch-api.md) | [practices/day-15-practice.js](practices/day-15-practice.js) |
| Review | [review.md](review.md) | Tantangan tanpa panduan di file review |

## Cara Menjalankan

Dari root workspace:

```bash
node week-05-async-api/practices/day-13-practice.js
node week-05-async-api/practices/day-14-practice.js
node week-05-async-api/practices/day-15-practice.js
```

- Day 13 & 14 memakai simulasi `setTimeout` (tanpa internet), selesai dalam beberapa detik.
- Day 15 memakai `fetch` ke `https://dummyjson.com` — **butuh koneksi internet** dan Node 18+.
- Tes async memakai batas waktu. Kalau muncul `ERROR: timeout`, biasanya Promise/callback kamu
  tidak pernah selesai (mis. lupa memanggil `resolve` atau `callback`).

## Aturan Latihan

- Jangan mengubah data/konstanta dan bagian "TES OTOMATIS".
- Perhatikan tanda `async`, `await`, `return` di dalam `.then()` — banyak bug kecil di situ.
- Fokus `WAJIB` dulu, `BONUS` belakangan.
- Setelah lulus, minta code review + tes pemahaman ke mentor.

## Selesai Jika

- [ ] Bisa menjelaskan beda kode sinkron dan asinkron serta urutan output-nya
- [ ] Bisa membuat Promise dan memakai `.then()` / `.catch()`
- [ ] Bisa menulis `async/await` dengan `try/catch`
- [ ] Bisa `JSON.stringify` / `JSON.parse` dengan aman
- [ ] Bisa `fetch` data, mengecek `response.ok`, dan mengolah hasilnya
- [ ] Semua tes wajib Day 13–15 lulus dan pertanyaan di [review.md](review.md) terjawab
