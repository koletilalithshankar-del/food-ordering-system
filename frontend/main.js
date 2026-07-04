/* ============================================
   FoodDash — Application Logic
   ============================================ */

const API_BASE = 'http://localhost:5000/api';

// ==================== DATA ====================
const CATEGORIES = [
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&q=80' },
  { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80' },
  { name: 'Sushi', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=200&q=80' },
  { name: 'Pasta', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=200&q=80' },
  { name: 'Snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=200&q=80' },
  { name: 'Salads', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=200&q=80' },
  { name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=200&q=80' },
  { name: 'Drinks', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=200&q=80' },
  { name: 'Indian', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=200&q=80' },
];

const MENU_ITEMS = [
  { id: 1, name: 'Margherita Pizza', restaurant: 'Pizza Palace', price: 12.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80', category: 'pizza', badge: 'Popular' },
  { id: 2, name: 'Classic Cheeseburger', restaurant: 'Burger Barn', price: 9.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80', category: 'burger', badge: '' },
  { id: 3, name: 'Dragon Roll', restaurant: 'Sushi Go', price: 16.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80', category: 'sushi', badge: 'Best Seller' },
  { id: 4, name: 'Fettuccine Alfredo', restaurant: 'Pasta House', price: 14.49, rating: 4.7, image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=400&q=80', category: 'pasta', badge: '' },
  { id: 5, name: 'Pepperoni Pizza', restaurant: 'Pizza Palace', price: 13.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80', category: 'pizza', badge: '' },
  { id: 6, name: 'Chocolate Lava Cake', restaurant: 'Sweet Bites', price: 7.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=400&q=80', category: 'dessert', badge: 'New' },
  { id: 7, name: 'BBQ Bacon Burger', restaurant: 'Burger Barn', price: 11.49, rating: 4.5, image: 'https://images.unsplash.com/photo-1594212204737-2195f2de63b5?auto=format&fit=crop&w=400&q=80', category: 'burger', badge: '' },
  { id: 8, name: 'Salmon Nigiri', restaurant: 'Sushi Go', price: 18.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=400&q=80', category: 'sushi', badge: '' },
  { id: 9, name: 'Tiramisu', restaurant: 'Dolce Vita', price: 8.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=400&q=80', category: 'dessert', badge: 'Popular' },
  { id: 10, name: 'Truffle Pasta', restaurant: 'Pasta House', price: 19.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=400&q=80', category: 'pasta', badge: 'Premium' },
  { id: 11, name: 'Hawaiian Pizza', restaurant: 'Pizza Palace', price: 14.49, rating: 4.3, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80', category: 'pizza', badge: '' },
  { id: 12, name: 'Veggie Burger', restaurant: 'Green Bites', price: 10.99, rating: 4.4, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=400&q=80', category: 'burger', badge: 'Healthy' },
  // ---- SNACKS ----
  { id: 13, name: 'Crispy Samosa (4 pcs)', restaurant: 'Spice Corner', price: 4.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80', category: 'snack', badge: 'Popular' },
  { id: 14, name: 'Vegetable Spring Rolls', restaurant: 'Spice Corner', price: 5.49, rating: 4.6, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80', category: 'snack', badge: '' },
  { id: 15, name: 'Crispy Onion Rings', restaurant: 'Burger Barn', price: 3.99, rating: 4.5, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=400&q=80', category: 'snack', badge: '' },
  { id: 16, name: 'Chicken Pakora', restaurant: 'Spice Corner', price: 6.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80', category: 'snack', badge: 'Spicy' },
  { id: 17, name: 'Buffalo Chicken Wings', restaurant: 'Burger Barn', price: 8.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=400&q=80', category: 'snack', badge: 'Hot' },
  { id: 18, name: 'Loaded Cheese Nachos', restaurant: 'Green Bites', price: 7.49, rating: 4.5, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=400&q=80', category: 'snack', badge: 'New' },
];

const RESTAURANTS = [
  { name: 'Pizza Palace', cuisine: 'Italian • Pizza', rating: 4.8, time: '20-30 min', delivery: 'Free', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80', bg: 'linear-gradient(135deg, #e44d26, #f16529)' },
  { name: 'Sushi Go', cuisine: 'Japanese • Sushi', rating: 4.9, time: '25-35 min', delivery: '$1.99', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80', bg: 'linear-gradient(135deg, #667eea, #764ba2)' },
  { name: 'Burger Barn', cuisine: 'American • Burgers', rating: 4.6, time: '15-25 min', delivery: 'Free', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', bg: 'linear-gradient(135deg, #f093fb, #f5576c)' },
  { name: 'Pasta House', cuisine: 'Italian • Pasta', rating: 4.7, time: '25-40 min', delivery: '$2.49', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80', bg: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
  { name: 'Sweet Bites', cuisine: 'Bakery • Desserts', rating: 4.9, time: '30-40 min', delivery: '$1.49', image: 'https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=600&q=80', bg: 'linear-gradient(135deg, #a18cd1, #fbc2eb)' },
  { name: 'Green Bites', cuisine: 'Healthy • Vegan', rating: 4.4, time: '20-30 min', delivery: 'Free', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', bg: 'linear-gradient(135deg, #11998e, #38ef7d)' },
];

const DEALS = [
  { title: '50% Off First Order', desc: 'New here? Get half off your first order. No minimum purchase required!', discount: '50% OFF', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=400&q=80' },
  { title: 'Free Delivery Week', desc: 'Enjoy free delivery on all orders over $15 this entire week.', discount: 'FREE DELIVERY', image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=400&q=80' },
  { title: 'Bundle & Save', desc: 'Order 2 mains and get a free dessert. Mix & match from any restaurant.', discount: 'FREE DESSERT', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80' },
];

// ==================== CART STATE ====================
let cart = JSON.parse(localStorage.getItem('fooddash_cart') || '[]');

// ==================== DOM REFS ====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderMenu();
  renderRestaurants();
  renderDeals();
  setupNavbar();
  setupCart();
  setupAuth();
  setupSearch();
  animateStats();
  updateCartUI();
});

// ==================== RENDER FUNCTIONS ====================
function renderCategories() {
  const grid = $('#categoryGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card" data-category="${cat.name.toLowerCase()}">
      <img src="${cat.image}" alt="${cat.name}" style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover; margin-bottom: 8px;" />
      <span class="category-name">${cat.name}</span>
    </div>
  `).join('');

  grid.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
      // Find matching filter or default to 'all'
      const filterBtn = [...$$('.filter-btn')].find(b => b.dataset.filter === cat);
      if (filterBtn) filterBtn.click();
    });
  });
}

function renderMenu(filter = 'all') {
  const grid = $('#menuGrid');
  const items = filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === filter);

  grid.innerHTML = items.map((item, idx) => `
    <div class="menu-card" style="animation-delay: ${idx * 0.08}s">
      <div class="menu-card-img" style="background: linear-gradient(135deg, var(--bg-secondary), var(--bg-card));">
        ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
        <img src="${item.image}" alt="${item.name}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0; opacity:0.9;" />
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-restaurant">${item.restaurant}</div>
        <div class="menu-card-meta">
          <span class="menu-card-price">$${item.price.toFixed(2)}</span>
          <span class="menu-card-rating">⭐ ${item.rating}</span>
        </div>
        <div class="menu-card-footer">
          <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');

  // Attach add-to-cart handlers
  grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

function renderRestaurants() {
  const grid = $('#restaurantGrid');
  grid.innerHTML = RESTAURANTS.map(r => `
    <div class="restaurant-card">
      <div class="restaurant-banner" style="background: ${r.bg}">
        <img src="${r.image}" alt="${r.name}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0; opacity:0.8;" />
      </div>
      <div class="restaurant-info">
        <div class="restaurant-name">${r.name}</div>
        <div class="restaurant-cuisine">${r.cuisine}</div>
        <div class="restaurant-meta">
          <span>⭐ ${r.rating}</span>
          <span>🕒 ${r.time}</span>
          <span>🚗 ${r.delivery}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderDeals() {
  const grid = $('#dealsGrid');
  grid.innerHTML = DEALS.map(d => `
    <div class="deal-card">
      <img src="${d.image}" alt="${d.title}" style="width: 100%; height: 140px; object-fit: cover; border-radius: var(--radius-lg) var(--radius-lg) 0 0;" />
      <div class="deal-card-content" style="padding: 20px;">
        <div class="deal-title">${d.title}</div>
        <div class="deal-desc">${d.desc}</div>
        <span class="deal-discount">${d.discount}</span>
      </div>
    </div>
  `).join('');
}

// ==================== NAVBAR ====================
function setupNavbar() {
  const navbar = $('#navbar');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Active link
  const sections = ['home', 'menu', 'restaurants', 'deals'];
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(id => {
      const section = document.getElementById(id);
      if (!section) return;
      const link = $(`.nav-link[href="#${id}"]`);
      if (!link) return;
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        $$('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  // Hamburger
  $('#hamburger').addEventListener('click', () => {
    $('#navLinks').classList.toggle('active');
  });

  // Menu filters
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.filter);
    });
  });
}

// ==================== CART ====================
function setupCart() {
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#cartOverlay').addEventListener('click', closeCart);
  $('#checkoutBtn').addEventListener('click', () => {
    showToast('🎉 Order placed successfully!', 'success');
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
  });
}

function openCart() {
  $('#cartSidebar').classList.add('active');
  $('#cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('#cartSidebar').classList.remove('active');
  $('#cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`✅ ${item.name} added to cart`, 'success');

  // Animate cart button
  const cartBtn = $('#cartBtn');
  cartBtn.style.transform = 'scale(1.3)';
  setTimeout(() => cartBtn.style.transform = '', 300);
}

function removeFromCart(itemId) {
  cart = cart.filter(c => c.id !== itemId);
  saveCart();
  updateCartUI();
}

function updateQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(itemId);
    return;
  }
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('fooddash_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $('#cartCount').textContent = count;

  const itemsContainer = $('#cartItems');
  const footer = $('#cartFooter');
  const empty = $('#cartEmpty');

  if (cart.length === 0) {
    empty.style.display = 'flex';
    footer.style.display = 'none';
    // Remove all cart-item elements
    itemsContainer.querySelectorAll('.cart-item').forEach(el => el.remove());
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'block';

  // Build cart items HTML
  const html = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" style="width: 48px; height: 48px; border-radius: 8px; object-fit: cover;" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
        <span class="qty-value">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join('');

  // Keep the empty div, replace cart items
  itemsContainer.querySelectorAll('.cart-item').forEach(el => el.remove());
  empty.insertAdjacentHTML('afterend', html);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = 2.99;
  $('#cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  $('#cartDelivery').textContent = `$${delivery.toFixed(2)}`;
  $('#cartTotal').textContent = `$${(subtotal + delivery).toFixed(2)}`;
}

// ==================== AUTH ====================
function setupAuth() {
  let isLogin = true;

  const toggle = (login) => {
    isLogin = login;
    $('#authTitle').textContent = login ? 'Welcome Back' : 'Create Account';
    $('#authSubtitle').textContent = login ? 'Log in to your account' : 'Sign up to get started';
    $('#authSubmit').textContent = login ? 'Log In' : 'Sign Up';
    $('#nameGroup').style.display = login ? 'none' : 'block';
    $('#authSwitchText').textContent = login ? "Don't have an account?" : 'Already have an account?';
    $('#authSwitchLink').textContent = login ? 'Sign Up' : 'Log In';
  };

  $('#loginBtn').addEventListener('click', () => {
    toggle(true);
    $('#authOverlay').classList.add('active');
  });

  $('#signupBtn').addEventListener('click', () => {
    toggle(false);
    $('#authOverlay').classList.add('active');
  });

  $('#authClose').addEventListener('click', () => {
    $('#authOverlay').classList.remove('active');
  });

  $('#authOverlay').addEventListener('click', (e) => {
    if (e.target === $('#authOverlay')) {
      $('#authOverlay').classList.remove('active');
    }
  });

  $('#authSwitchLink').addEventListener('click', (e) => {
    e.preventDefault();
    toggle(!isLogin);
  });

  $('#authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('#authEmail').value;
    const password = $('#authPassword').value;
    const name = $('#authName').value;

    // Try to connect to backend, fallback to demo mode
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const body = isLogin ? { email, password } : { name, email, password };

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('fooddash_token', data.token);
        showToast(`✅ ${isLogin ? 'Logged in' : 'Account created'} successfully!`, 'success');
        $('#authOverlay').classList.remove('active');
      } else {
        const err = await res.json();
        showToast(`❌ ${err.message || 'Something went wrong'}`, 'error');
      }
    } catch {
      // Demo mode — backend not running
      showToast(`✅ ${isLogin ? 'Logged in' : 'Account created'} (demo mode)`, 'success');
      $('#authOverlay').classList.remove('active');
      // Update UI to show logged in state
      $('#loginBtn').textContent = email.split('@')[0];
      $('#loginBtn').style.pointerEvents = 'none';
      if ($('#signupBtn')) $('#signupBtn').style.display = 'none';
    }
  });
}

// ==================== SEARCH ====================
function setupSearch() {
  const input = $('#searchInput');
  const btn = $('#searchBtn');

  const doSearch = () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      renderMenu('all');
      return;
    }

    const matches = MENU_ITEMS.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.restaurant.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );

    const grid = $('#menuGrid');
    if (matches.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding: 60px 20px; color: var(--text-muted);">
          <img src="https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&w=200&q=80" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin-bottom: 16px; opacity: 0.8;" alt="Not Found" />
          <p style="font-size:18px; font-weight:600;">No results for "${query}"</p>
          <p style="font-size:14px; margin-top:8px;">Try a different search term</p>
        </div>
      `;
    } else {
      renderMenuItems(matches);
    }

    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });

    // Reset filters
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    $$('.filter-btn')[0].classList.add('active');
  };

  btn.addEventListener('click', doSearch);
  input.addEventListener('keypress', (e) => { if (e.key === 'Enter') doSearch(); });
}

function renderMenuItems(items) {
  const grid = $('#menuGrid');
  grid.innerHTML = items.map((item, idx) => `
    <div class="menu-card" style="animation-delay: ${idx * 0.08}s">
      <div class="menu-card-img">
        ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
        <img src="${item.image}" alt="${item.name}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0; opacity:0.9;" />
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-restaurant">${item.restaurant}</div>
        <div class="menu-card-meta">
          <span class="menu-card-price">$${item.price.toFixed(2)}</span>
          <span class="menu-card-rating">⭐ ${item.rating}</span>
        </div>
        <div class="menu-card-footer">
          <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

// ==================== STATS COUNTER ====================
function animateStats() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const nums = entry.target.querySelectorAll('.stat-number');
      nums.forEach(num => {
        const target = parseInt(num.dataset.target);
        let current = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          num.textContent = current.toLocaleString();
        }, 20);
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  const stats = document.querySelector('.hero-stats');
  if (stats) observer.observe(stats);
}

// ==================== TOAST ====================
function showToast(message, type = 'success') {
  const container = $('#toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
