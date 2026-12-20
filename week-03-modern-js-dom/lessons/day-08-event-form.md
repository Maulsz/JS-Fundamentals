# Day 08 — Event Listener, Form Handling & Manipulasi Elemen

> Materi utama: **event, form, manipulasi elemen**
> Latihan: [../practices/day-08-form-produk/index.html](../practices/day-08-form-produk/index.html)

## Tujuan Pembelajaran

Setelah sesi ini kamu bisa:

- Memasang event listener (`click`, `submit`, `change`) dengan `addEventListener`.
- Membaca nilai input form dan mengubahnya menjadi angka.
- Mencegah halaman reload saat form dikirim (`event.preventDefault()`).
- Memvalidasi input form dan menampilkan pesan error.
- Menambah, menghapus, dan mengubah class elemen DOM.
- Memakai **event delegation**: satu listener di parent untuk banyak tombol.

---

## 1. Event & `addEventListener`

Event = kejadian di halaman: tombol diklik, form dikirim, input berubah, halaman selesai dimuat.

```html
<button id="tombol-halo">Klik saya</button>
<p id="output">Belum diklik</p>
```

```js
const tombol = document.querySelector('#tombol-halo');
const output = document.querySelector('#output');

tombol.addEventListener('click', function () {
  output.textContent = 'Tombol diklik!';
});
```

`addEventListener('namaEvent', functionYangDijalankan)`:

- `'click'` → saat elemen diklik.
- `'submit'` → saat form dikirim (tombol submit ditekan / Enter di input).
- `'change'` → saat nilai input selesai diubah (mis. checkbox dicentang).
- `'input'` → setiap kali mengetik (lebih reaktif, dipakai kalau perlu live search).

Callback listener menerima **event object**. Properti yang sering dipakai:
`event.target` (elemen yang memicu event) dan `event.preventDefault()`.

---

## 2. Form Handling

```html
<form id="form-catatan">
  <input id="input-catatan" type="text" placeholder="Tulis catatan..." />
  <button type="submit">Tambah</button>
</form>
<p id="pesan-error"></p>
<ul id="daftar-catatan"></ul>
```

```js
const formCatatan = document.querySelector('#form-catatan');
const inputCatatan = document.querySelector('#input-catatan');
const daftarCatatan = document.querySelector('#daftar-catatan');
const pesanError = document.querySelector('#pesan-error');

formCatatan.addEventListener('submit', function (event) {
  event.preventDefault(); // tahan perilaku bawaan form (reload halaman)

  const teks = inputCatatan.value.trim();
  if (teks === '') {
    pesanError.textContent = 'Catatan tidak boleh kosong';
    return;
  }

  pesanError.textContent = '';

  const item = document.createElement('li');
  item.textContent = teks;
  daftarCatatan.append(item);

  inputCatatan.value = '';
  inputCatatan.focus();
});
```

Alur yang terjadi saat user menekan **Tambah**:

1. Browser mengirim event `submit` ke form.
2. Listener jalan → `event.preventDefault()` mencegah halaman reload.
3. Ambil nilai input: `inputCatatan.value` (selalu string), `.trim()` buang spasi.
4. Validasi: kalau kosong → tulis pesan, `return` (berhenti).
5. Kalau valid → buat `<li>` baru, isi teks, `append` ke `<ul>`, kosongkan input.

**Input angka:** `.value` selalu string, jadi ubah dulu:

```js
const harga = Number(inputHarga.value); // '' -> 0, 'abc' -> NaN, '12000' -> 12000
console.log(Number.isNaN(harga));       // true kalau bukan angka
```

**Reset form:** `form.reset()` mengembalikan semua input ke nilai awal di HTML
(atau kosong kalau tidak ada `value`).

---

## 3. Manipulasi Elemen

```js
// membuat elemen baru
const item = document.createElement('li');
item.textContent = 'Catatan baru';
item.classList.add('catatan');
item.dataset.id = '3'; // -> atribut data-id="3" di HTML

// memasukkan ke halaman
const daftar = document.querySelector('#daftar-catatan');
daftar.append(item);      // tambah di akhir
// daftar.prepend(item);  // tambah di awal

// menghapus elemen dari halaman
item.remove();
```

