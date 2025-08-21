const cartContainer = document.getElementById('cart-container');
const totalHargaEl = document.getElementById('total-harga');
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const dollarToRupiah = 16000;

function renderCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="text-center text-red-600 text-lg mt-10">Keranjang kosong.</p>`;
    totalHargaEl.textContent = '';
    return;
  }

  let html = '';
  let grandTotal = 0;

  cart.forEach((item, index) => {
    const priceIDR = item.price * dollarToRupiah;
    const total = priceIDR * item.quantity;
    grandTotal += total;

    html += `
      <div class="flex justify-between items-center bg-white p-4 mb-4 shadow rounded-lg">
        <div class="flex items-center gap-4">
          <img src="${item.image}" alt="${item.title}" class="w-20 h-20 object-cover rounded-md">
          <div>
            <h3 class="text-lg font-semibold">${item.title}</h3>
            <p class="text-blue-500 font-medium">Rp ${priceIDR.toLocaleString("id-ID")}</p>
            <p class="text-sm text-gray-500">Size: M</p>
          </div>
        </div>
        <div class="flex items-center gap-6">
          <div class="flex items-center border rounded">
            <button onclick="ubahJumlah(${index}, -1)" class="px-2 py-1 text-lg">-</button>
            <div class="px-4">${item.quantity}</div>
            <button onclick="ubahJumlah(${index}, 1)" class="px-2 py-1 text-lg">+</button>
          </div>
          <p class="text-blue-500 font-semibold">Rp ${total.toLocaleString("id-ID")}</p>
          <button onclick="hapusItem(${index})" class="text-red-500 text-xl">🗑️</button>
        </div>
      </div>
    `;
  });

  cartContainer.innerHTML = html;
  totalHargaEl.textContent = `Total Harga: Rp ${grandTotal.toLocaleString("id-ID")}`;
  updateOrderSummary();
}

function ubahJumlah(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

function hapusItem(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Keranjang kosong. Tambahkan produk terlebih dahulu.");
    return;
  }

  // Simpan data keranjang sebelum checkout jika diperlukan
  localStorage.setItem('cart', JSON.stringify(cart));

  // Arahkan ke halaman checkout
  window.location.href = 'checkout.html';
}

function updateOrderSummary() {
  const subtotalEl = document.getElementById('subtotal');
  const totalEl = document.getElementById('total');

  if (!subtotalEl || !totalEl) return;

  let subtotal = 0;

  cart.forEach(item => {
    const priceIDR = item.price * dollarToRupiah;
    subtotal += priceIDR * item.quantity;
  });

  subtotalEl.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
  totalEl.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
}

renderCart();
