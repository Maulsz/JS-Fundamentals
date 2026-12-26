// ============================================================
// DAY 7 — PRACTICE: Template Literals, DOM Selection, Render Data
// Buka index.html di browser (bukan lewat node) untuk menjalankan.
// ============================================================

// Data produk — JANGAN DIUBAH (dipakai TES OTOMATIS)
const daftarProduk = [
  {
    id: 1,
    nama: "Mouse Wireless",
    harga: 85000,
    stok: 12,
    kategori: "Aksesoris",
  },
  {
    id: 2,
    nama: "Keyboard Mekanik",
    harga: 450000,
    stok: 0,
    kategori: "Aksesoris",
  },
  {
    id: 3,
    nama: "Monitor 24 Inch",
    harga: 1750000,
    stok: 4,
    kategori: "Display",
  },
  {
    id: 4,
    nama: "Laptop Stand",
    harga: 120000,
    stok: 8,
    kategori: "Aksesoris",
  },
];

const daftarProdukList = document.querySelector("#daftar-produk");

// ------------------------------------------------------------
// TUGAS 1 (WAJIB) — buatKartuProduk(produk)
// ------------------------------------------------------------
// Kembalikan STRING HTML satu kartu produk dengan bentuk:
//   <li class="kartu" data-id="<id>"><strong><nama></strong><span>Rp<harga></span><em>Stok: <stok></em></li>
//
// Contoh hasil untuk daftarProduk[0]:
//   <li class="kartu" data-id="1"><strong>Mouse Wireless</strong><span>Rp85000</span><em>Stok: 12</em></li>
//
// Wajib memakai template literal (backtick).
// ------------------------------------------------------------
function buatKartuProduk(produk) {
  // TODO: tulis kode kamu di sini
  return `<li class="kartu" data-id="${produk.id}">
      <strong>${produk.nama}</strong>
        <span>Rp${produk.harga}</span>
      <em>Stok: ${produk.stok}</em>
    </li>`;
}

// ------------------------------------------------------------
// TUGAS 2 (WAJIB) — renderDaftarProduk(daftar)
// ------------------------------------------------------------
// Tampilkan semua produk ke elemen <ul id="daftar-produk"> memakai innerHTML.
// Gunakan daftar.map(buatKartuProduk).join('') supaya tidak ada koma nyasar.
// Fungsi ini tidak perlu mengembalikan apa-apa.
// ------------------------------------------------------------
function renderDaftarProduk(daftar) {
  // TODO: tulis kode kamu di sini

  daftarProdukList.innerHTML = daftar.map(buatKartuProduk).join("");
  // pertanaan gw di sini, kok perlu di map dan di join dlu baru di inerhtml?
  // dan kenapa buatkartu produkdi panggil tanpa kurung? parameter nya kan ada tuh

  // return daftarProduk;
}
// console.log(daftarProdukList);

// ------------------------------------------------------------
// TUGAS 3 (WAJIB) — renderRingkasan(daftar)
// ------------------------------------------------------------
// Tulis ringkasan ke elemen <p id="ringkasan"> memakai textContent, dengan format:
//   Total produk: <jumlah> | Total stok: <total semua stok> | Stok habis: <jumlah produk stok 0>
//
// Contoh untuk daftarProduk:
//   Total produk: 4 | Total stok: 24 | Stok habis: 1
// Untuk array kosong:
//   Total produk: 0 | Total stok: 0 | Stok habis: 0
// ------------------------------------------------------------
function renderRingkasan(daftar) {
  // TODO: tulis kode kamu di sini
  const ringkasan = document.querySelector("#ringkasan");
  let totalStok = 0;

  for (const produk of daftar) {
    totalStok += produk.stok;
  }

  const stokHabis = daftar.filter((p) => p.stok === 0);

  ringkasan.textContent = `Total produk: ${daftar.length} | Total stok: ${totalStok} | Stok habis: ${stokHabis.length}`;
}

