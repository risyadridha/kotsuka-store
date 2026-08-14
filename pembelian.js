// Variabel global untuk perhitungan
let hargaAsli = 0;
let nilaiDiskon = 0;

document.addEventListener("DOMContentLoaded", function() {
    let dataPesanan = localStorage.getItem("pesanan_kotsuka");

    if (dataPesanan) {
        let pesanan = JSON.parse(dataPesanan);

        // Membersihkan format "Rp 300.000" jadi angka murni 300000
        let hargaAngka = pesanan.harga.replace(/[^0-9]/g, '');
        hargaAsli = parseInt(hargaAngka);

        document.getElementById("namaCheckout").innerText = pesanan.nama;
        document.getElementById("hargaSatuan").innerText = pesanan.harga;
        document.getElementById("gambarCheckout").src = pesanan.gambar;
        
        HitungTotal(); // Hitung awal
    } else {
        alert("Keranjang kosong!");
        window.location.href = "index.html";
    }
});

// Fungsi mengubah angka jadi format Rupiah
function FormatRupiah(angka) {
    return "Rp " + angka.toLocaleString('id-ID');
}

// Fungsi menghitung total (Harga x Jumlah - Diskon)
function HitungTotal() {
    let kuantitas = document.getElementById("jumlahSepatu").value;
    document.getElementById("teksJumlah").innerText = kuantitas;

    let subtotal = hargaAsli * parseInt(kuantitas);
    document.getElementById("subtotalHarga").innerText = FormatRupiah(subtotal);

    let totalAkhir = subtotal - nilaiDiskon;
    // Pastikan total tidak minus
    if(totalAkhir < 0) totalAkhir = 0; 
    
    document.getElementById("totalCheckout").innerText = FormatRupiah(totalAkhir);
}

// Fungsi Cek Kode Promo
function CekPromo() {
    let kode = document.getElementById("kodePromo").value.toUpperCase();
    let pesan = document.getElementById("pesanPromo");
    let barisDiskon = document.getElementById("barisDiskon");

    // Contoh kode promo: KOTSUKABARU dapet potongan Rp 50.000
    if (kode === "KOTSUKA" ) {
        nilaiDiskon = 50000;
        pesan.innerText = "🎉 Yay! Promo berhasil digunakan.";
        pesan.style.color = "#10b981";
        
        document.getElementById("nominalDiskon").innerText = "- " + FormatRupiah(nilaiDiskon);
        barisDiskon.style.display = "flex";
    } 
    else if (kode === "RISYAD") {
        nilaiDiskon = 100000;
        pesan.innerText = "SELAMAT PROMO BERHASIL DI GUNAKAN";
        pesan.style.color = "#10b981"

        document.getElementById("nominalDiskon").inerText = "- " + FormatRupiah(nilaiDiskon);
        barisDiskon.style.display = "flex";
    }
    else {
        nilaiDiskon = 0;
        pesan.innerText = "❌ Kode promo tidak valid atau kadaluarsa.";
        pesan.style.color = "#ef4444";
        barisDiskon.style.display = "none";
    }
    
    HitungTotal(); // Hitung ulang totalnya
}

// Fungsi Kirim ke WA
function KirimPesananWA() {
    let nama = document.getElementById("namaPembeli").value;
    let wa = document.getElementById("waPembeli").value;
    let alamat = document.getElementById("alamatPembeli").value;
    let size = document.getElementById("sizeSepatu").value;
    let warna = document.getElementById("warnaSepatu").value;
    let jumlah = document.getElementById("jumlahSepatu").value;
    
    // Ambil metode pembayaran yang dipilih
    let metodeBayar = document.querySelector('input[name="pembayaran"]:checked').value;

    let namaProduk = document.getElementById("namaCheckout").innerText;
    let totalHarga = document.getElementById("totalCheckout").innerText;

    if(nama === "" || wa === "" || alamat === "" || size === "" || warna === "") {
        alert("Mohon lengkapi opsi produk dan data pengiriman!");
        return;
    }

    let noWA = "62085939282827"; // Ganti nomormu

    let pesan = `Halo admin Kotsuka, saya mau pesan:%0A%0A`;
    pesan += `🛍️ *DETAIL PESANAN*%0A`;
    pesan += `- Produk: ${namaProduk}%0A`;
    pesan += `- Size: ${size}%0A`;
    pesan += `- Warna: ${warna}%0A`;
    pesan += `- Jumlah: ${jumlah} Pcs%0A`;
    if(nilaiDiskon > 0) {
        pesan += `- Diskon: Dipakai ${nilaiDiskon}%0A`;
    }
    pesan += `- *Total Bayar: ${totalHarga}*%0A%0A`;
    
    pesan += `💳 *METODE PEMBAYARAN*%0A`;
    pesan += `- ${metodeBayar}%0A%0A`;

    pesan += `📦 *DATA PENGIRIMAN*%0A`;
    pesan += `- Nama: ${nama}%0A`;
    pesan += `- No WA: ${wa}%0A`;
    pesan += `- Alamat: ${alamat}%0A%0A`;
    pesan += `Mohon diproses ya kak. Terima kasih!`;

    window.open(`https://wa.me/${noWA}?text=${pesan}`, "_blank");
}