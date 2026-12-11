// ========================================
// SHOPCX - ONE CENTRALIZED CART SYSTEM
// ========================================

const SHOPCX_CART_KEY = "shopCxCart";

// GET CART
function shopCxGetCart() {
  try {
    const cart = JSON.parse(
      localStorage.getItem(SHOPCX_CART_KEY) || "[]"
    );
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

// SAVE CART
function shopCxSaveCart(cart) {
  localStorage.setItem(SHOPCX_CART_KEY, JSON.stringify(cart));

  shopCxUpdateCartBadge();

  document.dispatchEvent(
    new CustomEvent("shopcx:cart-updated")
  );
}

// ADD PRODUCT FROM ANY PAGE
function shopCxAddToCart(product, quantity = 1) {
  if (!product || product.id == null) return;

  const cart = shopCxGetCart();
  const id = String(product.id);
  const qty = Math.max(1, Number(quantity) || 1);

  const existing = cart.find(
    item => String(item.id) === id
  );

  if (existing) {
    existing.quantity =
      Math.max(1, Number(existing.quantity) || 1) + qty;
  } else {
    cart.push({
      id: id,
      name: product.name,
      price: Number(product.price) || 0,
      image: product.image || product.images?.[0] || "",
      quantity: qty
    });
  }

  shopCxSaveCart(cart);
}

// PRICE FORMAT
function shopCxFormatPrice(price) {
  return `$${(Number(price) || 0).toLocaleString("en-IN")}`;
}

// ESCAPE HTML
function shopCxEscape(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// UPDATE CART BADGE
function shopCxUpdateCartBadge() {
  const cart = shopCxGetCart();

  const count = cart.reduce(
    (total, item) =>
      total + Math.max(0, Number(item.quantity) || 0),
    0
  );

  document.querySelectorAll("#cartCount, .cart-count")
    .forEach(element => {
      element.textContent = count;
      element.hidden = count === 0;
      element.setAttribute(
        "aria-label",
        `${count} items in cart`
      );
    });
}


// ========================================
// CART UI
// ========================================

const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartEmpty = document.getElementById("cartEmpty");
const cartBottom = document.getElementById("cartBottom");

// OPEN CART
function openCart() {
  if (!cartOverlay) return;

  cartOverlay.classList.add("active");
  renderCart();
}

// CLOSE CART
function closeCart() {
  cartOverlay?.classList.remove("active");
}

// RENDER CART
function renderCart() {
  if (!cartItems) return;

  const cart = shopCxGetCart();

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = "block";
    if (cartBottom) cartBottom.style.display = "none";

    shopCxUpdateCartBadge();
    return;
  }

  if (cartEmpty) cartEmpty.style.display = "none";
  if (cartBottom) cartBottom.style.display = "block";

  let total = 0;

  cart.forEach(item => {
    const price = Number(item.price) || 0;
    const quantity = Math.max(1, Number(item.quantity) || 1);

    total += price * quantity;

    cartItems.innerHTML += `
      <div class="cart-item">

        <img
          src="${shopCxEscape(item.image)}"
          alt="${shopCxEscape(item.name)}"
        >

        <div class="cart-item-info">

          <h4>${shopCxEscape(item.name)}</h4>

          <p>${shopCxFormatPrice(price)}</p>

          <div class="quantity-controls">

            <button
              type="button"
              onclick="changeQuantity('${shopCxEscape(item.id)}', -1)"
            >-</button>

            <span>${quantity}</span>

            <button
              type="button"
              onclick="changeQuantity('${shopCxEscape(item.id)}', 1)"
            >+</button>

          </div>

        </div>

        <button
          type="button"
          class="btn"
          onclick="removeItem('${shopCxEscape(item.id)}')"
        >
          <i class="fa-solid fa-trash"></i>
        </button>

      </div>
    `;
  });

  if (cartTotal) {
    cartTotal.textContent = shopCxFormatPrice(total);
  }

  shopCxUpdateCartBadge();
}

// CHANGE QUANTITY
function changeQuantity(id, change) {
  const cart = shopCxGetCart();

  const item = cart.find(
    p => String(p.id) === String(id)
  );

  if (!item) return;

  item.quantity = (Number(item.quantity) || 1) + change;

  const updatedCart = cart.filter(
    p => p.quantity > 0
  );

  shopCxSaveCart(updatedCart);
  renderCart();
}

// REMOVE PRODUCT
function removeItem(id) {
  const cart = shopCxGetCart();

  const updatedCart = cart.filter(
    item => String(item.id) !== String(id)
  );

  shopCxSaveCart(updatedCart);
  renderCart();
}

// CHECKOUT
function checkout() {
  const cart = shopCxGetCart();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Clear the cart
  shopCxSaveCart([]);

  // Refresh cart display
  renderCart();

  // Close cart
  closeCart();
  showAlert("Contact Us For Order Placing ");
}

// CART BACKDROP
cartOverlay?.addEventListener("click", e => {
  if (e.target === cartOverlay) {
    closeCart();
  }
});

// REFRESH CART WHEN UPDATED
document.addEventListener(
  "shopcx:cart-updated",
  renderCart
);

// REFRESH CART WHEN ANOTHER TAB UPDATES IT
window.addEventListener("storage", e => {
  if (e.key === SHOPCX_CART_KEY) {
    renderCart();
    shopCxUpdateCartBadge();
  }
});

// INITIALIZE
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  shopCxUpdateCartBadge();
});