// ------------------------------------------------------------
// TUGAS 4 (WAJIB) — tandaiStokHabis(daftar)
// ------------------------------------------------------------
// Untuk setiap produk di 'daftar' yang stoknya 0:
//   - cari kartunya di dalam #daftar-produk lewat atribut data-id
//     (querySelector dengan selektor seperti li[data-id="2"])
//   - tambahkan class 'habis' memakai classList.add
//
// Asumsi: renderDaftarProduk(daftar) sudah dipanggil sebelumnya.
// Contoh: setelah renderDaftarProduk(daftarProduk) + tandaiStokHabis(daftarProduk),
//         hanya kartu Keyboard Mekanik (data-id="2") yang punya class 'habis'.
// ------------------------------------------------------------
function tandaiStokHabis(daftar) {
  // TODO: tulis kode kamu di sini
  daftar.forEach((d) => {
    if (d.stok === 0) {
      const kartu = document.querySelector(
        `#daftar-produk li[data-id="${d.id}"]`,
        // INI KOK BISA BENTUK KEK GINI QUERY SELECTOR  NYA? NULIS li langsung di situ emgn bisa?
        // itu juga bentuk data-id nya kok pake kurung siku?
        // dataset itu ke mana sih?
      );
      kartu.classList.add("habis");
    }
  });
}

// ------------------------------------------------------------
// TUGAS 5 (BONUS) — renderPencarian(daftar, kataKunci)
// ------------------------------------------------------------
// Tampilkan HANYA produk yang namanya mengandung 'kataKunci'
// (tidak peduli huruf besar/kecil) ke #daftar-produk.
// Data asli tidak boleh diubah.
//
// Contoh:
//   renderPencarian(daftarProduk, 'mouse')   -> 1 kartu: Mouse Wireless
//   renderPencarian(daftarProduk, 'a')       -> 2 kartu: Keyboard Mekanik, Laptop Stand
//   renderPencarian(daftarProduk, 'MONITOR') -> 1 kartu: Monitor 24 Inch
//   renderPencarian(daftarProduk, 'xyz')     -> 0 kartu
// ------------------------------------------------------------
function renderPencarian(daftar, kataKunci) {
  // TODO (bonus): tulis kode kamu di sini
  const validasi = daftar.filter((produk) =>
    produk.nama.toLowerCase().includes(kataKunci.toLowerCase()),
  );
  daftarProdukList.innerHTML = validasi.map(buatKartuProduk).join("");
  // jujur gw masih bingung kenapa harus di map dlu
  // dan kenapa harus di param map nya pake function terus gak pake param
}

// ============================================================
// TES OTOMATIS — JANGAN DIUBAH
// ============================================================
const skor = {
  wajib: { lulus: 0, total: 0 },
  bonus: { lulus: 0, total: 0 },
};
const barisHasil = [];

