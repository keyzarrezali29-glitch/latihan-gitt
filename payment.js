// Ambil elemen HTML untuk menampilkan ringkasan pesanan dan total harga
const orderContainer = document.querySelector('.order-summary'); // Tempat menampilkan daftar produk di checkout
const subtotalEl = document.getElementById('subtotal-price');    // Elemen yang menampilkan subtotal
const totalEl = document.getElementById('total-price');          // Elemen yang menampilkan total

// Ambil data cart dari localStorage (kalau tidak ada, buat array kosong)
const cart = JSON.parse(localStorage.getItem('cart')) || [];
const dollarToRupiah = 16000; // Nilai konversi dolar ke rupiah

// Fungsi untuk menampilkan produk yang akan dibayar di halaman checkout
function renderCheckoutOrder() {
  let html = '';      // Untuk menyimpan HTML yang akan dimasukkan ke halaman
  let subtotal = 0;   // Untuk menghitung total harga semua item

  // Loop semua item di keranjang
  cart.forEach(item => {
    const priceIDR = item.price * dollarToRupiah;         // Ubah harga dari USD ke Rupiah
    const totalItem = priceIDR * item.quantity;           // Harga total per barang x jumlah
    subtotal += totalItem;                                // Tambahkan ke subtotal semua barang

    // Tambahkan elemen HTML untuk item ini
    html += `
      <div class="flex justify-between mt-5">
        <div class="checkorder_cont">
          <h5>${item.title}</h5>
          ${item.color ? `<p>Color: ${item.color}</p>` : ""}   // Jika ada warna, tampilkan
          ${item.size ? `<p>Size: ${item.size}</p>` : ""}      // Jika ada ukuran, tampilkan
        </div>
        <p class="font-semibold">x${item.quantity}</p>
        <p class="font-semibold">Rp ${totalItem.toLocaleString("id-ID")}</p>
      </div>
    `;
  });

  // Masukkan HTML ke elemen halaman
  orderContainer.innerHTML = html;

  // Tampilkan subtotal dan total (sama karena belum pakai ongkir)
  subtotalEl.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
  totalEl.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
}

// Fungsi untuk memproses pesanan (dipanggil saat klik tombol "Buat Pesanan")
function placeOrder() {
  const checkbox = document.getElementById("save-default");

  // Validasi: jika checkbox belum dicentang, tampilkan alert
  if (!checkbox || !checkbox.checked) {
    alert("Anda harus menyetujui syarat dan ketentuan!");
    return;
  }

  // Simulasi: jika sudah setuju, hapus isi keranjang
  localStorage.removeItem('cart');

  // Tampilkan pesan berhasil
  alert("Order berhasil dibuat!");

  // Arahkan ke halaman order selesai
  window.location.href = "order-complete.html";
}

// Jalankan fungsi render pertama kali saat halaman dibuka
renderCheckoutOrder();
