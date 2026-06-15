/* ============================================================
   FORM — Men's Clothing Store · script.js
   ============================================================ */

'use strict';

/* ============================================================
   PRODUCT DATA
   ============================================================ */
const PRODUCTS = [
  // --- T-SHIRTS ---
  {
    id: 1,
    name: 'Structured Crew Tee',
    category: 'tshirt',
    price: 48,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
  },
  {
    id: 2,
    name: 'Washed Black Tee',
    category: 'tshirt',
    price: 42,
    badge: null,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
  },
  {
    id: 3,
    name: 'Heavyweight Pocket Tee',
    category: 'tshirt',
    price: 54,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80',
  },
  {
    id: 4,
    name: 'Mineral Dye V-Neck',
    category: 'tshirt',
    price: 46,
    badge: null,
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80',
  },
  {
    id: 5,
    name: 'Relaxed Fit Tee',
    category: 'tshirt',
    price: 38,
    badge: null,
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&q=80',
  },
  {
    id: 6,
    name: 'Ribbed Long-Sleeve',
    category: 'tshirt',
    price: 62,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&q=80',
  },
  {
    id: 7,
    name: 'Vintage Stripe Tee',
    category: 'tshirt',
    price: 44,
    badge: null,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
  },
  {
    id: 8,
    name: 'Merino Wool Tee',
    category: 'tshirt',
    price: 89,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
  },
  {
    id: 9,
    name: 'Slim Crew Neck',
    category: 'tshirt',
    price: 40,
    badge: null,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80',
  },
  {
    id: 10,
    name: 'Brushed Cotton Tee',
    category: 'tshirt',
    price: 52,
    badge: null,
    image: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=600&q=80',
  },

  // --- PANTS ---
  {
    id: 11,
    name: 'Slim Chino Trouser',
    category: 'pants',
    price: 98,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
  },
  {
    id: 12,
    name: 'Relaxed Cargo Pant',
    category: 'pants',
    price: 112,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
  },
  {
    id: 13,
    name: 'Straight Leg Denim',
    category: 'pants',
    price: 118,
    badge: null,
    image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600&q=80',
  },
  {
    id: 14,
    name: 'Tapered Linen Pant',
    category: 'pants',
    price: 105,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
  },
  {
    id: 15,
    name: 'Tech Jogger',
    category: 'pants',
    price: 88,
    badge: null,
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80',
  },
  {
    id: 16,
    name: 'Wide Leg Trouser',
    category: 'pants',
    price: 125,
    badge: null,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80',
  },
  {
    id: 17,
    name: 'Slim Suit Trousers',
    category: 'pants',
    price: 145,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=600&q=80',
  },
  {
    id: 18,
    name: 'Washed Twill Chino',
    category: 'pants',
    price: 92,
    badge: null,
    image: 'https://images.unsplash.com/photo-1547243706-7c8e5d087e8c?w=600&q=80',
  },
  {
    id: 19,
    name: 'Stretch Slim Denim',
    category: 'pants',
    price: 108,
    badge: null,
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&q=80',
  },
  {
    id: 20,
    name: 'Pleated Dress Pant',
    category: 'pants',
    price: 132,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=80',
  },
];

/* ============================================================
   STATE
   ============================================================ */
let cart = [];            // [{ product, qty }]
let activeFilter = 'all';

/* ============================================================
   DOM REFS
   ============================================================ */
const $ = id => document.getElementById(id);

const productsGrid  = $('productsGrid');
const cartBtn       = $('cartBtn');
const cartCount     = $('cartCount');
const cartSidebar   = $('cartSidebar');
const cartOverlay   = $('cartOverlay');
const cartClose     = $('cartClose');
const cartItems     = $('cartItems');
const cartEmpty     = $('cartEmpty');
const cartFooter    = $('cartFooter');
const cartTotal     = $('cartTotal');
const cartShopLink  = $('cartShopLink');
const toast         = $('toast');
const navbar        = $('navbar');

/* ============================================================
   RENDER PRODUCTS
   ============================================================ */
