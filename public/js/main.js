// Utility functions shared across pages

const EMOJIS = {
  phone1: '📱', phone2: '📱', phone3: '📱',
  laptop1: '💻', laptop2: '💻', laptop3: '💻',
  audio1: '🎧', audio2: '🎧',
  tv1: '📺', tablet1: '📱',
  camera1: '📷', watch1: '⌚'
};

function getEmoji(image) {
  return EMOJIS[image] || '📦';
}

function formatPrice(p) {
  return '₹' + p.toLocaleString('en-IN');
}

function getDiscount(original, current) {
  return Math.round((1 - current / original) * 100);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

// Toast notifications
function showToast(msg, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; toast.style.transition = '0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Cart badge update
async function updateCartBadge() {
  try {
    const res = await fetch('/api/cart');
    const data = await res.json();
    const badge = document.querySelector('.cart-badge');
    if (badge) {
      badge.textContent = data.count || 0;
      badge.style.display = data.count > 0 ? 'flex' : 'none';
    }
  } catch (e) {}
}

// Check login status
async function checkAuth() {
  const res = await fetch('/api/auth/me');
  return res.json();
}

// Update nav based on login status
async function updateNav() {
  const auth = await checkAuth();
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;

  const loginBtn = document.getElementById('loginBtn');
  const userBtn = document.getElementById('userBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  if (auth.loggedIn) {
    if (loginBtn) loginBtn.style.display = 'none';
    if (userBtn) { userBtn.style.display = 'flex'; userBtn.querySelector('span').textContent = auth.user.name.split(' ')[0]; }
    if (logoutBtn) logoutBtn.style.display = 'flex';
  } else {
    if (loginBtn) loginBtn.style.display = 'flex';
    if (userBtn) userBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
  }
}

// Logout
async function logout() {
  await fetch('/api/auth/logout', { method: 'POST' });
  showToast('Logged out successfully');
  setTimeout(() => window.location.href = '/', 1000);
}

// On page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateNav();

  // Search
  const searchInput = document.querySelector('.search-bar input');
  const searchBtn = document.querySelector('.search-bar button');
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => {
      const q = searchInput.value.trim();
      if (q) window.location.href = `/?search=${encodeURIComponent(q)}`;
    });
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') searchBtn.click();
    });
  }
});
