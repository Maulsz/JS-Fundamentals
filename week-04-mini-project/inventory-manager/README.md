# Inventory Manager — Mini Project (Week 04)

Periode: **28–30 Desember** (Hari 10–12) · Estimasi 3 sesi × 30–45 menit
Stack: **HTML + CSS + Vanilla JavaScript** (tanpa framework, tanpa library)

## Tujuan Project

Menerapkan semua materi Week 01–03 dalam satu aplikasi kecil: function & validasi, array of
objects, array methods, template literal, DOM, form, dan event delegation.

Kamu mengerjakan **sendiri, bertahap**. Scaffold (HTML, CSS, data awal) sudah disiapkan; logika
JavaScript kamu yang tulis. Mentor hanya memberi review dan petunjuk (lihat `agents.md`).

## Fitur Wajib

1. Menampilkan daftar barang.
2. Menambahkan barang.
3. Mengedit barang.
4. Menghapus barang.
5. Mencari barang.
6. Mengelola stok (tambah / kurang).

## File yang Sudah Disiapkan

| File | Isi |
|---|---|
| `index.html` | Struktur halaman + id elemen (kontrak di bawah) |
| `style.css` | Tampilan; sudah ada style untuk `.barang`, `.habis`, `.menipis`, `.tombol-stok`, dll. |
| `script.js` | Data awal, referensi elemen, dan daftar TODO per milestone |

**Jangan ubah id elemen di HTML** (boleh menambah elemen/class baru kalau perlu).
Jangan mengubah `style.css` jadi hal yang tidak berhubungan; boleh menambah style kecil.

### Kontrak ID Elemen

| Elemen | ID | Keterangan |
|---|---|---|
| Form barang | `#form-barang` | Dipakai untuk tambah **dan** edit |
| Judul form | `#judul-form` | Awal: `Tambah Barang`; saat edit: `Edit Barang` |
| Input nama | `#input-nama` | `type="text"` |
| Input harga | `#input-harga` | `type="number"` |
| Input stok | `#input-stok` | `type="number"` |
| Tombol submit | `#tombol-submit` | Awal: `Tambah Barang`; saat edit: `Simpan Perubahan` |
| Tombol batal edit | `#tombol-batal` | `type="button"`, awal `hidden` |
| Pesan validasi | `#pesan` | Tempat pesan error form |
| Input cari | `#input-cari` | `type="search"` |
| Daftar barang | `#daftar-barang` | `<ul>` tempat semua kartu barang |
| Pesan kosong | `#pesan-kosong` | Awal `hidden`; tampil kalau daftar kosong / pencarian tidak ketemu |
| Ringkasan | `#ringkasan` | Ringkasan stok di header |

### Data & Bentuk Kartu Barang

```js
let daftarBarang = [
  { id: 1, nama: 'Mouse Wireless', harga: 85000, stok: 12 },
  { id: 2, nama: 'Keyboard Mekanik', harga: 450000, stok: 3 },
  { id: 3, nama: 'Monitor 24 Inch', harga: 1750000, stok: 0 },
  { id: 4, nama: 'Laptop Stand', harga: 120000, stok: 8 },
];
let idBerikutnya = 5;
```

Kartu barang yang dirender (struktur ini yang dipakai style.css; boleh ditambah, jangan dikurangi):

```html
<li class="barang" data-id="1">
  <div class="info-barang">
    <strong class="nama-barang">Mouse Wireless</strong>
    <span class="harga-barang">Rp85.000</span>
    <span class="stok-barang">Stok: 12</span>
  </div>
  <div class="aksi-barang">
    <button type="button" class="tombol-stok" data-aksi="kurang" data-id="1">−</button>
    <button type="button" class="tombol-stok" data-aksi="tambah" data-id="1">+</button>
    <button type="button" class="tombol-edit" data-id="1">Edit</button>
    <button type="button" class="tombol-hapus" data-id="1">Hapus</button>
  </div>
</li>
```

Class tambahan pada `<li>`:

- `habis` → kalau `stok === 0`
- `menipis` → kalau `1 <= stok <= 5`

Format harga: `'Rp' + harga.toLocaleString('id-ID')` (contoh `Rp85.000`) atau `'Rp' + harga`
(contoh `Rp85000`) — pilih salah satu dan konsisten.

## Aturan Main

