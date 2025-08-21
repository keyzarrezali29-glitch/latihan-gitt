const orderContainer = document.querySelector('.order-summary');
const subtotalEl = document.getElementById('subtotal-price');
const totalEl = document.getElementById('total-price');

const cart = JSON.parse(localStorage.getItem('cart')) || [];
const dollarToRupiah = 16000;

function renderCheckoutOrder() {
  let html = '';
  let subtotal = 0;

  cart.forEach(item => {
    const priceIDR = item.price * dollarToRupiah;
    const totalItem = priceIDR * item.quantity;
    subtotal += totalItem;

    html += `
      <div class="flex justify-between mt-5">
        <div class="checkorder_cont">
          <h5>${item.title}</h5>
          ${item.color ? `<p>Color: ${item.color}</p>` : ""}
          ${item.size ? `<p>Size: ${item.size}</p>` : ""}
        </div>
        <p class="font-semibold">x${item.quantity}</p>
        <p class="font-semibold">Rp ${totalItem.toLocaleString("id-ID")}</p>
      </div>
    `;
  });

  orderContainer.innerHTML = html;
  subtotalEl.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
  totalEl.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
}

function placeOrder() {
  const checkbox = document.getElementById("save-default");

  if (!checkbox || !checkbox.checked) {
    alert("Anda harus menyetujui syarat dan ketentuan!");
    return;
  }

  // Langsung arahkan ke halaman checkout.html
  window.location.href = "payment.html";
}
renderCheckoutOrder();
