/* ═══════════════════════════════════════════════════════
   VOGUE VAULT — script.js
   Handles: Products · Cart · Search · Theme · LocalStorage
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ── 1. PRODUCT DATA ────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1,
    name: 'Oversized Linen Shirt',
    category: 'tops',
    price: 2499,
    oldPrice: 3299,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    alt: 'Oversized white linen shirt',
  },
  {
    id: 2,
    name: 'Wide-Leg Trousers',
    category: 'bottoms',
    price: 3199,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
    alt: 'Beige wide-leg trousers',
  },
  {
    id: 3,
    name: 'Cashmere Turtleneck',
    category: 'tops',
    price: 4899,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
    alt: 'Cream cashmere turtleneck',
  },
  {
    id: 4,
    name: 'Trench Coat',
    category: 'outerwear',
    price: 8499,
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80',
    alt: 'Classic beige trench coat',
  },
  {
    id: 5,
    name: 'Slip Midi Dress',
    category: 'dresses',
    price: 3799,
    oldPrice: 4599,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    alt: 'Satin slip midi dress',
  },
  {
    id: 6,
    name: 'Structured Blazer',
    category: 'outerwear',
    price: 5999,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&q=80',
    alt: 'Black structured blazer',
  },
  {
    id: 7,
    name: 'Straight-Cut Jeans',
    category: 'bottoms',
    price: 2799,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80',
    alt: 'Straight-cut indigo jeans',
  },
  {
    id: 8,
    name: 'Leather Belt',
    category: 'accessories',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1624623278313-a930126a11c3?w=600&q=80',
    alt: 'Tan leather belt',
  },
  {
    id: 9,
    name: 'Knit Cardigan',
    category: 'tops',
    price: 3499,
    oldPrice: 4199,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    alt: 'Cream knit cardigan',
  },
  {
    id: 10,
    name: 'Maxi Wrap Dress',
    category: 'dresses',
    price: 4299,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
    alt: 'Floral maxi wrap dress',
  },
  {
    id: 11,
    name: 'Canvas Tote Bag',
    category: 'accessories',
    price: 999,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    alt: 'Natural canvas tote bag',
  },
  {
    id: 12,
    name: 'Wool Peacoat',
    category: 'outerwear',
    price: 9999,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80',
    alt: 'Charcoal wool peacoat',
  },
  { id: 13, name: 'Ribbed Cotton Tank', category: 'tops', price: 1199, oldPrice: 1599, badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=600&q=85', alt: 'Ribbed cotton tank top' },
  { id: 14, name: 'Classic Oxford Shirt', category: 'tops', price: 2199,  badge: 'New', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85', alt: 'Blue Oxford shirt' },
  { id: 15, name: 'Relaxed Knit Polo', category: 'tops', price: 2899,  badge: null, image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=85', alt: 'Knit polo shirt' },
  { id: 16, name: 'Tailored Pleated Pants', category: 'bottoms', price: 3599, oldPrice: 4299, badge: 'Sale', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=85', alt: 'Tailored pleated trousers' },
  { id: 17, name: 'Denim Mini Skirt', category: 'bottoms', price: 2399,  badge: 'New', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=85', alt: 'Denim mini skirt' },
  { id: 18, name: 'Everyday Midi Skirt', category: 'bottoms', price: 2799,  badge: null, image: 'https://images.unsplash.com/photo-1582142306909-195724d33ffc?w=600&q=85', alt: 'Midi skirt' },
  { id: 19, name: 'Cropped Leather Jacket', category: 'outerwear', price: 7999, oldPrice: 9499, badge: 'Sale', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=85', alt: 'Black leather jacket' },
  { id: 20, name: 'Quilted Puffer Jacket', category: 'outerwear', price: 6999,  badge: 'New', image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&q=85', alt: 'Quilted puffer jacket' },
  { id: 21, name: 'Ribbed Knit Midi Dress', category: 'dresses', price: 3999,  badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=85', alt: 'Ribbed knit midi dress' },
  { id: 22, name: 'Evening Column Dress', category: 'dresses', price: 6299,  badge: 'New', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=85', alt: 'Elegant evening dress' },
  { id: 23, name: 'Leather Crossbody Bag', category: 'bags', price: 4599, oldPrice: 5499, badge: 'Sale', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=85', alt: 'Leather crossbody handbag' },
  { id: 24, name: 'Mini Shoulder Bag', category: 'bags', price: 3299,  badge: 'New', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=85', alt: 'Mini shoulder bag' },
  { id: 25, name: 'Everyday Sneakers', category: 'footwear', price: 3899,  badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85', alt: 'Minimal everyday sneakers' },
  { id: 26, name: 'Leather Loafers', category: 'footwear', price: 4999,  badge: 'New', image: 'https://images.unsplash.com/photo-152 shoe?w=600&q=85', alt: 'Leather loafers' },
  { id: 27, name: 'Minimal Strap Sandals', category: 'footwear', price: 2799, oldPrice: 3299, badge: 'Sale', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85', alt: 'Minimal strap sandals' },
  { id: 26, name: 'Leather Loafers', category: 'footwear', price: 4999,  badge: 'New', image: 'https://images.unsplash.com/photo-1614252369475-531bea835eb1?w=600&q=85', alt: 'Leather loafers' },
  { id: 29, name: 'Layered Chain Necklace', category: 'jewellery', price: 1899,  badge: null, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=85', alt: 'Layered chain necklace' },
  { id: 30, name: 'Everyday Watch', category: 'accessories', price: 5299,  badge: null, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=85', alt: 'Classic wristwatch' },
  { id: 31, name: 'Silk Hair Scrunchie Set', category: 'accessories', price: 799,  badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=85', alt: 'Hair accessories' },
  { id: 32, name: 'Daily Glow Skincare Set', category: 'beauty', price: 2499,  badge: 'New', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=85', alt: 'Skincare bottles' },
];

/* ── 2. STATE ───────────────────────────────────────────── */
let cart          = [];
let currentQuery  = '';
let currentCat    = 'all';
let cartOpen      = false;
let currentSort   = 'featured';

