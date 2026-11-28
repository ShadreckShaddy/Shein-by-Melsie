/* Navigation and shared UI helpers. */
(function () {
  'use strict';

  const MENU = [
    { id: 'home', icon: 'fa-solid fa-house', label: 'Home' },
    { id: 'shop', icon: 'fa-solid fa-bag-shopping', label: 'Shop' },
    { id: 'calculator', icon: 'fa-solid fa-calculator', label: 'Calculator' },
    { id: 'payments', icon: 'fa-solid fa-credit-card', label: 'Payments' },
    { id: 'how', icon: 'fa-solid fa-box-open', label: 'How It Works' },
    { id: 'cart', icon: 'fa-solid fa-cart-shopping', label: 'Cart' },
    { id: 'order', icon: 'fa-solid fa-pen-to-square', label: 'Pre-Order' },
    { id: 'track', icon: 'fa-solid fa-truck-fast', label: 'Track Order' },
    { id: 'deposits', icon: 'fa-solid fa-wallet', label: 'Deposit Tracker' },
    { id: 'help', icon: 'fa-solid fa-comments', label: 'Help / FAQ' },
    { id: 'profile', icon: 'fa-solid fa-user', label: 'My Profile' },
    { id: 'admin', icon: 'fa-solid fa-user-shield', label: 'Admin' },
    { id: 'contact', icon: 'fa-brands fa-whatsapp', label: 'Contact' }
  ];

  function cartQuantity() {
    return Array.isArray(window.cart)
      ? window.cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0)
      : 0;
  }

  window.showToast = function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = String(message);
    toast.classList.add('show');
    window.clearTimeout(window.__melsieToastTimer);
    window.__melsieToastTimer = window.setTimeout(() => toast.classList.remove('show'), 3500);
  };

  window.renderMenu = function renderMenu() {
    const menu = document.getElementById('mainMenu');
    if (!menu) return;
    const activePage = typeof window.page === 'string' ? window.page : 'home';
    const count = cartQuantity();
    menu.innerHTML = MENU.map((item) =>
      `<button class="${item.id === activePage ? 'active' : ''}" onclick="showPage('${item.id}')"><i class="${item.icon}"></i> ${item.label}${item.id === 'cart' && count ? ` (${count})` : ''}</button>`
    ).join('');
    const countElement = document.getElementById('cartCount');
    if (countElement) countElement.innerText = String(count);
  };

  window.renderBottomNav = function renderBottomNav() {
    const bottom = document.getElementById('bottomNav');
    if (!bottom) return;
    const items = [
      { id: 'home', icon: 'fa-solid fa-house', label: 'Home' },
      { id: 'shop', icon: 'fa-solid fa-bag-shopping', label: 'Shop' },
      { id: 'cart', icon: 'fa-solid fa-cart-shopping', label: 'Cart' },
      { id: 'track', icon: 'fa-solid fa-truck-fast', label: 'Track' }
    ];
    const activePage = typeof window.page === 'string' ? window.page : 'home';
    const count = cartQuantity();
    bottom.innerHTML = items.map((item) =>
      `<button class="${item.id === activePage ? 'active' : ''}" onclick="showPage('${item.id}')"><i class="${item.icon}"></i>${item.label}${item.id === 'cart' && count ? ` (${count})` : ''}</button>`
    ).join('');
  };

  window.closeSidebar = function closeSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('show');
  };

  window.showPage = function showPage(nextPage) {
    if (nextPage === 'profile' && typeof window.isLoggedIn === 'function' && !window.isLoggedIn()) {
      document.body.classList.add('auth-mode');
      const splash = document.getElementById('splash');
      splash?.classList.add('show');
      if (splash) splash.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof window.goSplash === 'function') window.goSplash(4);
      return;
    }

    window.page = nextPage;
    window.renderMenu();
    if (typeof window.renderPage === 'function') window.renderPage();
    window.renderBottomNav();
    window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.copyText = function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    window.showToast('Copied: ' + text);
  };

  window.copyContact = function copyContact() {
    window.copyText('0786895623');
  };

  window.openWhatsAppGeneral = function openWhatsAppGeneral() {
    const number = typeof window.WHATSAPP === 'string' ? window.WHATSAPP : '263786895623';
    window.open(`https://wa.me/${number}?text=${encodeURIComponent('Hi Melsie! I need help with shopping.')}`, '_blank', 'noopener,noreferrer');
  };

  function initializeNavigation() {
    const menuButton = document.getElementById('menuBtn');
    const overlay = document.getElementById('overlay');
    menuButton?.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.toggle('open');
      overlay?.classList.toggle('show');
    });
    overlay?.addEventListener('click', window.closeSidebar);

    window.addEventListener('scroll', () => {
      const root = document.documentElement;
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? (root.scrollTop / range) * 100 : 0;
      const progressElement = document.getElementById('scrollProgress');
      if (progressElement) progressElement.style.width = progress + '%';
      const backTop = document.getElementById('backTop');
      if (backTop) backTop.style.display = root.scrollTop > 300 ? 'block' : 'none';
    }, { passive: true });

    document.getElementById('backTop')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.renderMenu();
    window.renderBottomNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeNavigation, { once: true });
  } else {
    initializeNavigation();
  }
})();
