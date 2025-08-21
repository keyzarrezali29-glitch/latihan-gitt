const dollarToRupiah = 16000;

function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id'); // Mengembalikan string ID
}

function renderProductDetail(product) {
  const priceIDR = (product.price * dollarToRupiah).toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR"
  });

  // Contoh data gambar produk untuk Alpine.js
  // Anda mungkin perlu menyesuaikan ini berdasarkan struktur data API Anda
  // Jika API hanya memberikan 1 gambar, Anda bisa membuat array berisi 1 gambar
  const productImageArray = [product.image, product.image, product.image]; // Contoh: Mengulang gambar yang sama

  return `<div class="product_view_wrap section_padding_b">
        <div class="container">
            <div class="grid grid-cols-12 gap-6">
                <div class="col-span-12 lg:col-span-6" x-data="{productImages: ${JSON.stringify(productImageArray)}, imageIndex: 0}">
                    <div class="flex justify-center items-center">
      <img src="${product.image}" alt="${product.title}" id="product-image" class="w-full max-w-xs h-auto rounded-xl shadow-md self-center" />
                    </div>

                    <div class="swiper mt-4 relative group">
                        <div x-data="{productImages: ${JSON.stringify(productImageArray)}}" class="swiper-wrapper flex">
                            <template x-for="(img, index) in productImages" :key="index">
                                <div class="swiper-slide">
                                    <div class="w-full h-[80px] flex justify-center items-center"
                                        @click="imageIndex = index">
                                        <img loading="lazy" :src="img" alt="product thumbnail"
                                            :class="imageIndex === index ? 'border border-primary' : ''"
                                            class="w-full h-full object-cover cursor-pointer">
                                    </div>
                                </div>
                            </template>
                        </div>
                        <div class="swiper-button-next box_shadow w-8 h-8 bg-[#eceef0] absolute right-0 top-1/2 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                        <div class="swiper-button-prev box_shadow w-8 h-8 bg-[#eceef0] absolute left-0 top-1/2 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                    </div>
                </div>

                <div class="col-span-12 lg:col-span-6">
                    <div class="product_info_wrapper">
                        <div class="product_base_info">
                            <h1 class="text-2xl sm:text-3xl uppercase" id="product-title">${product.title}</h1>
                            <div class="rating">
                                <div class="flex gap-3 items-center mt-4">
                                    <div class="flex gap-1 items-center">
                                        <span class="text-[#F6BC3E]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27z" /></svg>
                                        </span>
                                        <span class="text-[#F6BC3E]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27z" /></svg>
                                        </span>
                                        <span class="text-[#F6BC3E]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27z" /></svg>
                                        </span>
                                        <span class="text-[#F6BC3E]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27z" /></svg>
                                        </span>
                                        <span class="text-[#F6BC3E]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27z" /></svg>
                                        </span>
                                    </div>
                                    <p class="text-sm">50 Reviews</p>
                                </div>
                            </div>
                            <div class="space-y-2 mt-4">
                                <p><span class="font-medium pr-3">Availability:</span><span
                                        class="text-[#08B54C] font-medium">In Stock</span></p>
                                <p><span class="font-medium pr-3">Brand:</span>Bata</p>
                                <p><span class="font-medium pr-3">Category:</span><span id="product-category">${product.category}</span></p>
                                <p><span class="font-medium pr-3">SKU:</span>BE45VGRT</p>
                            </div>
                            <div class="mt-3 flex gap-3 items-center overflow-hidden">
                                <span class="line-through"></span> <span class="text-2xl text-primary font-semibold">${priceIDR}</span>
                                <div class="ml-3 text-sm bg-primary text-white px-2 py-[2px] relative after:absolute after:w-[14px] after:h-[14px] after:bg-primary after:-left-1 after:top-1 after:rotate-45">
                                    -30%</div> </div>
                            <div class="mt-2">
                                <p id="product-description">${product.description}</p>
                            </div>
                            <div class="pb-4 mt-4">
                                <h4 class="text-sm uppercase mb-3 text-secondary">Color</h4>
                                <div class="size_selector color_selector flex gap-3 items-center">
                                    <div class="single_size_opt relative group">
                                        <input type="radio" class="size_inp hidden" id="color-purple">
                                        <label for="color-purple" class="w-6 h-6 bg-primary focus:ring-1 inline-block" data-bs-toggle="tooltip" title="" data-bs-original-title="Rose Red" aria-label="Rose Red" checked=""></label>
                                        <p class="absolute -left-3 -top-9 opacity-0 group-hover:opacity-100 invisible group-hover:visible text-sm text-white bg-black w-20 py-1 text-center rounded after:absolute after:w-2 after:h-2 after:bg-black after:rotate-45 after:-bottom-1 after:left-4">Rose Red</p>
                                    </div>
                                    <div class="single_size_opt relative group">
                                        <input type="radio" hidden="" name="color" class="size_inp hidden" id="color-red">
                                        <label for="color-red" class="w-6 h-6 bg-white focus:bg-white focus:ring-1 inline-block" data-bs-toggle="tooltip" title="" data-bs-original-title="White" aria-label="White"></label>
                                        <p class="absolute -left-3 -top-9 opacity-0 group-hover:opacity-100 invisible group-hover:visible text-sm text-white bg-black w-16 py-1 text-center rounded after:absolute after:w-2 after:h-2 after:bg-black after:rotate-45 after:-bottom-1 after:left-4">White</p>
                                    </div>
                                    <div class="single_size_opt relative group">
                                        <input type="radio" hidden="" name="color" class="size_inp hidden" id="color-green">
                                        <label for="color-green" class="w-6 h-6 bg-black focus:ring-1 inline-block" data-bs-toggle="tooltip" title="" data-bs-original-title="Black" aria-label="Black"></label>
                                        <p class="absolute -left-3 -top-9 opacity-0 group-hover:opacity-100 invisible group-hover:visible text-sm text-white bg-black w-16 py-1 text-center rounded after:absolute after:w-2 after:h-2 after:bg-black after:rotate-45 after:-bottom-1 after:left-4">Black</p>
                                    </div>
                                </div>
                            </div>

                            <div class="cart_qnty ms-md-auto">
                                <p>Quantity</p>
                                <div class="flex items-center mt-1">
                                    <div id="btn-minus" class="w-8 h-8 border hover:bg-[#E9E4E4] flex justify-center items-center cursor-pointer">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12.998H5v-2h14z" /></svg>
                                    </div>
                                    <input type="text" id="quantity" value="0" readonly class="w-10 h-8 border flex justify-center items-center text-center">
                                    <div id="btn-plus" class="w-8 h-8 border hover:bg-[#E9E4E4] flex justify-center items-center cursor-pointer">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12.998h-6v6h-2v-6H5v-2h6v-6h2v6h6z" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-5 mt-6 border-b pb-5">
                            <a href="shopping-cart.html" id="add-to-cart" class="flex gap-2 items-center border border-primary bg-primary text-sm sm:text-base text-white hover:bg-white hover:text-primary transition duration-300 px-2 sm:px-8 py-2 rounded uppercase group">
                                <span class="text-white group-hover:text-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M15.55 13c.75 0 1.41-.41 1.75-1.03l3.58-6.49A.996.996 0 0 0 20.01 4H5.21l-.94-2H1v2h2l3.6 7.59l-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7l1.1-2h7.45zM6.16 6h12.15l-2.76 5H8.53L6.16 6zM7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2s-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2s2-.9 2-2s-.9-2-2-2z" /></svg>
                                </span>
                                Add to Cart
                            </a>
                        </div>
                        <div class="flex gap-3 items-center mt-4">
                            <a href="#" class="w-8 h-8 border rounded-full flex justify-center items-center hover:bg-[#E9E4E4]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M9.945 22v-8.834H7V9.485h2.945V6.54c0-3.043 1.926-4.54 4.64-4.54c1.3 0 2.418.097 2.744.14v3.18h-1.883c-1.476 0-1.82.703-1.82 1.732v2.433h3.68l-.736 3.68h-2.944L13.685 22" /></svg>
                            </a>
                            <a href="#" class="w-8 h-8 border rounded-full flex justify-center items-center hover:bg-[#E9E4E4]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M22.46 6c-.77.35-1.6.58-2.46.69c.88-.53 1.56-1.37 1.88-2.38c-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29c0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15c0 1.49.75 2.81 1.91 3.56c-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07a4.28 4.28 0 0 0 4 2.98a8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21C16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56c.84-.6 1.56-1.36 2.14-2.23Z" /></svg>
                            </a>
                            <a href="#" class="w-8 h-8 border rounded-full flex justify-center items-center hover:bg-[#E9E4E4]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 448 512"><path fill="currentColor" d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9S287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7s74.7 33.5 74.7 74.7s-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8c-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8s26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9c-26.2-26.2-58-34.4-93.9-36.2c-37-2.1-147.9-2.1-184.9 0c-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9c1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0c35.9-1.7 67.7-9.9 93.9-36.2c26.2-26.2 34.4-58 36.2-93.9c2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6c-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6c-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6 42.6c29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6c11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
}

function applyResponsiveStyles() {
  // Ini tetap tidak diperlukan jika responsivitas diatur oleh CSS framework
}

async function fetchProductById(id) {
  try {
    // Pastikan ini menggunakan backtick
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!response.ok) {
        // Tangani jika response status bukan 200 OK
        if (response.status === 404) {
            throw new Error('Produk tidak ditemukan. ID: ' + id);
        }
        throw new Error('Gagal mengambil data produk: ' + response.statusText);
    }
    const product = await response.json();
    return product;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  const productDetailEl = document.getElementById('product-detail');
  const productId = getProductIdFromURL();

  if (!productId) {
    productDetailEl.innerHTML = '<p style="color:#dc2626; text-align:center; font-size:1.25rem; margin-top:2rem;">ID produk tidak ditemukan di URL.</p>';
    return;
  }

  const product = await fetchProductById(productId);

  if (product) {
    productDetailEl.innerHTML = renderProductDetail(product);
    applyResponsiveStyles();
    window.addEventListener('resize', applyResponsiveStyles);

    const btnPlus = document.getElementById('btn-plus');
    const btnMinus = document.getElementById('btn-minus');
    const quantityInput = document.getElementById('quantity');
    const addToCartBtn = document.getElementById('add-to-cart');

    let quantity = 0;

    btnPlus.addEventListener('click', () => {
      quantity++;
      quantityInput.value = quantity;
    });

    btnMinus.addEventListener('click', () => {
      if (quantity > 0) {
        quantity--;
        quantityInput.value = quantity;
      }
    });

    addToCartBtn.addEventListener('click', () => {
      if (quantity > 0) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existingIndex = cart.findIndex(item => item.id === product.id);
        if (existingIndex !== -1) {
          cart[existingIndex].quantity += quantity;
        } else {
          cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity
          });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        // 🔁 Redirect ke cart.html
        window.location.href = 'cart.html';
      }
    });
  } else {
    productDetailEl.innerHTML = '<p style="color:#dc2626; text-align:center; font-size:1.25rem; margin-top:2rem;">Produk tidak ditemukan.</p>';
  }

  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.location.href = 'index3.html';
    });
  }
});