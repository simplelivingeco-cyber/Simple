// Simple Living Eco — Catalogue JS

document.addEventListener('DOMContentLoaded', () => {

  // ── Filter Bar ──────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const categorySections = document.querySelectorAll('.category-section');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      categorySections.forEach(section => {
        if (filter === 'all' || section.dataset.category === filter) {
          section.style.display = 'block';
          section.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          section.style.display = 'none';
        }
      });
    });
  });

  // ── Add to Bag ──────────────────────────────────
  const addBtns = document.querySelectorAll('.product-card__add');
  const cartCount = document.getElementById('cart-count');
  let count = 0;

  addBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      count++;
      if (cartCount) {
        cartCount.textContent = count;
        cartCount.style.display = 'inline-flex';
      }

      // Ripple feedback
      btn.textContent = '✓';
      btn.style.background = 'var(--sage)';
      setTimeout(() => {
        btn.textContent = '+';
        btn.style.background = 'var(--forest)';
      }, 1200);

      // Toast
      showToast(btn.closest('.product-card').querySelector('.product-card__name').textContent);
    });
  });

  function showToast(name) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>🌿</span> <strong>${name}</strong> added to bag`;
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: 'var(--forest)',
      color: '#fff',
      padding: '14px 24px',
      borderRadius: '100px',
      fontSize: '14px',
      fontFamily: 'var(--font-body)',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
      zIndex: '9999',
      animation: 'slideInToast 0.3s ease',
      transition: 'opacity 0.3s ease',
    });
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2800);
  }

  // ── Scroll reveal ────────────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.product-card, .ingredient-card, .eco-stat, .philosophy__pillar').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // ── Mobile menu ──────────────────────────────────
  const menuBtn = document.querySelector('.nav__menu-btn');
  const navLinks = document.querySelector('.nav__links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.style.display === 'flex';
      navLinks.style.display = open ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '72px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'var(--cream)';
      navLinks.style.padding = '20px 24px';
      navLinks.style.borderBottom = '1px solid var(--petal)';
      navLinks.style.zIndex = '99';
    });
  }
});
