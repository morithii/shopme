// CloudFront serves /images/* from the private product images bucket.
const PRODUCTS = [
  {id:1, name:"Wireless Over-Ear Headphones with Active Noise Cancelling", cat:"Electronics", price:59.99, rating:4.4, reviews:12480, img:"/images/headphones.jpg"},
  {id:2, name:"27-inch 4K UHD Monitor, HDR, USB-C", cat:"Electronics", price:249.00, rating:4.6, reviews:3021, img:"/images/monitor.jpg"},
  {id:3, name:"Portable Bluetooth Speaker, Waterproof", cat:"Electronics", price:34.50, rating:4.3, reviews:8790, img:"/images/speaker.jpg"},
  {id:4, name:"Mechanical Keyboard, RGB Backlit, Hot-Swappable", cat:"Electronics", price:72.99, rating:4.5, reviews:2140, img:"/images/keyboard.jpg"},
  {id:5, name:"Non-Stick Ceramic Cookware Set, 10-Piece", cat:"Home", price:89.99, rating:4.7, reviews:5310, img:"/images/cookware.jpg"},
  {id:6, name:"Memory Foam Pillow, Cooling Gel, Set of 2", cat:"Home", price:29.99, rating:4.2, reviews:9012, img:"/images/pillow.jpg"},
  {id:7, name:"Robot Vacuum Cleaner with App Control", cat:"Home", price:179.00, rating:4.1, reviews:4489, img:"/images/vacuum.jpg"},
  {id:8, name:"6-Slice Countertop Convection Oven", cat:"Home", price:99.50, rating:4.4, reviews:2765, img:"/images/oven.jpg"},
  {id:9, name:"Men's Slim Fit Cotton T-Shirt, 3-Pack", cat:"Fashion", price:19.99, rating:4.3, reviews:6321, img:"/images/t-shirt.jpg"},
  {id:10, name:"Women's Running Shoes, Lightweight Mesh", cat:"Fashion", price:54.99, rating:4.5, reviews:7654, img:"/images/shoes.jpg"},
  {id:11, name:"Classic Leather Belt, Reversible", cat:"Fashion", price:22.00, rating:4.2, reviews:1893, img:"/images/belt.jpg"},
  {id:12, name:"Unisex Wool-Blend Winter Coat", cat:"Fashion", price:87.00, rating:4.6, reviews:2210, img:"/images/coat.jpg"},
  {id:13, name:"Atomic Habits: An Easy & Proven Way to Build Good Habits", cat:"Books", price:14.99, rating:4.8, reviews:45210, img:"/images/atomic-habits.jpg"},
  {id:14, name:"The Silent Orbit: A Sci-Fi Novel", cat:"Books", price:11.49, rating:4.4, reviews:3021, img:"/images/silent-orbit.jpg"},
  {id:15, name:"Kids' Illustrated Encyclopedia of Animals", cat:"Books", price:16.99, rating:4.7, reviews:1587, img:"/images/animal-encyclopedia.jpg"},
  {id:16, name:"Cold Brew Coffee Beans, Dark Roast, 2 lb", cat:"Grocery", price:17.25, rating:4.6, reviews:9987, img:"/images/coffee.jpg"},
  {id:17, name:"Organic Extra Virgin Olive Oil, 1L", cat:"Grocery", price:13.99, rating:4.5, reviews:2654, img:"/images/olive-oil.jpg"},
  {id:18, name:"Mixed Nuts, Roasted & Salted, 32 oz", cat:"Grocery", price:12.49, rating:4.4, reviews:5321, img:"/images/nuts.jpg"},
  {id:19, name:"Adjustable Dumbbell Set, 5-25 lbs", cat:"Sports", price:129.99, rating:4.5, reviews:3120, img:"/images/dumbbells.jpg"},
  {id:20, name:"Yoga Mat, Extra Thick Non-Slip", cat:"Sports", price:24.99, rating:4.6, reviews:8890, img:"/images/yoga-mat.jpg"},
  {id:21, name:"2-Person Camping Tent, Waterproof", cat:"Sports", price:69.00, rating:4.3, reviews:1980, img:"/images/tent.jpg"},
  {id:22, name:"Building Blocks Creative Set, 500 Pieces", cat:"Toys", price:32.99, rating:4.7, reviews:4210, img:"/images/blocks.jpg"},
  {id:23, name:"Remote Control Race Car, High Speed", cat:"Toys", price:39.99, rating:4.2, reviews:1765, img:"/images/rc-car.jpg"},
  {id:24, name:"Board Game Night Bundle: 3 Classic Games", cat:"Toys", price:28.50, rating:4.5, reviews:2987, img:"/images/board-games.jpg"}
];

