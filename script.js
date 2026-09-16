/* ---------------- Product data ---------------- */
const PRODUCTS = [
  {id:1, name:"Wireless Over-Ear Headphones with Active Noise Cancelling", cat:"Electronics", price:59.99, rating:4.4, reviews:12480, img:"https://placehold.co/300x220/d8e2e8/555?text=Headphones"},
  {id:2, name:"27-inch 4K UHD Monitor, HDR, USB-C", cat:"Electronics", price:249.00, rating:4.6, reviews:3021, img:"https://placehold.co/300x220/d8e2e8/555?text=Monitor"},
  {id:3, name:"Portable Bluetooth Speaker, Waterproof", cat:"Electronics", price:34.50, rating:4.3, reviews:8790, img:"https://placehold.co/300x220/d8e2e8/555?text=Speaker"},
  {id:4, name:"Mechanical Keyboard, RGB Backlit, Hot-Swappable", cat:"Electronics", price:72.99, rating:4.5, reviews:2140, img:"https://placehold.co/300x220/d8e2e8/555?text=Keyboard"},
  {id:5, name:"Non-Stick Ceramic Cookware Set, 10-Piece", cat:"Home", price:89.99, rating:4.7, reviews:5310, img:"https://placehold.co/300x220/e8e2d8/555?text=Cookware"},
  {id:6, name:"Memory Foam Pillow, Cooling Gel, Set of 2", cat:"Home", price:29.99, rating:4.2, reviews:9012, img:"https://placehold.co/300x220/e8e2d8/555?text=Pillow"},
  {id:7, name:"Robot Vacuum Cleaner with App Control", cat:"Home", price:179.00, rating:4.1, reviews:4489, img:"https://placehold.co/300x220/e8e2d8/555?text=Vacuum"},
  {id:8, name:"6-Slice Countertop Convection Oven", cat:"Home", price:99.50, rating:4.4, reviews:2765, img:"https://placehold.co/300x220/e8e2d8/555?text=Oven"},
  {id:9, name:"Men's Slim Fit Cotton T-Shirt, 3-Pack", cat:"Fashion", price:19.99, rating:4.3, reviews:6321, img:"https://placehold.co/300x220/f0e6da/555?text=T-Shirt"},
  {id:10, name:"Women's Running Shoes, Lightweight Mesh", cat:"Fashion", price:54.99, rating:4.5, reviews:7654, img:"https://placehold.co/300x220/f0e6da/555?text=Shoes"},
  {id:11, name:"Classic Leather Belt, Reversible", cat:"Fashion", price:22.00, rating:4.2, reviews:1893, img:"https://placehold.co/300x220/f0e6da/555?text=Belt"},
  {id:12, name:"Unisex Wool-Blend Winter Coat", cat:"Fashion", price:87.00, rating:4.6, reviews:2210, img:"https://placehold.co/300x220/f0e6da/555?text=Coat"},
  {id:13, name:"Atomic Habits: An Easy & Proven Way to Build Good Habits", cat:"Books", price:14.99, rating:4.8, reviews:45210, img:"https://placehold.co/300x220/e8dede/555?text=Book"},
  {id:14, name:"The Silent Orbit: A Sci-Fi Novel", cat:"Books", price:11.49, rating:4.4, reviews:3021, img:"https://placehold.co/300x220/e8dede/555?text=Book"},
  {id:15, name:"Kids' Illustrated Encyclopedia of Animals", cat:"Books", price:16.99, rating:4.7, reviews:1587, img:"https://placehold.co/300x220/e8dede/555?text=Book"},
  {id:16, name:"Cold Brew Coffee Beans, Dark Roast, 2 lb", cat:"Grocery", price:17.25, rating:4.6, reviews:9987, img:"https://placehold.co/300x220/e2ded2/555?text=Coffee"},
  {id:17, name:"Organic Extra Virgin Olive Oil, 1L", cat:"Grocery", price:13.99, rating:4.5, reviews:2654, img:"https://placehold.co/300x220/e2ded2/555?text=Olive+Oil"},
  {id:18, name:"Mixed Nuts, Roasted & Salted, 32 oz", cat:"Grocery", price:12.49, rating:4.4, reviews:5321, img:"https://placehold.co/300x220/e2ded2/555?text=Nuts"},
  {id:19, name:"Adjustable Dumbbell Set, 5-25 lbs", cat:"Sports", price:129.99, rating:4.5, reviews:3120, img:"https://placehold.co/300x220/e2e8da/555?text=Dumbbells"},
  {id:20, name:"Yoga Mat, Extra Thick Non-Slip", cat:"Sports", price:24.99, rating:4.6, reviews:8890, img:"https://placehold.co/300x220/e2e8da/555?text=Yoga+Mat"},
  {id:21, name:"2-Person Camping Tent, Waterproof", cat:"Sports", price:69.00, rating:4.3, reviews:1980, img:"https://placehold.co/300x220/e2e8da/555?text=Tent"},
  {id:22, name:"Building Blocks Creative Set, 500 Pieces", cat:"Toys", price:32.99, rating:4.7, reviews:4210, img:"https://placehold.co/300x220/ded8e8/555?text=Blocks"},
  {id:23, name:"Remote Control Race Car, High Speed", cat:"Toys", price:39.99, rating:4.2, reviews:1765, img:"https://placehold.co/300x220/ded8e8/555?text=RC+Car"},
  {id:24, name:"Board Game Night Bundle: 3 Classic Games", cat:"Toys", price:28.50, rating:4.5, reviews:2987, img:"https://placehold.co/300x220/ded8e8/555?text=Board+Games"}
];