function renderProducts(filter = 'all') {
  activeFilter = filter;
  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  productsGrid.innerHTML = filtered.map((p, i) => `
    <article class="product-card" style="animation-delay:${i * 0.04}s">
      <div class="product-img-wrap">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <p class="product-tag">${p.category === 'tshirt' ? 'T-Shirt' : 'Pants'}</p>
        <p class="product-name">${p.name}</p>
        <p class="product-price">$${p.price}.00</p>
        <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
      </div>
    </article>
  `).join('');
}

/* ============================================================
   CART OPERATIONS
   ============================================================ */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.product.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.name} added`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(item => item.product.id === productId);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  if (item.qty === 0) removeFromCart(productId);
  else updateCartUI();
}

function getTotalQty() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getTotalPrice() {
  return cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
}

/* ============================================================
   UPDATE CART UI
   ============================================================ */
function updateCartUI() {
  const total = getTotalQty();

  // Badge
  cartCount.textContent = total;
  cartCount.classList.toggle('visible', total > 0);

  // Empty / items
  const isEmpty = cart.length === 0;
  cartEmpty.style.display = isEmpty ? 'flex' : 'none';
  cartFooter.style.display = isEmpty ? 'none' : 'flex';

  // Render cart items (only non-empty section)
  const existingItems = cartItems.querySelectorAll('.cart-item');
  existingItems.forEach(el => el.remove());

  cart.forEach(({ product, qty }) => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.dataset.id = product.id;
    el.innerHTML = `
      <img class="cart-item-img" src="${product.image}" alt="${product.name}" />
      <div class="cart-item-details">
        <p class="cart-item-name">${product.name}</p>
        <p class="cart-item-price">$${(product.price * qty).toFixed(2)}</p>
        <div class="cart-qty-row">
          <button class="qty-btn" data-action="dec" data-id="${product.id}" aria-label="Decrease">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${product.id}" aria-label="Increase">+</button>
          <button class="remove-btn" data-id="${product.id}" aria-label="Remove">Remove</button>
        </div>
      </div>
    `;
    cartItems.insertBefore(el, cartEmpty);
  });

  // Total
  cartTotal.textContent = `$${getTotalPrice().toFixed(2)}`;
}

/* ============================================================
   CART SIDEBAR OPEN / CLOSE
   ============================================================ */
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ============================================================
   NAVBAR SCROLL EFFECT
   ============================================================ */
function handleNavbarScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}

/* ============================================================
   EVENT DELEGATION
   ============================================================ */

// Product grid: Add to cart
productsGrid.addEventListener('click', e => {
  const btn = e.target.closest('.add-to-cart');
  if (!btn) return;
  const id = parseInt(btn.dataset.id, 10);
  addToCart(id);

  // Pulse animation on button
  btn.textContent = '✓ Added';
  btn.style.background = 'rgba(200, 119, 58, 0.15)';
  btn.style.borderColor = 'var(--copper)';
  btn.style.color = 'var(--copper)';
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.style.background = '';
    btn.style.borderColor = '';
    btn.style.color = '';
  }, 1200);
});

// Cart items: qty / remove
cartItems.addEventListener('click', e => {
  const inc = e.target.closest('[data-action="inc"]');
  const dec = e.target.closest('[data-action="dec"]');
  const rem = e.target.closest('.remove-btn');

  if (inc) updateQty(parseInt(inc.dataset.id, 10), +1);
  if (dec) updateQty(parseInt(dec.dataset.id, 10), -1);
  if (rem) removeFromCart(parseInt(rem.dataset.id, 10));
});

// Cart open/close
cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
cartShopLink.addEventListener('click', closeCart);

// Keyboard: ESC to close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCart();
});

// Filter tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderProducts(tab.dataset.filter);
  });
});

// Navbar scroll
window.addEventListener('scroll', handleNavbarScroll, { passive: true });

/* ============================================================
   INIT
   ============================================================ */
renderProducts('all');
handleNavbarScroll();