let activeCategory = "All";
let cart = {};
let previousFocus;
let toastTimer;

function starString(rating) {
  const full = Math.round(rating);
  return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
}

function renderChips() {
  const categories = ["All", ...new Set(PRODUCTS.map(p => p.cat))];
  document.getElementById("chips").innerHTML = categories.map(category => `
    <button
      class="chip ${category === activeCategory ? "active" : ""}"
      onclick="filterCategory('${category}')">
      ${category}
    </button>
  `).join("");
}

function filterCategory(category) {
  activeCategory = category;
  document.getElementById("categorySelect").value = category;
  renderProducts();
  window.scrollTo({
    top: document.querySelector("main").offsetTop - 20,
    behavior: "smooth"
  });
}

function resetView() {
  activeCategory = "All";
  document.getElementById("categorySelect").value = "All";
  document.getElementById("searchInput").value = "";
  renderProducts();
  window.scrollTo({top: 0, behavior: "smooth"});
}

function getFilteredProducts() {
  const term = document.getElementById("searchInput").value.trim().toLowerCase();

  let list = PRODUCTS.filter(product => {
    const matchesCategory =
      activeCategory === "All" || product.cat === activeCategory;

    const matchesTerm =
      !term ||
      product.name.toLowerCase().includes(term) ||
      product.cat.toLowerCase().includes(term);

    return matchesCategory && matchesTerm;
  });

  const sort = document.getElementById("sortSelect").value;

  if (sort === "price-asc") {
    list = list.slice().sort((a, b) => a.price - b.price);
  }
  if (sort === "price-desc") {
    list = list.slice().sort((a, b) => b.price - a.price);
  }
  if (sort === "rating") {
    list = list.slice().sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderProducts() {
  renderChips();

  const term = document.getElementById("searchInput").value.trim();
  const list = getFilteredProducts();
  const grid = document.getElementById("productGrid");

  document.getElementById("resultsTitle").textContent = term
    ? `Results for "${term}"`
    : activeCategory === "All" ? "All Products" : activeCategory;

  document.getElementById("resultCount").textContent =
    `${list.length} result${list.length !== 1 ? "s" : ""}`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <h3>No results found</h3>
        <p>Try checking your spelling or use more general terms.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(product => `
    <div class="card">
      <img
        src="${product.img}"
        alt="${product.name}"
        loading="lazy"
        width="480"
        height="400">
      <div class="product-category">
        ${product.cat} · Shopme collection
      </div>
      <div class="title">${product.name}</div>
      <div class="rating">
        <span class="stars">${starString(product.rating)}</span>
        <span>
          ${product.rating}
          <span class="review-count">
            (${product.reviews.toLocaleString()})
          </span>
        </span>
      </div>
      <div class="price"><sup>£</sup>${product.price.toFixed(2)}</div>
      <div class="prime">A little upgrade, picked for you</div>
      <div class="spacer"></div>
      <div class="btn-row">
        <button class="btn" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
        <button class="btn buy-now" onclick="buyNow(${product.id})">
          Buy Now
        </button>
      </div>
    </div>
  `).join("");
}

function addToCart(id, silent) {
  cart[id] = (cart[id] || 0) + 1;
  updateCartCount();
  renderDrawer();

  if (!silent) {
    showToast("Added to Cart");
    openCart();
  }
}

function buyNow(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCartCount();
  openCart();
  checkout();
}

function changeQty(id, delta) {
  if (!cart[id]) return;

  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];

  updateCartCount();
  renderDrawer();
}

function removeFromCart(id) {
  delete cart[id];
  updateCartCount();
  renderDrawer();
}

function updateCartCount() {
  document.getElementById("cartCount").textContent =
    Object.values(cart).reduce((total, quantity) => total + quantity, 0);
}

function cartTotal() {
  return Object.entries(cart).reduce((total, [id, quantity]) => {
    const product = PRODUCTS.find(p => p.id === Number(id));
    return total + (product ? product.price * quantity : 0);
  }, 0);
}

function renderDrawer() {
  const items = document.getElementById("drawerItems");
  const footer = document.getElementById("drawerFooter");
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    items.innerHTML = `
      <div class="drawer-empty">
        Your cart is empty.<br>Find something you love below.
      </div>
    `;
    footer.innerHTML = "";
    return;
  }

  items.innerHTML = entries.map(([id, quantity]) => {
    const product = PRODUCTS.find(p => p.id === Number(id));
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.img}" alt="${product.name}">
        <div class="info">
          <div class="name">${product.name}</div>
          <div class="price">£${product.price.toFixed(2)}</div>
          <div class="qty-row">
            <button
              aria-label="Decrease quantity"
              onclick="changeQty(${product.id}, -1)">−</button>
            <span>${quantity}</span>
            <button
              aria-label="Increase quantity"
              onclick="changeQty(${product.id}, 1)">+</button>
            <button
              class="remove"
              onclick="removeFromCart(${product.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  footer.innerHTML = `
    <div class="subtotal">
      <span>Subtotal</span><b>£${cartTotal().toFixed(2)}</b>
    </div>
    <button class="checkout-btn" onclick="checkout()">
      Proceed to Checkout
    </button>
  `;
}

function checkout() {
  if (Object.keys(cart).length === 0) return;

  const orderId = "SM-" + Math.floor(100000 + Math.random() * 900000);
  document.querySelector(".drawer-header h2").textContent = "Order Confirmed";

  document.getElementById("drawerItems").innerHTML = `
    <div class="confirm-box">
      <div class="check">✓</div>
      <h3>Thank you for your order!</h3>
      <p>
        This is a demo order. No payment has been taken
        and no items will be shipped.
      </p>
      <div class="order-id">Order ID: ${orderId}</div>
      <button class="continue-btn" onclick="finishCheckout()">
        Continue Shopping
      </button>
    </div>
  `;

  document.getElementById("drawerFooter").innerHTML = "";
  cart = {};
  updateCartCount();
}

function finishCheckout() {
  document.querySelector(".drawer-header h2").textContent = "Cart";
  renderDrawer();
  closeCart();
}

function openCart() {
  previousFocus = document.activeElement;
  document.querySelector(".drawer-header h2").textContent = "Cart";
  renderDrawer();

  const drawer = document.getElementById("drawer");
  drawer.setAttribute("aria-hidden", "false");
  drawer.classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
  document.querySelector(".drawer-header button").focus();
}

function closeCart() {
  document.body.style.overflow = "";

  const drawer = document.getElementById("drawer");
  drawer.setAttribute("aria-hidden", "true");
  drawer.classList.remove("open");
  document.getElementById("overlay").classList.remove("open");

  if (previousFocus) previousFocus.focus();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

document.addEventListener("keydown", event => {
  const drawer = document.getElementById("drawer");
  if (!drawer.classList.contains("open")) return;

  if (event.key === "Escape") closeCart();

  if (event.key === "Tab") {
    const controls = [
      ...drawer.querySelectorAll("button, a, input, select")
    ];
    const first = controls[0];
    const last = controls[controls.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

renderProducts();
renderDrawer();
