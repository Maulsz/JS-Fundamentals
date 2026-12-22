// ## 4. Tantangan Tanpa Panduan

// Buat file baru `week-01-javascript-core/tantangan.js` (boleh kamu buat sendiri), lalu tulis function:

// `hitungBiayaParkir(lamaJam, isMember = false)`

// Ketentuan:

// - `lamaJam` adalah bilangan bulat minimal 1.
// - Jam pertama: Rp5.000.
// - Setiap jam berikutnya: Rp3.000 per jam.
// - Member mendapat potongan 20% dari total biaya.
// - Kembalikan total biaya parkir (angka).

// Test case (tulis sendiri tesnya, atau minta mentor memeriksa):

// ```js
// hitungBiayaParkir(1);         // 5000
// hitungBiayaParkir(3);         // 11000
// hitungBiayaParkir(3, true);   // 8800
// hitungBiayaParkir(10, true);  // 25600
// ```

// Kalau sudah selesai, kirim ke mentor: "Cek tantangan Week 01 gw". Minta petunjuk kalau stuck,
// jangan minta jawaban.

function hitungBiayaParkir(lamaJam, isMember = false) {
  if (!Number.isInteger(lamaJam) || lamaJam <= 0) {
    return "Angka Tidak Valid";
  }
  let tambahJamBerikutnya = 3000;
  const jamPertama = 5000;

  let presentasePotongan = 0;

  if (isMember) {
    presentasePotongan += 20;
  } else {
    presentasePotongan += 0;
  }

  let total = jamPertama + (lamaJam - 1) * tambahJamBerikutnya;
  let diskon = (total * presentasePotongan) / 100;
  return total - diskon;
}

console.log(hitungBiayaParkir(1)); // 5000
console.log(hitungBiayaParkir(3)); // 11000
console.log(hitungBiayaParkir(3, true)); // 8800
console.log(hitungBiayaParkir(10, true)); // 25600
