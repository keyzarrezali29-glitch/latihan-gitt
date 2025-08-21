// script.js

const productList = document.getElementById("product-list");
const dollarToRupiah = 16000;

let productsCache = [];

// Fungsi render produk
function renderProducts(products) {
  productList.innerHTML = `
    <h2 class="text-[28px] text-secondary mb-6">RECOMENDED FOR YOU</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="grid-products"></div>
  `;

  const gridContainer = document.getElementById("grid-products");

  products.forEach(product => {
    const priceIDR = (product.price * dollarToRupiah).toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR"
    });

    const rating = Math.floor(product.rating?.rate || 4.2);
    const count = product.rating?.count || 120;

    const wrapper = document.createElement("div");
    wrapper.className = "col-span-1 flex flex-col rounded-[3px] shadow-sm group bg-white";

    wrapper.innerHTML = `
      <div class="relative w-full h-[220px] bg-gray-100 flex items-center justify-center overflow-hidden">
        <img src="${product.image}" alt="${product.title}" class="max-h-full object-contain p-2">
        <div class="absolute top-[15px] left-[15px] p-2 rounded-[3px] bg-[#ffc107] text-[15px] text-white leading-[18px] z-10">
          50%
        </div>
        <div class="w-[30px] h-[30px] bg-white text-base shadow-sm rounded-full absolute top-[15px] right-[15px] z-10 text-primary flex items-center justify-center cursor-pointer">
          <svg width="26" height="26" viewBox="0 0 50 50">
            <path fill="currentColor"
              d="m25 39.7l-.6-.5C11.5 28.7 8 25 8 19c0-5 4-9 9-9c4.1 0 6.4 2.3 8 4.1c1.6-1.8 3.9-4.1 8-4.1c5 0 9 4 9 9c0 6-3.5 9.7-16.4 20.2l-.6.5z"/>
          </svg>
        </div>
      </div>

      <div class="flex-1 p-4 flex flex-col justify-between">
        <div>
          <a href="detail-product.html?id=${product.id}">
            <h4 class="text-lg leading-6 mb-1 text-secondary hover:text-primary font-medium transition duration-200 line-clamp-2 min-h-[48px]">
              ${product.title}
            </h4>
          </a>
          <p class="text-[15px] text-[#464545] mb-2.5">${product.category}</p>
          <div class="mr-[5px]">
            <span class="text-[#fd3d57] text-xl font-semibold leading-[22px]">
              ${priceIDR}
            </span>
          </div>
        </div>
        <div class="flex items-center justify-start gap-[9px] mt-3">
          <div class="flex items-center">
            ${'<span class="text-[#F6BC3E]"><svg width="17" height="17" viewBox="0 0 24 24"><path fill="currentColor" d="m5.825 22l1.625-7.025L2 10.25l7.2-.625L12 3l2.8 6.625l7.2.625l-5.45 4.725L18.175 22L12 18.275Z"/></svg></span>'.repeat(rating)}
          </div>
          <p class="text-[15px] text-[#464545]">(${count})</p>
        </div>
      </div>

      <button data-id="${product.id}"
        class="primary-btn w-full text-base leading-[19px] gap-1.5 p-2 text-white bg-red-600 hover:bg-red-700 active:bg-red-800 transition-all duration-500">
        + Keranjang
      </button>
    `;

    gridContainer.appendChild(wrapper);
  });
}

// Tambah produk ke keranjang
function addToCart(productId) {
  const product = productsCache.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const idx = cart.findIndex(item => item.id === productId);

  if (idx === -1) {
    cart.push({ ...product, quantity: 1 });
  } else {
    cart[idx].quantity += 1;
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  window.location.href = 'cart.html';
}

// Event delegation untuk klik tombol keranjang
productList.addEventListener('click', function (event) {
  const btn = event.target.closest('button[data-id]');
  if (!btn) return;
  addToCart(parseInt(btn.dataset.id));
});

// Inisialisasi data produk
async function init() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();
    productsCache = products;
    renderProducts(products);
  } catch (error) {
    productList.innerHTML = `<p class="text-red-600">Error: ${error.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', init);
