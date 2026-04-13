function updateJam() {
  const now = new Date();

  // Jam
  let jam = now.getHours().toString().padStart(2, "0");
  let menit = now.getMinutes().toString().padStart(2, "0");
  let detik = now.getSeconds().toString().padStart(2, "0");

  document.getElementById("jam").innerHTML = `${jam}:${menit}:${detik}`;

  // Tanggal
  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const bulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  let teksTanggal = `${hari[now.getDay()]}, ${now.getDate()} ${bulan[now.getMonth()]} ${now.getFullYear()}`;
  document.getElementById("tanggal").innerHTML = teksTanggal;
}

// update tiap detik
setInterval(updateJam, 1000);

// jalankan pertama kali
updateJam();