function sama(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function uji(label, fn, harapan, jenis = "wajib") {
  let keluaran;
  try {
    keluaran = fn();
  } catch (error) {
    keluaran = "ERROR: " + error.message;
  }
  const lulus = sama(keluaran, harapan);
  skor[jenis].total++;
  if (lulus) skor[jenis].lulus++;

  const tanda = lulus ? "LULUS" : "BELUM";
  barisHasil.push(
    `${tanda} | ${label} | hasil: ${JSON.stringify(keluaran)} | harapan: ${JSON.stringify(harapan)}`,
  );
}

function parseKartu(html) {
  const wadah = document.createElement("ul");
  wadah.innerHTML = html;
  return wadah.firstElementChild;
}

function teksDi(selector) {
  const el = document.querySelector(selector);
  return el ? el.textContent : "ELEMEN TIDAK DITEMUKAN: " + selector;
}

barisHasil.push("--- Tugas 1: buatKartuProduk ---");
uji(
  "buatKartuProduk(daftarProduk[0]) [struktur]",
  () => {
    const li = parseKartu(buatKartuProduk(daftarProduk[0]));
    if (!li) return "bukan elemen HTML";
    return [li.tagName, li.classList.contains("kartu"), li.dataset.id].join(
      "|",
    );
  },
  "LI|true|1",
);
uji(
  "buatKartuProduk(daftarProduk[0]) [isi]",
  () => {
    const li = parseKartu(buatKartuProduk(daftarProduk[0]));
    return [
      li.querySelector("strong").textContent,
      li.querySelector("span").textContent,
      li.querySelector("em").textContent,
    ].join(" | ");
  },
  "Mouse Wireless | Rp85000 | Stok: 12",
);
uji(
  "buatKartuProduk(daftarProduk[1]) [isi]",
  () => {
    const li = parseKartu(buatKartuProduk(daftarProduk[1]));
    return [
      li.querySelector("strong").textContent,
      li.querySelector("span").textContent,
      li.querySelector("em").textContent,
    ].join(" | ");
  },
  "Keyboard Mekanik | Rp450000 | Stok: 0",
);

barisHasil.push("--- Tugas 2: renderDaftarProduk ---");
uji(
  "renderDaftarProduk(daftarProduk) [jumlah kartu]",
  () => {
    renderDaftarProduk(daftarProduk);
    return document.querySelectorAll("#daftar-produk li.kartu").length;
  },
  4,
);
uji(
  "renderDaftarProduk(daftarProduk) [urutan nama]",
  () =>
    [...document.querySelectorAll("#daftar-produk li strong")]
      .map((el) => el.textContent)
      .join(", "),
  "Mouse Wireless, Keyboard Mekanik, Monitor 24 Inch, Laptop Stand",
);
uji(
  "renderDaftarProduk(daftarProduk) [tanpa koma nyasar]",
  () => {
    renderDaftarProduk(daftarProduk);
    return document.querySelector("#daftar-produk").childNodes.length;
  },
  4,
);
uji(
  "renderDaftarProduk(daftarProduk) [tanpa undefined]",
  () => {
    renderDaftarProduk(daftarProduk);
    return document
      .querySelector("#daftar-produk")
      .textContent.includes("undefined");
  },
  false,
);

barisHasil.push("--- Tugas 3: renderRingkasan ---");
uji(
  "renderRingkasan(daftarProduk)",
  () => {
    renderRingkasan(daftarProduk);
    return teksDi("#ringkasan");
  },
  "Total produk: 4 | Total stok: 24 | Stok habis: 1",
);
uji(
  "renderRingkasan([])",
  () => {
    renderRingkasan([]);
    return teksDi("#ringkasan");
  },
  "Total produk: 0 | Total stok: 0 | Stok habis: 0",
);

barisHasil.push("--- Tugas 4: tandaiStokHabis ---");
uji(
  "kartu data-id=2 punya class habis",
  () => {
    renderDaftarProduk(daftarProduk);
    tandaiStokHabis(daftarProduk);
    const kartu = document.querySelector('#daftar-produk li[data-id="2"]');
    return kartu ? kartu.classList.contains("habis") : "kartu tidak ditemukan";
  },
  true,
);
uji(
  "kartu data-id=1 TIDAK punya class habis",
  () => {
    const kartu = document.querySelector('#daftar-produk li[data-id="1"]');
    return kartu ? kartu.classList.contains("habis") : "kartu tidak ditemukan";
  },
  false,
);
uji(
  "jumlah kartu dengan class habis",
  () => document.querySelectorAll("#daftar-produk li.habis").length,
  1,
);

barisHasil.push("--- Tugas 5 (bonus): renderPencarian ---");
uji(
  "renderPencarian(daftarProduk, 'mouse') [jumlah]",
  () => {
    renderPencarian(daftarProduk, "mouse");
    return document.querySelectorAll("#daftar-produk li.kartu").length;
  },
  1,
  "bonus",
);
uji(
  "renderPencarian(daftarProduk, 'mouse') [nama]",
  () =>
    [...document.querySelectorAll("#daftar-produk li strong")]
      .map((el) => el.textContent)
      .join(", "),
  "Mouse Wireless",
  "bonus",
);
uji(
  "renderPencarian(daftarProduk, 'a') [nama]",
  () => {
    renderPencarian(daftarProduk, "a");
    return [...document.querySelectorAll("#daftar-produk li strong")]
      .map((el) => el.textContent)
      .join(", ");
  },
  "Keyboard Mekanik, Laptop Stand",
  "bonus",
);
uji(
  "renderPencarian(daftarProduk, 'MONITOR') [jumlah]",
  () => {
    renderPencarian(daftarProduk, "MONITOR");
    return document.querySelectorAll("#daftar-produk li.kartu").length;
  },
  1,
  "bonus",
);
uji(
  "renderPencarian(daftarProduk, 'xyz') [jumlah]",
  () => {
    renderPencarian(daftarProduk, "xyz");
    return document.querySelectorAll("#daftar-produk li.kartu").length;
  },
  0,
  "bonus",
);

barisHasil.push("");
barisHasil.push(`Wajib : ${skor.wajib.lulus}/${skor.wajib.total} lulus`);
barisHasil.push(`Bonus : ${skor.bonus.lulus}/${skor.bonus.total} lulus`);
barisHasil.push(
  skor.wajib.lulus === skor.wajib.total
    ? "Semua tugas wajib lulus! Minta mentor code review + tes pemahaman."
    : "Masih ada yang belum lulus. Baca pesan di atas, coba perbaiki sendiri dulu.",
);

const kotakHasil = document.querySelector("#hasil-tes");
if (kotakHasil) {
  kotakHasil.textContent = barisHasil.join("\n");
}
barisHasil.forEach((baris) => console.log(baris));
