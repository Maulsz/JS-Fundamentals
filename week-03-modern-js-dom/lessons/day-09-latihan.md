# Day 09 — Latihan Gabungan: Daftar Belanja Interaktif

> Materi utama: **menggabungkan semuanya** — template literal, render data, form, event delegation,
> filter, ringkasan.
> Latihan: [../practices/day-09-daftar-belanja/index.html](../practices/day-09-daftar-belanja/index.html)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Menyimpan **state** (data + filter aktif) dan merender tampilan dari state itu.
- Menangani beberapa jenis interaksi dalam satu halaman: submit form, checkbox, tombol hapus, tombol filter.
- Memakai satu listener delegasi untuk banyak elemen yang dibuat lewat render.
- Menguji halaman secara manual dan membaca hasil tes otomatis.

Sesi ini adalah jembatan menuju Mini Project **Inventory Manager** (Week 04). Kalau pola di sini
sudah paham, Week 04 tinggal menambah fitur edit dan kelola stok.

---

## 1. Ide Besar: Data Dulu, Baru Render

Halaman "Daftar Belanja" punya dua state:

```js
let daftarBelanja = [
  { id: 1, nama: 'Beras 5kg', jumlah: 1, sudahDibeli: false },
  { id: 2, nama: 'Telur 1kg', jumlah: 2, sudahDibeli: true },
  { id: 3, nama: 'Minyak Goreng', jumlah: 1, sudahDibeli: false },
];
let filterAktif = 'semua'; // 'semua' | 'belum' | 'sudah'
```

Semua yang terlihat di halaman adalah **hasil render dari dua variabel itu**. Jadi alurnya selalu:

```text
event terjadi  ->  ubah data / filterAktif  ->  renderDaftar()  ->  tampilan ikut berubah
```

Tidak ada `li.remove()` manual, tidak ada `innerHTML +=`. Semua digambar ulang dari data.

Contoh kecil pola filter + render (kasus berbeda, hanya ilustrasi):

```js
function renderCatatan(filter) {
  const tampil = catatan.filter((c) => {
    if (filter === 'selesai') return c.selesai;
    if (filter === 'belum') return !c.selesai;
    return true;
  });

  daftarEl.innerHTML = tampil
    .map((c) => `<li>${c.teks}</li>`)
    .join('');
}
```

---

## 2. Bentuk Item yang Dirender

Setiap item daftar belanja dirender sebagai:

```html
<li class="item selesai" data-id="2">
  <label>
    <input type="checkbox" class="cek-item" data-id="2" checked />
    <span class="nama-item">Telur 1kg</span>
    <span class="jumlah-item">x2</span>
  </label>
  <button type="button" class="tombol-hapus" data-id="2">Hapus</button>
</li>
```

- `class "selesai"` hanya ada kalau `sudahDibeli === true`.
- Checkbox `checked` hanya kalau `sudahDibeli === true`.
- Tombol hapus wajib `type="button"` (kalau tidak, dia jadi tombol submit).
- `data-id` dipakai untuk tahu item mana yang diubah/dihapus.

Di dalam template literal, class dan atribut `checked` bersifat kondisional:

```js
const kelas = item.sudahDibeli ? 'item selesai' : 'item';
const centang = item.sudahDibeli ? 'checked' : '';
// lalu di HTML: <li class="${kelas}" ...> dan <input ... ${centang}>
```

---

## 3. Tiga Jenis Event di Halaman Ini

| Event | Elemen | Yang dilakukan |
|---|---|---|
| `submit` | `#form-item` | validasi, tambah item baru, render, reset |
| `change` | checkbox `.cek-item` (delegasi di `#daftar-belanja`) | ubah `sudahDibeli`, render |
| `click` | `.tombol-hapus` (delegasi di `#daftar-belanja`) dan tombol filter (delegasi di `#filter`) | hapus item / ganti filter, render |

Semua listener didaftarkan **sekali** di bagian bawah file, di luar function render.

Informasi item yang diklik dibaca dari `event.target.dataset.id` / `event.target.dataset.filter`.
Untuk checkbox, status barunya ada di `event.target.checked`.

---

## 4. Langkah Pengerjaan (kerjakan berurutan, jangan loncat)

Buka [../practices/day-09-daftar-belanja/index.html](../practices/day-09-daftar-belanja/index.html) di browser.
Kode ditulis di `practice.js`. Kerjakan satu tahap, refresh browser, pastikan tes tahap itu `LULUS`,
baru lanjut tahap berikutnya.

**Tahap 1 — `renderDaftar()` + `renderRingkasan()`**
Render item sesuai `filterAktif` ke `#daftar-belanja`. Di akhir `renderDaftar()`, panggil
`renderRingkasan()`.

**Tahap 2 — `tanganiSubmit(event)`**
Validasi + tambah item + render + reset form + bersihkan pesan. Daftarkan listener `submit`.

**Tahap 3 — `tanganiKlikDaftar(event)` & `tanganiChangeDaftar(event)`**
Hapus item dan toggle `sudahDibeli` lewat event delegation. Daftarkan listener `click` dan `change`
di `#daftar-belanja`.

**Tahap 4 — `tanganiKlikFilter(event)`**
Ganti `filterAktif`, pindahkan class `aktif` ke tombol yang dipilih, render. Daftarkan listener
`click` di `#filter`.

**Tahap 5 — Bonus `bersihkanSelesai()`**
Hapus semua item yang `sudahDibeli === true`, kembalikan jumlah item yang dihapus.

---

## 5. Ketentuan Detail