Class: `classList.add('x')`, `classList.remove('x')`, `classList.toggle('x')`,
`classList.contains('x')`.
Atribut data: `el.dataset.id` ↔ `<li data-id="...">`.

---

## 4. Event Delegation — Satu Listener untuk Banyak Tombol

Kalau tiap item punya tombol Hapus, jangan pasang listener satu per satu (dan jangan pasang ulang
setiap render). Pasang **satu listener di parent**, lalu cek elemen mana yang diklik:

```html
<ul id="daftar-catatan"></ul>
```

```js
function buatItemCatatan(teks, id) {
  const item = document.createElement('li');
  item.textContent = teks + ' ';

  const tombolHapus = document.createElement('button');
  tombolHapus.type = 'button';
  tombolHapus.className = 'tombol-hapus';
  tombolHapus.dataset.id = id;
  tombolHapus.textContent = 'Hapus';

  item.append(tombolHapus);
  return item;
}

const daftarCatatan = document.querySelector('#daftar-catatan');

daftarCatatan.addEventListener('click', function (event) {
  if (event.target.classList.contains('tombol-hapus')) {
    const id = event.target.dataset.id;
    // ... hapus data dengan id tersebut, lalu render ulang ...
    event.target.closest('li').remove(); // contoh cepat: hapus elemen li-nya
  }
});
```

Kenapa penting? Karena item baru yang ditambahkan belakangan **otomatis ikut bisa dihapus**
tanpa perlu memasang listener baru.

---

## 5. Pola "Data Dulu, Baru Render"

Mulai sekarang biasakan pola ini (akan dipakai di Inventory Manager):

1. **Data** disimpan di array of objects (sumber kebenaran).
2. **Function render** menggambar ulang seluruh tampilan dari data.
3. **Event** hanya mengubah data, lalu memanggil render ulang.

```js
// 1. data
let catatan = [{ id: 1, teks: 'Belajar DOM' }];

// 2. render
function renderCatatan() {
  const daftar = document.querySelector('#daftar-catatan');
  daftar.innerHTML = catatan
    .map((c) => `<li data-id="${c.id}">${c.teks} <button type="button" class="tombol-hapus">Hapus</button></li>`)
    .join('');
}

// 3. event -> ubah data -> render
// catatan = catatan.filter((c) => c.id !== id);
// renderCatatan();
```

Keuntungan: tampilan selalu sesuai data, tidak perlu menghapus/menambah DOM manual satu per satu.

---

## 6. Kesalahan Umum

1. **Lupa `event.preventDefault()` di form** → halaman reload, data hilang, seolah-olah tidak terjadi apa-apa.
2. **Lupa `return` setelah menampilkan pesan error** → kode di bawahnya tetap jalan dan data invalid tetap masuk.
3. **Mengira `input.value` itu number** → `'12000' + 1000` hasilnya `'120001000'`. Ubah dengan `Number(...)`.
4. **`Number('')` itu `0`, bukan `NaN`** → input kosong bisa lolos cek `!Number.isNaN(harga)`. Cek juga `harga > 0` atau `input.value.trim() === ''`.
5. **Tombol di dalam form tanpa `type="button"`** → tombol Hapus di dalam `<form>` ikut jadi submit dan mengirim form! Selalu `type="button"` untuk tombol aksi selain submit.
6. **Salah memilih `event.target`** → kalau tombol berisi `<span>`/ikon, `event.target` bisa elemen di dalam tombol. Pakai `event.target.closest('.tombol-hapus')` untuk kasus itu.
7. **Memasang listener di dalam function render** → setiap render listener menumpuk dan aksi jalan berkali-kali. Pasang listener sekali di luar render (delegation).
8. **Memakai `innerHTML +=` berulang** → merusak listener yang sudah terpasang di elemen lama. Lebih aman render ulang dari data.
9. **`querySelector('.tombol-hapus')` untuk pasang listener ke semua tombol** → hanya tombol pertama. Pakai delegation.

---

## 7. Latihan

Folder: [../practices/day-08-form-produk/](../practices/day-08-form-produk/index.html). Buka `index.html`
di browser, lalu lengkapi `practice.js`.

Halaman sudah berisi form (`#form-produk`) dengan input `#input-nama`, `#input-harga`,
`#input-stok`, elemen pesan `#pesan`, dan daftar `#daftar-produk`. Data awal `daftarProduk` (3 produk)
dan `idBerikutnya = 4` sudah disediakan.