/* ── 3. INIT ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  loadCart();
  showSkeletons();
  // Simulate a brief loading delay for skeleton UX
  setTimeout(() => {
    applyFilters();
    hideSkeletons();
  }, 1100);
  updateCartUI();
});

/* ── 4. THEME ───────────────────────────────────────────── */
/**
 * Load saved theme from localStorage and apply it.
 */
function loadTheme() {
  const saved = localStorage.getItem('vv_theme') || 'light';
  applyTheme(saved);
}

/**
 * Toggle between light and dark themes.
 */
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('vv_theme', next);
}

/**
 * Apply a theme and update icon(s).
 * @param {string} theme - 'light' | 'dark'
 */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);

  const isDark = theme === 'dark';
  const iconClass = isDark ? 'bi bi-sun' : 'bi bi-moon-stars';

  // Update both desktop and mobile icons
  ['themeIconDesktop', 'themeIconMobile'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.className = iconClass;
  });
}

/* ── 5. SKELETON LOADER ─────────────────────────────────── */
/**
 * Render skeleton placeholder cards during data load.
 */
function showSkeletons() {
  const grid = document.getElementById('skeletonGrid');
  let html   = '';
  for (let i = 0; i < 8; i++) {
    html += `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="skeleton-card">
          <div class="skeleton-img"></div>
          <div class="skeleton-body">
            <div class="skeleton-line sm"></div>
            <div class="skeleton-line md"></div>
            <div class="skeleton-line lg"></div>
          </div>
        </div>
      </div>`;
  }
  grid.innerHTML = html;
  grid.style.display = '';
}

function hideSkeletons() {
  const skeletonGrid = document.getElementById('skeletonGrid');
  skeletonGrid.style.opacity = '0';
  skeletonGrid.style.transition = 'opacity 0.3s ease';
  setTimeout(() => {
    skeletonGrid.style.display = 'none';
    document.getElementById('productGrid').style.display = '';
  }, 300);
}