let activeCategory = "All";
let cart = {}; // id -> qty

/* ---------------- Rendering ---------------- */
function starString(rating){
  const full = Math.round(rating);
  return "★★★★★".slice(0,full) + "☆☆☆☆☆".slice(0, 5-full);
}

function renderChips(){
  const cats = ["All", ...new Set(PRODUCTS.map(p=>p.cat))];
  const chips = document.getElementById('chips');
  chips.innerHTML = cats.map(c =>
    `<button class="chip ${c===activeCategory?'active':''}" onclick="filterCategory('${c}')">${c}</button>`
  ).join('');
}

function filterCategory(cat){
  activeCategory = cat;
  document.getElementById('searchInput').value = document.getElementById('searchInput').value; // keep search term
  renderProducts();
  window.scrollTo({top: document.querySelector('main').offsetTop - 20, behavior:'smooth'});
}

function resetView(){
  activeCategory = "All";
  document.getElementById('searchInput').value = "";
  renderProducts();
  window.scrollTo({top:0, behavior:'smooth'});
}

function getFilteredProducts(){
  const term = document.getElementById('searchInput').value.trim().toLowerCase();
  let list = PRODUCTS.filter(p => {
    const matchesCat = activeCategory === "All" || p.cat === activeCategory;
    const matchesTerm = !term || p.name.toLowerCase().includes(term) || p.cat.toLowerCase().includes(term);
    return matchesCat && matchesTerm;
  });
  const sort = document.getElementById('sortSelect').value;
  if(sort === "price-asc") list = list.slice().sort((a,b)=>a.price-b.price);
  if(sort === "price-desc") list = list.slice().sort((a,b)=>b.price-a.price);
  if(sort === "rating") list = list.slice().sort((a,b)=>b.rating-a.rating);
  return list;
}

function renderProducts(){
  renderChips();
  const term = document.getElementById('searchInput').value.trim();
  const list = getFilteredProducts();
  const grid = document.getElementById('productGrid');
  const title = document.getElementById('resultsTitle');
  const count = document.getElementById('resultCount');

  title.textContent = term ? `Results for "${term}"` : (activeCategory === "All" ? "All Products" : activeCategory);
  count.textContent = list.length ? `${list.length} result${list.length!==1?'s':''}` : "";

  if(list.length === 0){
    grid.innerHTML = `<div class="no-results">
      <h3>No results found</h3>
      <p>Try checking your spelling or use more general terms.</p>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="card">
      <img src="${p.img}" alt="${p.name}">
      <div class="title">${p.name}</div>
      <div class="rating">
        <span class="stars">${starString(p.rating)}</span>
        <span>${p.reviews.toLocaleString()}</span>
      </div>
      <div class="price"><sup>£</sup>${p.price.toFixed(2)}</div>
      <div class="prime">FREE delivery · Prime eligible</div>
      <div class="spacer"></div>
      <div class="btn-row">
        <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
        <button class="btn buy-now" onclick="buyNow(${p.id})">Buy Now</button>
      </div>
    </div>
  `).join('');
}