1. Kerjakan **per milestone**. Jangan loncat ke fitur berikutnya sebelum milestone sekarang beres.
2. Setiap milestone: tulis rencana 2–3 langkah → coding → uji manual → centang checklist →
   minta review mentor.
3. Semua perubahan data lewat pola: **ubah data → panggil render → tampilan ikut berubah**.
4. Data disimpan di array (cukup di memori; refresh = data kembali awal). `localStorage` hanya bonus.
5. Kalau stuck > 10 menit: baca pesan error di Console (F12), cek id/selector, baru tanya mentor
   dengan menyebut langkah yang sudah dicoba.
6. Dilarang memakai framework/library atau menyalin solusi.

## Cara Menjalankan

Buka `index.html` di browser (klik dua kali, atau Live Server kalau ada). Setelah mengubah
`script.js`, refresh browser (F5). Lihat error di Console: F12 → Console.

---

## Milestone 1 (Hari 10 — 28 Des): Tampilkan Daftar + Tambah Barang

**Target:** daftar barang tampil dari data, ringkasan benar, dan form bisa menambah barang dengan
validasi.

### Langkah

1. **`renderDaftar()`**
   - Render semua `daftarBarang` ke `#daftar-barang` memakai `map()` + template literal + `join('')`.
   - Tiap barang jadi `<li class="barang" ...>` sesuai bentuk di atas, dengan `data-id` yang benar.
   - Untuk milestone ini, tombol Edit/Hapus/+/− belum perlu berfungsi; tetap dirender.
   - Tampilkan `#pesan-kosong` (hapus atribut `hidden`) kalau `daftarBarang` kosong; sembunyikan
     lagi kalau ada isinya. Teks default: `Belum ada barang. Tambahkan barang pertama lewat form.`
   - Panggil `renderRingkasan()` di akhir.
2. **`renderRingkasan()`**
   - Isi `#ringkasan` dengan `textContent`:
     `Total barang: <jumlah data> | Total stok: <jumlah semua stok> | Total nilai stok: Rp<total harga × stok>`
   - Data awal menghasilkan: `Total barang: 4 | Total stok: 23 | Total nilai stok: Rp3.330.000`
     (kalau pakai `toLocaleString('id-ID')`; kalau tidak, `Rp3330000` juga benar).
3. **`tanganiSubmit(event)`**
   - Panggil `event.preventDefault()`.
   - Ambil `nama` (trim), `harga` (`Number`), `stok` (`Number`).
   - Validasi berurutan, tampilkan pesan pertama yang gagal di `#pesan`, data tidak berubah, `return`:
     - nama kosong → `Nama barang wajib diisi`
     - harga bukan angka atau `<= 0` → `Harga harus angka lebih dari 0`
     - stok bukan bilangan bulat atau `< 0` → `Stok harus bilangan bulat minimal 0`
   - Valid → `daftarBarang.push({ id: idBerikutnya, nama, harga, stok })`, `idBerikutnya++`,
     `renderDaftar()`, `formBarang.reset()` (atau kosongkan input), `#pesan` dikosongkan.
4. Daftarkan listener `submit` pada `#form-barang`. Panggil `renderDaftar()` saat halaman pertama
   dimuat supaya daftar langsung tampil.

### Checklist Milestone 1

- [ ] Saat halaman dibuka, 4 barang awal tampil dengan nama, harga, dan stok yang benar
- [ ] Ringkasan awal: 4 barang, 23 stok, nilai stok Rp3.330.000
- [ ] Tambah `Webcam HD`, harga `275000`, stok `3` → muncul di urutan terakhir, ringkasan jadi 5 barang / 26 stok
- [ ] Tambah barang dengan nama kosong / spasi → pesan `Nama barang wajib diisi`, data tetap
- [ ] Tambah dengan harga `0`, negatif, atau kosong → pesan `Harga harus angka lebih dari 0`
- [ ] Tambah dengan stok `-1` atau `1.5` → pesan `Stok harus bilangan bulat minimal 0`
- [ ] Setelah tambah berhasil, input form kosong dan pesan error hilang
- [ ] Stok `0` boleh ditambahkan (contoh: barang habis)
- [ ] Hapus semua isi `daftarBarang` sementara (uji coba) → `#pesan-kosong` muncul

---

## Milestone 2 (Hari 11 — 29 Des): Edit, Hapus, Cari