/* ── 6. PRODUCT RENDERING ───────────────────────────────── */
/**
 * Render an array of products into the product grid.
 * @param {Array} products
 */
function renderProducts(products) {
  const grid     = document.getElementById('productGrid');
  const noResult = document.getElementById('noResults');

  if (products.length === 0) {
    grid.innerHTML = '';
    noResult.style.display = '';
    document.getElementById('noResultsTerm').textContent = currentQuery;
    return;
  }

  noResult.style.display = 'none';

  grid.innerHTML = products.map(p => {
    const inCart  = cart.find(c => c.id === p.id);
    const addedCls = inCart ? 'added' : '';
    const addedTxt = inCart ? 'Added ✓' : 'Add to Bag';
    const badge   = p.badge
      ? `<span class="product-badge">${p.badge}</span>` : '';
    const oldPrice = p.oldPrice
      ? `<span class="product-price-old">₹${p.oldPrice.toLocaleString('en-IN')}</span>` : '';

    return `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="product-card">
          <div class="product-img-wrap">
            ${badge}
            <img
              src="${p.image}"
              alt="${p.alt}"
              class="product-img"
              loading="lazy"
            />
            <div class="product-overlay">
              <button class="btn-quick-add" onclick="addToCart(${p.id})">
                Quick Add
              </button>
            </div>
          </div>
          <div class="product-body">
            <p class="product-category">${capitalize(p.category)}</p>
            <p class="product-name">${p.name}</p>
            <div class="product-rating" aria-label="Customer rating 4.8 out of 5">
              <span aria-hidden="true">★★★★★</span><small>4.8</small>
            </div>
            <div class="product-footer">
              <div>
                ${oldPrice}
                <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
              </div>
              <button
                class="btn-add-cart ${addedCls}"
                id="addBtn-${p.id}"
                onclick="addToCart(${p.id})"
              >
                ${addedTxt}
              </button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ── 7. SEARCH & FILTER ─────────────────────────────────── */
/**
 * Filter products by the current search query and category.
 */
function filterProducts() {
  const input     = document.getElementById('searchInput');
  const clearBtn  = document.getElementById('searchClear');
  currentQuery    = input.value.trim().toLowerCase();

  clearBtn.style.display = currentQuery ? '' : 'none';

  applyFilters();
}

/**
 * Set the active category chip and re-filter.
 * @param {string} cat
 * @param {HTMLElement} el  - The clicked chip element
 */
function setCategory(cat, el) {
  currentCat = cat;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  applyFilters();
}

/**
 * Apply both search and category filters simultaneously.
 */
function applyFilters() {
  let filtered = PRODUCTS;

  // Category filter
  if (currentCat !== 'all') {
    filtered = filtered.filter(p => p.category === currentCat);
  }

  // Search filter
  if (currentQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(currentQuery) ||
      p.category.toLowerCase().includes(currentQuery)
    );
  }

  if (currentSort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (currentSort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (currentSort === 'newest') filtered = [...filtered].sort((a, b) => b.id - a.id);
  renderProducts(filtered);
}

/**
 * Clear the search input and reset to all products.
 */
function clearSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  currentQuery = '';
  applyFilters();
}


/* Sort the currently filtered collection without losing search/category state. */
function sortProducts(value) {
  currentSort = value;
  applyFilters();
}

/* ── 8. CART LOGIC ──────────────────────────────────────── */
/**
 * Add a product to the cart (or increment quantity if already there).
 * @param {number} id - Product ID
 */
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  updateAddButton(id);
  showToast(`${product.name} added to bag!`);
  animateBadge();
}

/**
 * Update button state on the product card after adding.
 * @param {number} id
 */
function updateAddButton(id) {
  const btn = document.getElementById(`addBtn-${id}`);
  if (!btn) return;
  btn.classList.add('added');
  btn.textContent = 'Added ✓';
}

/**
 * Change the quantity of a cart item.
 * @param {number} id
 * @param {number} delta - +1 or -1
 */
function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCartUI();
}

/**
 * Remove an item entirely from the cart.
 * @param {number} id
 */
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();

  // Reset add-to-cart button if visible in grid
  const btn = document.getElementById(`addBtn-${id}`);
  if (btn) {
    btn.classList.remove('added');
    btn.textContent = 'Add to Bag';
  }
}

/**
 * Clear all items from the cart.
 */
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();

  // Reset all add buttons
  PRODUCTS.forEach(p => {
    const btn = document.getElementById(`addBtn-${p.id}`);
    if (btn) {
      btn.classList.remove('added');
      btn.textContent = 'Add to Bag';
    }
  });
}

/* ── 9. CART UI ─────────────────────────────────────────── */
/**
 * Re-render the cart sidebar and update all counters/totals.
 */
function updateCartUI() {
  const body       = document.getElementById('cartBody');
  const emptyEl    = document.getElementById('cartEmpty');
  const footer     = document.getElementById('cartFooter');
  const totalEl    = document.getElementById('cartTotal');
  const subtotalEl = document.getElementById('cartSubtotal');
  const countEl    = document.getElementById('cartItemCount');

  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
  const totalPrice = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  // Update badge counts
  ['cartBadgeMobile', 'cartBadgeDesktop'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = totalItems;
  });

  countEl.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
  subtotalEl.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
  totalEl.textContent    = `₹${totalPrice.toLocaleString('en-IN')}`;

  if (cart.length === 0) {
    body.innerHTML = '';
    body.appendChild(emptyEl);
    emptyEl.style.display = '';
    footer.style.display  = 'none';
    return;
  }

  footer.style.display = '';

  // Build cart items HTML
  const cartItemsHTML = cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <img src="${item.image}" alt="${item.alt}" class="cart-item-img" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-cat">${capitalize(item.category)}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <div class="d-flex flex-column align-items-end gap-2">
        <span class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    </div>
  `).join('');

  body.innerHTML = cartItemsHTML;
}

/* ── 10. CART SIDEBAR TOGGLE ────────────────────────────── */
/**
 * Open / close the cart sidebar.
 */
function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  cartOpen = !cartOpen;
  sidebar.classList.toggle('open', cartOpen);
  overlay.classList.toggle('active', cartOpen);
  document.body.style.overflow = cartOpen ? 'hidden' : '';
}

