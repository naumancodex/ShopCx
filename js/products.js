(() => {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const search = document.getElementById("productSearch");
  const sort = document.getElementById("productSort");
  const count = document.getElementById("productCount");
  const navbarSearch = document.querySelector(".search-bar input");
  const categoryButtons = [...document.querySelectorAll(".category-btn")];
  let category = "all";
  const products = [...SHOPCX_PRODUCTS];

  function filtered() {
    const q = (search?.value || "").trim().toLowerCase();
    const result = products.filter(p => {
      const catMatch = category === "all" || p.category.toLowerCase() === category;
      const haystack = [p.name, p.category, p.description, p.tag].join(" ").toLowerCase();
      return catMatch && haystack.includes(q);
    });
    if (sort?.value === "low") result.sort((a, b) => a.price - b.price);
    else if (sort?.value === "high") result.sort((a, b) => b.price - a.price);
    else if (sort?.value === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }

  function card(p) {
    const discount = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const stars = "★".repeat(Math.round(p.rating)) + "☆".repeat(5 - Math.round(p.rating));
    return `<article class="listing-card">
      <div class="listing-image" data-view="${p.id}" role="link" tabindex="0" aria-label="View ${shopCxEscape(p.name)}">
        <span class="listing-tag">${shopCxEscape(p.tag || "FEATURED")}</span>
        ${discount ? `<span class="listing-discount">${discount}% OFF</span>` : ""}
        <img src="${shopCxEscape(p.images?.[0] || "")}" alt="${shopCxEscape(p.name)}" loading="lazy" decoding="async">
      </div>
      <div class="listing-info">
        <span class="listing-category">${shopCxEscape(p.category)}</span>
        <h3>${shopCxEscape(p.name)}</h3>
        <div class="listing-rating" aria-label="${p.rating} out of 5 stars">${stars}<small>${Number(p.rating).toFixed(1)} (${p.reviews})</small></div>
        <div class="listing-price"><strong>${shopCxFormatPrice(p.price)}</strong>${p.oldPrice > p.price ? `<del>${shopCxFormatPrice(p.oldPrice)}</del>` : ""}</div>
        <div class="listing-actions">
          <button class="listing-add" type="button" data-add="${p.id}"><i class="fa-solid fa-cart-plus"></i> Add To Cart</button>
          <button class="listing-view" type="button" data-view="${p.id}">View Details</button>
        </div>
      </div></article>`;
  }

  function render() {
    const result = filtered();
    if (count) count.textContent = result.length;
    grid.innerHTML = result.length ? result.map(card).join("") :
      `<div class="no-products"><i class="fa-solid fa-box-open"></i><h3>No Products Found</h3><p>Try another search or category.</p><button class="reset-filters" type="button">Clear Filters</button></div>`;
  }

  function syncSearch(value, source) {
    if (search && source !== search) search.value = value;
    if (navbarSearch && source !== navbarSearch) navbarSearch.value = value;
    render();
  }
  search?.addEventListener("input", () => syncSearch(search.value, search));
  navbarSearch?.addEventListener("input", () => syncSearch(navbarSearch.value, navbarSearch));
  sort?.addEventListener("change", render);
  categoryButtons.forEach(btn => btn.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.toggle("active", b === btn));
    category = btn.dataset.category || "all";
    render();
  }));

  grid.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    const view = e.target.closest("[data-view]");
    if (add) {
      const p = products.find(x => x.id === Number(add.dataset.add));
      shopCxAddToCart(p);
      add.classList.add("added");
      add.innerHTML = '<i class="fa-solid fa-check"></i> Added';
      add.disabled = true;
      setTimeout(() => { add.disabled = false; add.classList.remove("added"); add.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Add To Cart'; }, 900);
    } else if (view) location.href = `productdetail.html?id=${encodeURIComponent(view.dataset.view)}`;
    if (e.target.closest(".reset-filters")) {
      category = "all"; search.value = ""; if (navbarSearch) navbarSearch.value = "";
      categoryButtons.forEach(b => b.classList.toggle("active", b.dataset.category === "all"));
      render();
    }
  });
  grid.addEventListener("keydown", e => {
    const target = e.target.closest(".listing-image[data-view]");
    if (target && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault(); location.href = `productdetail.html?id=${encodeURIComponent(target.dataset.view)}`;
    }
  });

  render(); shopCxUpdateCartBadge();
})();
