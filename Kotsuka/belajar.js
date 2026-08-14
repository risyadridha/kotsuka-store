/* =========================================
   FUNGSI POP-UP PRODUK
========================================= */
function BukaPopup(SumberGambar, TeksJudul, TeksHarga, TeksDeskripsi) {
    const LatarPopup = document.getElementById("PopupLatar");
    const GambarPopup = document.getElementById("PopupGambar");
    const JudulPopup = document.getElementById("PopupJudul");
    const HargaPopup = document.getElementById("PopupHarga");
    const DeskripsiPopup = document.getElementById("PopupTeks");

    GambarPopup.src = SumberGambar;
    JudulPopup.innerText = TeksJudul;
    HargaPopup.innerText = TeksHarga;
    DeskripsiPopup.innerText = TeksDeskripsi;

    LatarPopup.style.display = "flex";
}

function TutupPopup() {
    const LatarPopup = document.getElementById("PopupLatar");
    LatarPopup.style.display = "none";
}

/* =========================================
   FUNGSI SIDEBAR MENU (HP)
========================================= */
function bukaMenu() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.add("active");
}

function tutupMenu() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.remove("active");
}

/* =========================================
   FUNGSI MENUJU CHECKOUT (BARU)
========================================= */
function ProsesCheckout() {
    // 1. Ambil data dari Popup yang sedang terbuka
    let namaProduk = document.getElementById("PopupJudul").innerText;
    let hargaProduk = document.getElementById("PopupHarga").innerText;
    let gambarProduk = document.getElementById("PopupGambar").src;

    // 2. Bungkus datanya
    let dataPesanan = {
        nama: namaProduk,
        harga: hargaProduk,
        gambar: gambarProduk
    };

    // 3. Simpan ke localStorage
    localStorage.setItem("pesanan_kotsuka", JSON.stringify(dataPesanan));

    // 4. Pindah ke halaman checkout
    window.location.href = "pembelian.html";
}