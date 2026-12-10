// Keranjang sederhana: data tersimpan selama halaman masih terbuka.
const keranjang = [];

const jumlahKeranjang = document.getElementById("jumlah-keranjang");
const tombolKeranjang = document.getElementById("cart-button");
const tombolTambah = document.querySelectorAll(".add-button");

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function tambahKeranjang(nama, harga) {
    keranjang.push({ nama, harga });
    jumlahKeranjang.textContent = keranjang.length;
    alert(nama + " berhasil ditambahkan ke keranjang!");
}

tombolTambah.forEach((tombol) => {
    tombol.addEventListener("click", () => {
        const nama = tombol.dataset.name;
        const harga = Number(tombol.dataset.price);
        tambahKeranjang(nama, harga);
    });
});

tombolKeranjang.addEventListener("click", () => {
    if (keranjang.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    let daftar = "DAFTAR KERANJANG BELANJA\\n\\n";
    let total = 0;

    keranjang.forEach((produk, index) => {
        daftar += `${index + 1}. ${produk.nama} - ${formatRupiah(produk.harga)}\\n`;
        total += produk.harga;
    });

    daftar += `\\nTotal Belanja: ${formatRupiah(total)}`;
    alert(daftar);
});

// Navigasi hamburger untuk layar kecil.
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    const terbuka = navMenu.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", terbuka);
});

navMenu.querySelectorAll("a").forEach((tautan) => {
    tautan.addEventListener("click", () => {
        navMenu.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