| Tugas | Yang dikerjakan | Ringkasan |
|---|---|---|
| 1 (wajib) | `renderDaftar()` | Render semua `daftarProduk` ke `#daftar-produk`. Tiap item: `<li class="item-produk" data-id="...">` berisi nama, `Rp<harga>`, `Stok: <stok>`, dan `<button type="button" class="tombol-hapus" data-id="...">Hapus</button>` |
| 2 (wajib) | `tanganiSubmit(event)` + daftarkan ke form | `preventDefault`, validasi, tambah produk baru, render ulang, reset form, bersihkan pesan |
| 3 (wajib) | `tanganiKlikDaftar(event)` + daftarkan ke `#daftar-produk` | Event delegation: klik `.tombol-hapus` → hapus produk dengan id itu dari `daftarProduk` → render ulang |
| 4 (bonus) | `cariProduk(kataKunci)` | Render hanya produk yang namanya mengandung `kataKunci` (tanpa mengubah `daftarProduk`) |

**Ketentuan validasi Tugas 2** (cek berurutan, tampilkan pesan pertama yang gagal di `#pesan`):

| Kondisi gagal | Pesan (`#pesan.textContent`) |
|---|---|
| `nama` setelah `trim()` kosong | `Nama produk wajib diisi` |
| `harga` bukan angka > 0 (termasuk kosong/NaN/0/negatif) | `Harga harus angka lebih dari 0` |
| `stok` bukan bilangan bulat ≥ 0 | `Stok harus bilangan bulat minimal 0` |

Kalau valid: tambahkan `{ id: idBerikutnya, nama: <nama setelah trim>, harga: <number>, stok: <number> }`
ke `daftarProduk`, naikkan `idBerikutnya`, panggil `renderDaftar()`, `formProduk.reset()`, dan kosongkan
`#pesan`. Kalau tidak valid: tampilkan pesan, data tidak berubah.

Jangan lupa mendaftarkan listener:

```js
formProduk.addEventListener('submit', tanganiSubmit);
daftarProdukEl.addEventListener('click', tanganiKlikDaftar);
```

## 8. Hasil yang Diharapkan

- Awal: `renderDaftar()` menampilkan 3 item (Mouse Wireless, Keyboard Mekanik, Laptop Stand),
  masing-masing punya tombol `.tombol-hapus` dengan `data-id` sesuai id produk.
- Submit kosong → pesan `Nama produk wajib diisi`, data tetap 3, `event.preventDefault()` terpanggil.
- Submit harga `abc` atau `0` → pesan `Harga harus angka lebih dari 0`, data tetap 3.
- Submit stok `2.5` atau `-1` → pesan `Stok harus bilangan bulat minimal 0`, data tetap 3.
- Submit `nama: '  Webcam HD  '`, `harga: '275000'`, `stok: '3'`:
  - `daftarProduk.length` → 4
  - item terakhir: `nama: 'Webcam HD'`, `harga: 275000` (number), `stok: 3` (number)
  - daftar di halaman jadi 4 item, pesan kosong, ketiga input kembali kosong.
- Klik Hapus pada item pertama → tersisa 3 item (Keyboard Mekanik, Laptop Stand, Webcam HD),
  halaman ikut jadi 3 item.
- Klik Hapus `data-id="2"` → tersisa 2 item (Laptop Stand, Webcam HD).
- Bonus: `cariProduk('web')` → hanya Webcam HD tampil; `cariProduk('')` → semua item tampil lagi;
  `daftarProduk` aslinya tidak berubah.

## 9. Tantangan Tambahan (Bonus)

`cariProduk(kataKunci)` di file latihan. Render memakai `filter` + `map` + `join('')` ke
`#daftar-produk`, tanpa mengubah `daftarProduk`.

## 10. Sebelum Lanjut, Cek Diri Sendiri

- Apa yang terjadi kalau `event.preventDefault()` dihapus dari listener submit?
- Kenapa `Number(inputHarga.value)` saja belum cukup untuk memvalidasi harga?
- Kenapa tombol Hapus di dalam daftar wajib punya `type="button"`?
- Apa keuntungan event delegation dibanding memasang listener di setiap tombol?
- Pada pola "data dulu, baru render", apa yang boleh diubah oleh event listener?