### `renderRingkasan()`
Isi `#ringkasan` dengan `textContent` berformat:

```text
Total item: 3 | Sudah dibeli: 1 | Belum dibeli: 2
```

"Total item" = jumlah data di `daftarBelanja` (bukan jumlah semua `jumlah` barang).

### `tanganiSubmit(event)`
1. `event.preventDefault()`.
2. `nama = inputNama.value.trim()`, `jumlah = Number(inputJumlah.value)`.
3. Validasi berurutan (tampilkan pesan pertama yang gagal di `#pesan`, jangan tambah data, `return`):
   - `nama` kosong → `Nama barang wajib diisi`
   - `jumlah` bukan bilangan bulat ≥ 1 → `Jumlah harus bilangan bulat minimal 1`
4. Valid → push `{ id: idBerikutnya, nama, jumlah, sudahDibeli: false }`, `idBerikutnya++`,
   `renderDaftar()`, `formItem.reset()`, `#pesan` dikosongkan.

### `tanganiKlikDaftar(event)`
Kalau `event.target` punya class `tombol-hapus`: ambil `id` dari `dataset.id` (ubah ke `Number`),
buang item dengan id itu dari `daftarBelanja` (mis. `filter`), lalu `renderDaftar()`.

### `tanganiChangeDaftar(event)`
Kalau `event.target` punya class `cek-item`: cari item di `daftarBelanja` dengan id yang sama
(`find`), set `item.sudahDibeli = event.target.checked`, lalu `renderDaftar()`.

### `tanganiKlikFilter(event)`
Kalau `event.target` adalah tombol dengan `data-filter`: set `filterAktif = event.target.dataset.filter`,
lalu untuk semua tombol filter (`querySelectorAll('#filter button')`) atur class `aktif`:
`classList.toggle('aktif', tombol.dataset.filter === filterAktif)`. Terakhir `renderDaftar()`.

### `bersihkanSelesai()` (bonus)
Buang semua item dengan `sudahDibeli === true` dari `daftarBelanja`, panggil `renderDaftar()`,
kembalikan jumlah item yang dihapus.

---

## 6. Hasil yang Diharapkan

Data awal: `Beras 5kg` (x1, belum), `Telur 1kg` (x2, sudah), `Minyak Goreng` (x1, belum).

- Render awal: 3 item; checkbox Telur tercentang; hanya item Telur punya class `selesai`;
  ringkasan `Total item: 3 | Sudah dibeli: 1 | Belum dibeli: 2`.
- Submit nama kosong → pesan `Nama barang wajib diisi`, data tetap 3.
- Submit jumlah `0`, `1.5`, atau kosong → pesan `Jumlah harus bilangan bulat minimal 1`, data tetap 3.
- Submit `nama: '  Gula 1kg  '`, `jumlah: '2'` → data jadi 4 (Gula tersimpan dengan nama
  `Gula 1kg`, jumlah `2` number, `sudahDibeli: false`), halaman menampilkan 4 item, form reset
  (nama kosong, jumlah kembali `1`), pesan kosong.
- Centang checkbox `Beras 5kg` → `sudahDibeli` jadi `true`, item dapat class `selesai`,
  ringkasan jadi `Total item: 4 | Sudah dibeli: 2 | Belum dibeli: 2`.
- Hilangkan centang `Telur 1kg` → ringkasan jadi `Total item: 4 | Sudah dibeli: 1 | Belum dibeli: 3`.
- Klik Hapus `Minyak Goreng` → data jadi 3 dan halaman menampilkan 3 item.
- Klik filter "Belum Dibeli" → hanya item yang belum dibeli yang tampil (2 item), tombol itu
  dapat class `aktif`.
- Klik filter "Sudah Dibeli" → hanya item yang sudah dibeli yang tampil (1 item).
- Klik filter "Semua" → 3 item tampil, tombol "Semua" dapat class `aktif`.
- Bonus: `bersihkanSelesai()` → mengembalikan `1`, tersisa 2 item (`Telur 1kg`, `Gula 1kg`),
  ringkasan `Total item: 2 | Sudah dibeli: 0 | Belum dibeli: 2`; dipanggil lagi → `0`.

## 7. Kalau Stuck

1. Baca lagi pesan tes: bagian `hasil:` vs `harapan:` menunjukkan bedanya.
2. Cek Console browser (F12) untuk error seperti `Cannot read properties of null` (biasanya id salah).
3. Pastikan urutan: apakah listener sudah didaftarkan? apakah `renderDaftar()` dipanggil setelah data berubah?
4. Baca ulang [day-07-template-dom.md](day-07-template-dom.md) dan [day-08-event-form.md](day-08-event-form.md).
5. Baru tanya mentor: "Stuck di tahap X, pesan tesnya begini ...".

## 8. Tantangan Tambahan

Setelah semua tes lulus, coba tambahkan sendiri (tanpa mengubah tes):

- Tombol "Hapus Semua" di HTML + listener untuk mengosongkan daftar.
- Menampilkan pesan "Belum ada barang" di `<ul>` ketika hasil filter kosong.

## 9. Sebelum Lanjut ke Mini Project, Cek Diri Sendiri

- Kenapa listener cukup dipasang sekali di `#daftar-belanja`, bukan di setiap tombol?
- Apa yang terjadi kalau `renderDaftar()` lupa dipanggil setelah data diubah?
- Kenapa `id` dari `dataset.id` harus diubah dengan `Number(...)`?
- Kenapa tombol hapus harus `type="button"`?
- Kalau kamu mau menambah fitur "edit nama barang", bagian mana saja yang perlu diubah?
