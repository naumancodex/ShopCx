// SHOPCX CUSTOM ALERT
let customAlert = document.getElementById("customAlert");

function showAlert(title, message) {

  document.getElementById("alertTitle").textContent = title;
  document.getElementById("alertMessage").textContent = message;

  customAlert.classList.add("active");
}

function closeAlert() {
  customAlert.classList.remove("active");
}

// Close by clicking outside
customAlert.addEventListener("click", function (e) {
  if (e.target === customAlert) {
    closeAlert();
  }
});



(() => {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const product = SHOPCX_PRODUCTS.find(p => p.id === id);
  const root = document.getElementById("productDetailRoot");
  if (!product) {
    root.innerHTML = `<div class="detail-not-found"><h1>Product not found</h1><a href="products.html">Back to products</a></div>`;
    return;
  }
  const $ = s => document.querySelector(s);
  const money = shopCxFormatPrice;
  let qty = 1;
  let activeImage = product.images[0] || "";
  const discount = product.oldPrice > product.price ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  document.title = `${product.name} | ShopCx`;
  root.innerHTML = `
    <nav class="breadcrumb"><a href="index.html">Home</a><span>/</span><a href="products.html">Products</a><span>/</span><span>${shopCxEscape(product.name)}</span></nav>
    <section class="product-details">
      <div class="product-gallery">
        <div class="main-image">${discount ? `<span class="discount-tag">-${discount}% OFF</span>` : ""}<img id="mainProductImage" src="${shopCxEscape(activeImage)}" alt="${shopCxEscape(product.name)}"><div class="image-trust"><i class="fa-solid fa-award"></i> Premium Collection</div></div>
        <div class="thumbnail-images">${product.images.map((img, i) => `<button class="detail-thumb ${i === 0 ? "active" : ""}" type="button" data-image="${i}" aria-label="Show image ${i + 1}"><img src="${shopCxEscape(img)}" alt=""></button>`).join("")}</div>
      </div>
      <div class="product-info">
        <span class="product-category">${shopCxEscape(product.category.toUpperCase())}</span>
        <h1>${shopCxEscape(product.name)}</h1>
        <div class="product-rating"><span>★★★★★</span><small>(${product.reviews} Reviews)</small></div>
        <div class="product-price"><strong>${money(product.price)}</strong>${product.oldPrice > product.price ? `<del>${money(product.oldPrice)}</del><span>Save ${discount}%</span>` : ""}</div>
        <p class="product-description">${shopCxEscape(product.description)}</p>
        <div class="stock-status"><i class="fa-solid fa-circle-check"></i> In Stock - Ready to Ship</div>
        <div class="quantity-section"><h4>Quantity:</h4><div class="quantity-box"><button type="button" id="qtyMinus">−</button><span id="quantity">1</span><button type="button" id="qtyPlus">+</button></div></div>
        <div class="product-buttons"><button class="add-to-cart" id="addProduct"><i class="fa-solid fa-cart-shopping"></i> Add To Cart</button><button class="buy-now" id="buyNow">Buy Now <i class="fa-solid fa-arrow-right"></i></button></div>
        <div class="delivery-info"><div><i class="fa-solid fa-truck-fast"></i><span>Fast Delivery</span></div><div><i class="fa-solid fa-shield-halved"></i><span>Secure Payment</span></div><div><i class="fa-solid fa-rotate-left"></i><span>Easy Returns</span></div></div>
      </div>
    </section>
    <section class="product-extra"><div class="extra-heading"><h2>Product <span>Details</span></h2><p>Everything you need to know about this product.</p></div>
      <div class="details-content"><div><h3>About This Product</h3><p>${shopCxEscape(product.description)}</p></div><div><h3>Specifications</h3><ul>${(product.specifications || []).map(x => `<li>${shopCxEscape(x)}</li>`).join("")}</ul></div></div>
    </section>`;
  root.addEventListener("click", e => {
    const thumb = e.target.closest("[data-image]");
    if (thumb) {
      activeImage = product.images[Number(thumb.dataset.image)];
      $("#mainProductImage").src = activeImage;
      root.querySelectorAll(".detail-thumb").forEach(x => x.classList.toggle("active", x === thumb));
    }
  });
  $("#qtyMinus").addEventListener("click", () => { qty = Math.max(1, qty - 1); $("#quantity").textContent = qty; });
  $("#qtyPlus").addEventListener("click", () => { qty = Math.min(99, qty + 1); $("#quantity").textContent = qty; });
  $("#addProduct").addEventListener("click", e => {
    shopCxAddToCart(product, qty);
    e.currentTarget.innerHTML = '<i class="fa-solid fa-check"></i> Added to Cart';
  });
  $("#buyNow").addEventListener("click", () => {
    shopCxAddToCart(product, qty);
    showAlert("Added to your cart. Contact us to buy these stuff.");
    setTimeout(() => {
      location.href = "products.html";
    }, 2000);
  });
})();

