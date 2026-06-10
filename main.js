/* ═══════════════════════════════════════════════
   PANDIT JAVDEKAR — GLOBAL SCRIPTS
═══════════════════════════════════════════════ */

// PAGE LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.add('done');
  }, 2600);
});

// NAVBAR SCROLL ELEVATION
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.classList.toggle('elevated', window.scrollY > 50);
});

// ACTIVE NAV LINK
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && (href === path || (path === '' && href === 'index.html'))) {
      a.classList.add('active');
    }
  });
})();

// HAMBURGER MENU
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// SCROLL REVEAL
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// STATS COUNTER
const statEls = document.querySelectorAll('.stat-num[data-target]');
const statObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.target);
      const suffix = e.target.dataset.suffix || '';
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 55));
      const interval = setInterval(() => {
        current = Math.min(current + step, target);
        e.target.textContent = current + suffix;
        if (current >= target) clearInterval(interval);
      }, 22);
      statObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
statEls.forEach(el => statObs.observe(el));