**Target:** barang bisa diedit lewat form yang sama, dihapus, dan dicari berdasarkan nama.

### Langkah

1. **State tambahan:** `let editId = null;` (`null` = mode tambah, angka = id barang yang sedang diedit).
2. **Masuk mode edit** (klik `.tombol-edit` lewat event delegation di `#daftar-barang`):
   - Cari barang ber-id tersebut (`find`).
   - Isi `#input-nama`, `#input-harga`, `#input-stok` dengan data barang.
   - Set `editId = id`, `#judul-form` → `Edit Barang`, `#tombol-submit` → `Simpan Perubahan`,
     `#tombol-batal` → tampil (hapus `hidden`), `#pesan` dikosongkan.
   - Fokus ke input nama (opsional: `inputNama.focus()`).
3. **`tanganiSubmit` jadi dua mode:**
   - Kalau `editId === null` → perilaku Milestone 1 (tambah).
   - Kalau `editId !== null` → validasi tetap sama; kalau valid, perbarui barang dengan id `editId`
     (`find` lalu ubah `nama`, `harga`, `stok`), lalu keluar dari mode edit.
   - Keluar mode edit (`keluarModeEdit()`): `editId = null`, reset form, judul & tombol kembali,
     `#tombol-batal` disembunyikan, `#pesan` dikosongkan.
4. **Batal edit:** klik `#tombol-batal` → keluar mode edit (data tidak berubah).
5. **Hapus:** klik `.tombol-hapus` (delegation yang sama) → buang barang dari `daftarBarang`
   (mis. `filter`), render ulang. Kalau barang yang dihapus sedang diedit → keluar mode edit juga.
   (Opsional: `confirm('Hapus barang ini?')`.)
6. **Cari:**
   - State `let kataCari = '';` dan listener `input` pada `#input-cari` yang mengisi `kataCari`
     lalu memanggil `renderDaftar()`.
   - Di `renderDaftar()`, tampilkan hanya barang yang `nama`-nya mengandung `kataCari`
     (case-insensitive) — pakai `filter`. Data asli tidak berubah.
   - Kalau hasil yang tampil kosong:
     - `daftarBarang` kosong → `#pesan-kosong`: `Belum ada barang. Tambahkan barang pertama lewat form.`
     - ada data tapi pencarian tidak ketemu → `#pesan-kosong`: `Barang tidak ditemukan`
   - Ringkasan tetap menghitung **semua** data, bukan hanya hasil pencarian.

### Checklist Milestone 2

- [ ] Klik Edit pada `Keyboard Mekanik` → form terisi `Keyboard Mekanik`, `450000`, `3`; judul jadi `Edit Barang`; tombol jadi `Simpan Perubahan`; tombol Batal muncul
- [ ] Ubah nama jadi `Keyboard Mekanik Pro`, harga `475000`, stok `4` → Simpan → kartu berubah, tidak ada barang baru yang bertambah, form kembali mode tambah
- [ ] Mode edit + submit dengan harga kosong → pesan error, data lama tidak berubah, masih di mode edit
- [ ] Klik Batal saat edit → form kembali kosong, mode tambah lagi, data tidak berubah
- [ ] Klik Hapus pada satu barang → barang hilang dari daftar, ringkasan menyesuaikan
- [ ] Hapus barang yang sedang diedit → kembali ke mode tambah, tidak error
- [ ] Hapus semua barang satu per satu → muncul pesan `Belum ada barang...`
- [ ] Ketik `key` di pencarian → hanya barang yang namanya mengandung `key` yang tampil
- [ ] Ketik `KEY` (huruf besar) → hasil sama
- [ ] Ketik `zzz` → tidak ada kartu, muncul `Barang tidak ditemukan`, ringkasan tetap total semua data
- [ ] Kosongkan pencarian → semua barang tampil lagi
- [ ] Cari lalu tambah barang baru → data tetap lengkap (pencarian tidak menghapus data)

---

## Milestone 3 (Hari 12 — 30 Des): Kelola Stok, Indikator, Rapikan

**Target:** stok bisa ditambah/dikurangi dari kartu, stok menipis/habis terlihat jelas, kode rapi
dan semua fitur lolos uji.

### Langkah

