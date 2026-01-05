// Mobile menu toggle
const menuBtn = document.querySelector('[data-menu]');
const navLinks = document.querySelector('[data-navlinks]');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Set active nav link by pathname
(() => {
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('a[data-nav]').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if ((path === '' && href.includes('index')) || href === path) a.classList.add('active');
  });
})();