/* ---------------- Cart logic ---------------- */
function addToCart(id, silent){
  cart[id] = (cart[id]||0) + 1;
  updateCartCount();
  if(!silent) showToast("Added to Cart");
  renderDrawer();
}

function buyNow(id){
  cart[id] = (cart[id]||0) + 1;
  updateCartCount();
  renderDrawer();
  openCart();
  // Jump straight to a simulated checkout for a "Buy Now" flow
  setTimeout(()=>checkout(true), 150);
}

function changeQty(id, delta){
  if(!cart[id]) return;
  cart[id] += delta;
  if(cart[id] <= 0) delete cart[id];
  updateCartCount();
  renderDrawer();
}

function removeFromCart(id){
  delete cart[id];
  updateCartCount();
  renderDrawer();
}

function updateCartCount(){
  const total = Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById('cartCount').textContent = total;
}

function cartTotal(){
  return Object.entries(cart).reduce((sum,[id,qty])=>{
    const p = PRODUCTS.find(pr=>pr.id==id);
    return sum + (p ? p.price*qty : 0);
  },0);
}

function renderDrawer(){
  const itemsEl = document.getElementById('drawerItems');
  const footerEl = document.getElementById('drawerFooter');
  const entries = Object.entries(cart);

  if(entries.length === 0){
    itemsEl.innerHTML = `<div class="drawer-empty">Your cart is empty.<br>Find something you love below.</div>`;
    footerEl.innerHTML = "";
    return;
  }

  itemsEl.innerHTML = entries.map(([id, qty]) => {
    const p = PRODUCTS.find(pr=>pr.id==id);
    if(!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.img}" alt="${p.name}">
        <div class="info">
          <div class="name">${p.name}</div>
          <div class="price">£${p.price.toFixed(2)}</div>
          <div class="qty-row">
            <button onclick="changeQty(${p.id},-1)">−</button>
            <span>${qty}</span>
            <button onclick="changeQty(${p.id},1)">+</button>
            <button class="remove" onclick="removeFromCart(${p.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  footerEl.innerHTML = `
    <div class="subtotal"><span>Subtotal</span><b>£${cartTotal().toFixed(2)}</b></div>
    <button class="checkout-btn" onclick="checkout(false)">Proceed to Checkout</button>
  `;
}

function checkout(fromBuyNow){
  if(Object.keys(cart).length === 0) return;
  const orderId = "SM-" + Math.floor(100000 + Math.random()*900000);
  const itemsEl = document.getElementById('drawerItems');
  const footerEl = document.getElementById('drawerFooter');
  document.querySelector('.drawer-header h2').textContent = "Order Confirmed";

  itemsEl.innerHTML = `
    <div class="confirm-box">
      <div class="check">✓</div>
      <h3>Thank you for your order!</h3>
      <p>Your order has been placed successfully and will be shipped soon.</p>
      <div class="order-id">Order ID: ${orderId}</div>
      <button class="continue-btn" onclick="finishCheckout()">Continue Shopping</button>
    </div>
  `;
  footerEl.innerHTML = "";
}

function finishCheckout(){
  cart = {};
  updateCartCount();
  document.querySelector('.drawer-header h2').textContent = "Cart";
  renderDrawer();
  closeCart();
}

function openCart(){
  document.getElementById('drawer').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}
function closeCart(){
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 1800);
}

/* ---------------- Init ---------------- */
renderChips();
renderProducts();
renderDrawer();