1. **Tombol stok `+` / `−`** (delegation di `#daftar-barang`):
   - Tombol `.tombol-stok` punya `data-aksi="tambah"` atau `"kurang"` dan `data-id`.
   - `tambah` → stok barang +1. `kurang` → stok −1, tapi **tidak boleh kurang dari 0**.
   - Setelah data berubah → `renderDaftar()`.
2. **Indikator stok di `renderDaftar()`:**
   - `stok === 0` → tambahkan class `habis` pada `<li class="barang ...">`.
   - `1 <= stok <= 5` → tambahkan class `menipis`.
   - Stok lebih dari 5 → class `barang` saja.
   - Style untuk `.habis` dan `.menipis` sudah ada di `style.css` — cek tampilannya berubah.
3. **Rapikan kode:**
   - Pastikan tiap function punya satu tugas yang jelas (`renderDaftar`, `renderRingkasan`,
     `tanganiSubmit`, `keluarModeEdit`, `tanganiKlikDaftar`, `tanganiCari`, dll).
   - Hapus `console.log` debug yang tidak perlu.
   - Cek konsistensi nama (camelCase, bahasa konsisten).
   - Cek ulang semua checklist Milestone 1–3 dari awal (refresh halaman, uji ulang).
4. Minta mentor melakukan **code review akhir** dan **tes pemahaman** sebelum mencentang Week 04.

### Checklist Milestone 3

- [ ] Klik `+` pada suatu barang → stok bertambah 1, tampilan & ringkasan ikut berubah
- [ ] Klik `−` pada barang berstok 8 → jadi 7
- [ ] Klik `−` pada barang berstok 0 (Monitor) → stok tetap 0, tidak minus
- [ ] Barang berstok 0 punya tampilan khusus (class `habis`)
- [ ] Barang berstok 1–5 punya tampilan khusus (class `menipis`); stok 6+ tampilan normal
- [ ] Setelah edit nama/harga, mode edit tidak "nyangkut" (submit berikutnya menambah barang baru)
- [ ] `+`/`−` tetap berfungsi setelah daftar di-render ulang berkali-kali (tidak dobel aksi)
- [ ] Semua checklist Milestone 1 & 2 masih lolos setelah semua fitur selesai

---

## Kriteria Selesai (Definition of Done)

- [ ] Semua fitur wajib berjalan dan lolos checklist Milestone 1–3
- [ ] Tidak ada error di Console browser saat halaman dipakai
- [ ] Kode memakai pola data → render → event; listener delegasi dipasang sekali
- [ ] Bisa menjelaskan alur setiap fitur tanpa membuka catatan
- [ ] Lolos pertanyaan refleksi di bawah dan tes pemahaman dari mentor

## Pertanyaan Refleksi

1. Di mana "sumber kebenaran" data aplikasi ini? Kenapa tidak disimpan di DOM?
2. Apa keuntungan merender ulang seluruh daftar dibanding mengubah satu kartu manual?
3. Bagaimana cara membedakan mode tambah dan mode edit? Variabel apa yang menyimpannya?
4. Kenapa semua tombol di kartu barang harus `type="button"`?
5. Bagaimana event delegation menangani tombol yang dibuat ulang setiap render?
6. Saat pencarian aktif lalu stok diubah lewat `+`, kenapa daftar harus tetap terfilter dengan benar?
7. Di mana tempat paling tepat menaruh `renderRingkasan()` supaya tidak ada bagian yang lupa update?

## Tips Debugging

- Sebelum curiga DOM, `console.log(daftarBarang)` dulu: apakah datanya sudah benar?
- Error `Cannot read properties of null` → cek id/selector di HTML vs JS.
- Fitur tidak bereaksi → cek apakah listener sudah didaftarkan dan apakah `renderDaftar()` dipanggil.
- Aksi jalan dua kali → listener terpasang ganda (mungkin didaftarkan di dalam render).
- Ubah satu hal kecil, refresh, uji. Jangan menulis 3 fitur sekaligus.

## Bonus (Opsional, setelah semua wajib selesai)

- Simpan data ke `localStorage` supaya tidak hilang saat refresh.
- Konfirmasi sebelum menghapus (`confirm`).
- Urutkan daftar berdasarkan nama atau stok.
- Tambah field kategori dan filter per kategori.

## Catatan Bantuan AI

Mulai percakapan dengan: "Baca agents.md dan README.md. Sekarang aku di Inventory Manager
Milestone X." Kirim kode kamu untuk review. Minta petunjuk, bukan jawaban.
