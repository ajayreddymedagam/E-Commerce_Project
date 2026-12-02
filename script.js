// SmartShop Frontend E-Commerce Script

const PRODUCTS = [
  {
    id: 1,
    name: "SwarPulse ANC Wireless Headphones",
    category: "Electronics",
    price: 3499,
    rating: 4.9,
    smartPick: true,
    badge: "Smart Pick",
    color: "#2563eb",
    icon: "headphones",
    description: "Active noise cancellation, 36-hour battery life, and deep bass tuned for work and travel."
  },
  {
    id: 2,
    name: "VayuFit AMOLED Smart Watch",
    category: "Electronics",
    price: 4999,
    rating: 4.7,
    smartPick: true,
    badge: "Top Rated",
    color: "#0f766e",
    icon: "watch",
    description: "AMOLED fitness tracker with SpO2, heart-rate monitoring, Bluetooth calling, and 7-day battery."
  },
  {
    id: 3,
    name: "JyotiDesk LED Study Lamp",
    category: "Home",
    price: 1299,
    rating: 4.8,
    smartPick: true,
    badge: "Best Value",
    color: "#d97706",
    icon: "lamp",
    description: "Adjustable warm-to-cool brightness with eye-care diffuser and built-in USB-C charging port."
  },
  {
    id: 4,
    name: "KhadiCraft Nehru Linen Jacket",
    category: "Fashion",
    price: 2499,
    rating: 4.6,
    smartPick: false,
    badge: "Trending",
    color: "#334155",
    icon: "jacket",
    description: "Breathable handloom-style linen blend tailored for festive occasions and everyday smart wear."
  },
  {
    id: 5,
    name: "DesiStride Running Sneakers",
    category: "Fashion",
    price: 2799,
    rating: 4.8,
    smartPick: true,
    badge: "Smart Pick",
    color: "#dc2626",
    icon: "shoe",
    description: "Lightweight responsive foam midsole with breathable mesh built for Indian roads and tracks."
  },
  {
    id: 6,
    name: "ChaiCraft Electric Kettle",
    category: "Home",
    price: 1499,
    rating: 4.7,
    smartPick: false,
    badge: "Popular",
    color: "#7c3aed",
    icon: "kettle",
    description: "Fast-boil stainless steel kettle with auto shut-off for morning masala chai and filter coffee."
  },
  {
    id: 7,
    name: "TezCharge 3-in-1 Magnetic Stand",
    category: "Accessories",
    price: 1899,
    rating: 4.5,
    smartPick: false,
    badge: "Compact",
    color: "#0284c7",
    icon: "charger",
    description: "Foldable fast-charging magnetic stand for smartphone, earbuds, and smartwatch on one cable."
  },
  {
    id: 8,
    name: "YatraTech Laptop Backpack",
    category: "Accessories",
    price: 2199,
    rating: 4.9,
    smartPick: true,
    badge: "Smart Pick",
    color: "#059669",
    icon: "bag",
    description: "Water-resistant 16-inch padded laptop backpack with anti-theft pocket and rain cover."
  },
  {
    id: 9,
    name: "DhvaniMini Pocket Speaker",
    category: "Electronics",
    price: 999,
    rating: 4.4,
    smartPick: false,
    badge: "Budget Pick",
    color: "#ea580c",
    icon: "speaker",
    description: "Splash-proof IP67 portable Bluetooth speaker with crisp vocals and 12-hour playtime."
  },
  {
    id: 10,
    name: "ShudhAir HEPA Room Purifier",
    category: "Home",
    price: 8999,
    rating: 4.6,
    smartPick: false,
    badge: "AQI Guard",
    color: "#0891b2",
    icon: "purifier",
    description: "True HEPA H13 filtration with whisper-quiet night mode for PM2.5 protection at home."
  }
];

