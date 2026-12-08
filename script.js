
// Pesan ketika website dibuka
console.log("Selamat datang di KOPI SENJA!");

// Menampilkan pesan ketika tombol menu diklik
const tombolMenu = document.querySelector(".btn");

tombolMenu.addEventListener("click", function() {
    console.log("Pengunjung melihat menu kopi!");
});

// Efek sapaan ketika halaman dibuka
window.addEventListener("load", function() {
    console.log("Website KOPI SENJA berhasil dibuka!");
});