/* ── 11. TOAST ──────────────────────────────────────────── */
/**
 * Show a toast notification with a custom message.
 * @param {string} message
 */
function showToast(message) {
  document.getElementById('toastMessage').textContent = message;
  const toastEl = document.getElementById('cartToast');
  if (window.bootstrap?.Toast) {
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2200 });
    toast.show();
  } else {
    toastEl.classList.add('show', 'fallback-toast');
    window.setTimeout(() => toastEl.classList.remove('show', 'fallback-toast'), 2200);
  }
}

function checkoutDemo() {
  if (!cart.length) {
    showToast('Your bag is empty.');
    return;
  }
  showToast('Demo store: checkout integration can be connected here.');
}

/* ── 12. BADGE ANIMATION ────────────────────────────────── */
/**
 * Briefly scale the cart badge for visual feedback.
 */
function animateBadge() {
  ['cartBadgeMobile', 'cartBadgeDesktop'].forEach(id => {
    const badge = document.getElementById(id);
    if (!badge) return;
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 250);
  });
}

/* ── 13. LOCAL STORAGE ──────────────────────────────────── */
/**
 * Persist cart to localStorage.
 */
function saveCart() {
  localStorage.setItem('vv_cart', JSON.stringify(cart));
}

/**
 * Load cart from localStorage on page load.
 */
function loadCart() {
  const stored = localStorage.getItem('vv_cart');
  if (stored) {
    try { cart = JSON.parse(stored); }
    catch { cart = []; }
  }
}

/* ── 14. NAVBAR SCROLL EFFECT ───────────────────────────── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNavbar');
  nav.style.boxShadow = window.scrollY > 20
    ? '0 2px 24px rgba(0,0,0,0.12)'
    : 'none';
});

/* ── 15. HELPERS ────────────────────────────────────────── */
/**
 * Capitalize first letter of a string.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}