// Simple SVG illustrations so every product renders crisply offline
function getProductSVG(icon, color, size = 86) {
  const shapes = {
    headphones: `<path d="M16 36v-8a16 16 0 0 1 32 0v8" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/><rect x="10" y="34" width="10" height="18" rx="5" fill="${color}"/><rect x="44" y="34" width="10" height="18" rx="5" fill="${color}"/>`,
    watch: `<rect x="24" y="8" width="16" height="10" rx="3" fill="${color}" opacity="0.65"/><rect x="24" y="46" width="16" height="10" rx="3" fill="${color}" opacity="0.65"/><rect x="17" y="16" width="30" height="32" rx="8" fill="${color}"/><circle cx="32" cy="32" r="9" fill="#fff"/><path d="M32 27v5l3 3" stroke="${color}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
    lamp: `<path d="M22 14h20l6 16H16l6-16z" fill="${color}"/><rect x="30" y="30" width="4" height="18" fill="${color}" opacity="0.75"/><rect x="20" y="48" width="24" height="5" rx="2.5" fill="${color}"/>`,
    jacket: `<path d="M22 12l10 6 10-6 10 10-6 8-4-3v25H22V27l-4 3-6-8 10-10z" fill="${color}"/><line x1="32" y1="18" x2="32" y2="52" stroke="#fff" stroke-width="2.5"/>`,
    shoe: `<path d="M10 40c6 0 10-12 16-14l8 8c5 3 12 3 20 5 2 1 2 7-2 7H12c-3 0-4-6-2-6z" fill="${color}"/><rect x="10" y="46" width="45" height="4" rx="2" fill="${color}" opacity="0.5"/>`,
    kettle: `<path d="M20 20h20l4 28H16l4-28z" fill="${color}"/><path d="M40 24c8 0 10 12 2 16" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/><path d="M18 32L8 24" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/><rect x="24" y="14" width="12" height="4" rx="2" fill="${color}" opacity="0.7"/>`,
    charger: `<rect x="20" y="14" width="24" height="34" rx="6" fill="${color}"/><path d="M33 22l-5 9h5l-2 9 7-10h-5l2-8z" fill="#fff"/><rect x="16" y="50" width="32" height="5" rx="2.5" fill="${color}" opacity="0.65"/>`,
    bag: `<rect x="16" y="18" width="32" height="34" rx="8" fill="${color}"/><path d="M24 18v-4a8 8 0 0 1 16 0v4" fill="none" stroke="${color}" stroke-width="3.5"/><rect x="22" y="30" width="20" height="12" rx="3" fill="#fff" opacity="0.88"/>`,
    speaker: `<rect x="18" y="12" width="28" height="40" rx="8" fill="${color}"/><circle cx="32" cy="24" r="4" fill="#fff"/><circle cx="32" cy="39" r="8" fill="#fff" opacity="0.9"/><circle cx="32" cy="39" r="3" fill="${color}"/>`,
    purifier: `<rect x="18" y="12" width="28" height="40" rx="10" fill="${color}"/><line x1="25" y1="22" x2="39" y2="22" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><line x1="25" y1="29" x2="39" y2="29" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="41" r="4" fill="#fff"/>`
  };

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
      ${shapes[icon] || shapes.headphones}
    </svg>
  `;
}

// Application State
const MAX_BUDGET = 10000;

const state = {
  category: "All",
  search: "",
  maxBudget: MAX_BUDGET,
  sort: "featured",
  smartPicksOnly: false,
  wishlistOnly: false,
  promoApplied: false,
  cart: JSON.parse(localStorage.getItem("smartshop_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("smartshop_wishlist") || "[]")
};

// DOM References
const productGrid = document.getElementById("productGrid");
const resultsCount = document.getElementById("resultsCount");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const searchInput = document.getElementById("searchInput");
const categoryTabs = document.getElementById("categoryTabs");
const budgetRange = document.getElementById("budgetRange");
const budgetValue = document.getElementById("budgetValue");
const sortSelect = document.getElementById("sortSelect");
const smartPickBtn = document.getElementById("smartPickBtn");
const wishlistFilterBtn = document.getElementById("wishlistFilterBtn");
const wishlistCount = document.getElementById("wishlistCount");
const cartCount = document.getElementById("cartCount");

const productModal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

const cartDrawer = document.getElementById("cartDrawer");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const closeCartBackdrop = document.getElementById("closeCartBackdrop");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const discountRow = document.getElementById("discountRow");
const cartDiscountEl = document.getElementById("cartDiscount");
const cartTotalEl = document.getElementById("cartTotal");
const promoForm = document.getElementById("promoForm");
const promoInput = document.getElementById("promoInput");
const promoMessage = document.getElementById("promoMessage");
const checkoutBtn = document.getElementById("checkoutBtn");

const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");
const orderSuccess = document.getElementById("orderSuccess");
const orderSummaryText = document.getElementById("orderSummaryText");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function formatINR(amount, showDecimals = false) {
  return `₹${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0
  })}`;
}

function formatPrice(amount) {
  return formatINR(amount, true);
}

function saveState() {
  localStorage.setItem("smartshop_cart", JSON.stringify(state.cart));
  localStorage.setItem("smartshop_wishlist", JSON.stringify(state.wishlist));
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2200);
}

// Filtering & Sorting
function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    const matchCategory = state.category === "All" || product.category === state.category;
    const matchBudget = product.price <= state.maxBudget;
    const matchSmart = !state.smartPicksOnly || product.smartPick;
    const matchWishlist = !state.wishlistOnly || state.wishlist.includes(product.id);
    const matchSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    return matchCategory && matchBudget && matchSmart && matchWishlist && matchSearch;
  });

  if (state.sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

function hasActiveFilters() {
  return (
    state.category !== "All" ||
    state.search.trim() !== "" ||
    state.maxBudget < MAX_BUDGET ||
    state.sort !== "featured" ||
    state.smartPicksOnly ||
    state.wishlistOnly
  );
}

function renderProducts() {
  const items = getFilteredProducts();
  resultsCount.textContent = `Showing ${items.length} of ${PRODUCTS.length} products`;
  resetFiltersBtn.classList.toggle("hidden", !hasActiveFilters());

  if (items.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <h3>No matching products found</h3>
        <p>Try raising your budget slider or clearing your active filters.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = items
    .map((product) => {
      const saved = state.wishlist.includes(product.id);
      return `
        <article class="product-card">
          <div class="product-media" data-action="view" data-id="${product.id}">
            <span class="product-badge">${product.badge}</span>
            <button
              class="wishlist-btn ${saved ? "saved" : ""}"
              type="button"
              data-action="wishlist"
              data-id="${product.id}"
              aria-label="Toggle wishlist for ${product.name}"
            >
              ${saved ? "♥" : "♡"}
            </button>
            ${getProductSVG(product.icon, product.color)}
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span>${product.category}</span>
              <span class="rating">★ ${product.rating.toFixed(1)}</span>
            </div>
            <h3 class="product-title" data-action="view" data-id="${product.id}">
              ${product.name}
            </h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-footer">
              <span class="price">${formatINR(product.price)}</span>
              <button
                class="btn btn-primary"
                type="button"
                data-action="add"
                data-id="${product.id}"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Wishlist Actions
function toggleWishlist(id) {
  const index = state.wishlist.indexOf(id);
  if (index === -1) {
    state.wishlist.push(id);
    showToast("Saved to wishlist");
  } else {
    state.wishlist.splice(index, 1);
    showToast("Removed from wishlist");
  }
  saveState();
  updateBadges();
  renderProducts();
}

// Cart Actions
function addToCart(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, qty: 1 });
  }

  saveState();
  updateBadges();
  renderCart();
  showToast(`Added "${product.name}" to cart`);
}

function updateCartQty(id, delta) {
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
  }
  saveState();
  updateBadges();
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((entry) => entry.id !== id);
  saveState();
  updateBadges();
  renderCart();
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    return product ? sum + product.price * entry.qty : sum;
  }, 0);

  const discount = state.promoApplied ? subtotal * 0.1 : 0;
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total };
}

function updateBadges() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;
  wishlistCount.textContent = state.wishlist.length;
}

function renderCart() {
  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-state">
        <p>Your cart is empty.</p>
      </div>
    `;
  } else {
    cartItemsEl.innerHTML = state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return "";
        return `
          <div class="cart-item">
            <div class="cart-thumb">${getProductSVG(product.icon, product.color, 36)}</div>
            <div class="cart-item-info">
              <h4>${product.name}</h4>
              <span>${formatINR(product.price)} × ${entry.qty} = ${formatINR(product.price * entry.qty)}</span>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" type="button" data-cart-action="dec" data-id="${product.id}">-</button>
              <span>${entry.qty}</span>
              <button class="qty-btn" type="button" data-cart-action="inc" data-id="${product.id}">+</button>
              <button class="remove-btn" type="button" data-cart-action="remove" data-id="${product.id}" title="Remove">✕</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const { subtotal, discount, total } = calculateTotals();
  cartSubtotalEl.textContent = formatPrice(subtotal);
  cartDiscountEl.textContent = `-${formatPrice(discount)}`;
  discountRow.classList.toggle("hidden", !state.promoApplied || subtotal === 0);
  cartTotalEl.textContent = formatPrice(total);
  checkoutTotal.textContent = formatPrice(total);
  checkoutBtn.disabled = state.cart.length === 0;
}

// Product Quick View
function openProductModal(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  modalBody.innerHTML = `
    <div class="modal-art">${getProductSVG(product.icon, product.color, 120)}</div>
    <div class="modal-info">
      <span class="pill">${product.category} • ★ ${product.rating.toFixed(1)}</span>
      <h2 id="modalTitle">${product.name}</h2>
      <p>${product.description}</p>
      <div class="modal-actions">
        <strong class="price">${formatINR(product.price)}</strong>
        <button class="btn btn-primary" type="button" id="modalAddBtn">Add to Cart</button>
      </div>
    </div>
  `;

  document.getElementById("modalAddBtn").addEventListener("click", () => {
    addToCart(product.id);
    productModal.classList.add("hidden");
  });

  productModal.classList.remove("hidden");
}

function openCart() {
  renderCart();
  cartDrawer.classList.remove("hidden");
}

function closeCart() {
  cartDrawer.classList.add("hidden");
}

function resetFilters() {
  state.category = "All";
  state.search = "";
  state.maxBudget = MAX_BUDGET;
  state.sort = "featured";
  state.smartPicksOnly = false;
  state.wishlistOnly = false;

  searchInput.value = "";
  budgetRange.value = String(MAX_BUDGET);
  budgetValue.textContent = formatINR(MAX_BUDGET);
  sortSelect.value = "featured";
  smartPickBtn.classList.remove("active");
  wishlistFilterBtn.classList.remove("active");

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.category === "All");
  });

  renderProducts();
}

// Event Listeners
productGrid.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  const id = Number(target.dataset.id);
  const action = target.dataset.action;

  if (action === "add") addToCart(id);
  if (action === "wishlist") toggleWishlist(id);
  if (action === "view") openProductModal(id);
});

cartItemsEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-cart-action]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.cartAction;

  if (action === "inc") updateCartQty(id, 1);
  if (action === "dec") updateCartQty(id, -1);
  if (action === "remove") removeFromCart(id);
});

categoryTabs.addEventListener("click", (event) => {
  const tab = event.target.closest(".tab");
  if (!tab) return;

  state.category = tab.dataset.category;
  document.querySelectorAll(".tab").forEach((el) => el.classList.remove("active"));
  tab.classList.add("active");
  renderProducts();
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

budgetRange.addEventListener("input", (event) => {
  state.maxBudget = Number(event.target.value);
  budgetValue.textContent = formatINR(state.maxBudget);
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

smartPickBtn.addEventListener("click", () => {
  state.smartPicksOnly = !state.smartPicksOnly;
  smartPickBtn.classList.toggle("active", state.smartPicksOnly);
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  renderProducts();
});

wishlistFilterBtn.addEventListener("click", () => {
  state.wishlistOnly = !state.wishlistOnly;
  wishlistFilterBtn.classList.toggle("active", state.wishlistOnly);
  renderProducts();
});

resetFiltersBtn.addEventListener("click", resetFilters);

closeModalBtn.addEventListener("click", () => productModal.classList.add("hidden"));
productModal.addEventListener("click", (event) => {
  if (event.target.dataset.close === "modal") {
    productModal.classList.add("hidden");
  }
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
closeCartBackdrop.addEventListener("click", closeCart);

promoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = promoInput.value.trim().toUpperCase();
  if (code === "SMART10") {
    state.promoApplied = true;
    promoMessage.textContent = "SMART10 applied! 10% discount active.";
    promoMessage.className = "promo-message ok";
  } else {
    state.promoApplied = false;
    promoMessage.textContent = "Invalid code. Try SMART10 for 10% off.";
    promoMessage.className = "promo-message err";
  }
  renderCart();
});

checkoutBtn.addEventListener("click", () => {
  if (state.cart.length === 0) return;
  closeCart();
  checkoutForm.classList.remove("hidden");
  orderSuccess.classList.add("hidden");
  checkoutModal.classList.remove("hidden");
});

closeCheckoutBtn.addEventListener("click", () => checkoutModal.classList.add("hidden"));
checkoutModal.addEventListener("click", (event) => {
  if (event.target.dataset.close === "checkout") {
    checkoutModal.classList.add("hidden");
  }
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const { total } = calculateTotals();

  orderSummaryText.textContent = `Dhanyawad, ${name}! Your order total of ${formatPrice(total)} via ${paymentMethod} has been placed.`;
  checkoutForm.classList.add("hidden");
  orderSuccess.classList.remove("hidden");

  state.cart = [];
  state.promoApplied = false;
  promoInput.value = "";
  promoMessage.textContent = "";
  saveState();
  updateBadges();
  renderCart();
  checkoutForm.reset();
});

continueShoppingBtn.addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

// Initialize Page
updateBadges();
renderProducts();
renderCart();
