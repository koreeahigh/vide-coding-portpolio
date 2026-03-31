/* ─── script.js ─── */
(function () {
  'use strict';

  /* ═══ Navbar scroll effect ═══ */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ═══ Mobile menu toggle ═══ */
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('[data-close]');

  function toggleMenu(open) {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    toggleMenu(!isOpen);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggleMenu(false);
  });

  /* ═══ Active nav link on scroll ═══ */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollY = window.scrollY + 100;
    let current   = '';

    sections.forEach(section => {
      if (scrollY >= section.offsetTop) current = section.id;
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ═══ Intersection observer — entrance animations ═══ */
  const animEls = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);

      setTimeout(() => el.classList.add('visible'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.15 });

  animEls.forEach(el => observer.observe(el));

  /* ═══ Slide dot animation (auto-cycle) ═══ */
  const dots     = document.querySelectorAll('.slide-dot');
  let   dotIndex = 0;
  let   dotTimer;

  function cycleDots() {
    dots[dotIndex].classList.remove('active');
    dotIndex = (dotIndex + 1) % dots.length;
    dots[dotIndex].classList.add('active');
  }

  function startDots() {
    dotTimer = setInterval(cycleDots, 2200);
  }

  function stopDots() {
    clearInterval(dotTimer);
  }

  // Manual click on dots
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      stopDots();
      dots[dotIndex].classList.remove('active');
      dotIndex = i;
      dots[dotIndex].classList.add('active');
      startDots();
    });
  });

  startDots();

  /* ═══ Ripple effect on buttons ═══ */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect   = btn.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const ripple = document.createElement('span');

      Object.assign(ripple.style, {
        position:        'absolute',
        width:           '0',
        height:          '0',
        borderRadius:    '50%',
        background:      'rgba(255,255,255,.35)',
        transform:       'translate(-50%,-50%)',
        left:            `${x}px`,
        top:             `${y}px`,
        animation:       'ripple .55s ease-out forwards',
        pointerEvents:   'none',
      });

      btn.style.position   = 'relative';
      btn.style.overflow   = 'hidden';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframes once
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id    = 'ripple-style';
    style.textContent = `
      @keyframes ripple {
        to { width: 260px; height: 260px; opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ═══ Service card hover — subtle scale of icon ═══ */
  document.querySelectorAll('.service-card').forEach(card => {
    const icon = card.querySelector('.service-icon');

    card.addEventListener('mouseenter', () => {
      icon.style.transform  = 'scale(1.12) rotate(-4deg)';
      icon.style.transition = 'transform .3s cubic-bezier(.4,0,.2,1)';
    });

    card.addEventListener('mouseleave', () => {
      icon.style.transform = 'scale(1) rotate(0deg)';
    });
  });

  /* ═══ Smooth hero parallax (subtle) ═══ */
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && window.matchMedia('(min-width:900px)').matches) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY * 0.12, 40);
      heroVisual.style.transform = `translateY(${y}px)`;
    }, { passive: true });
  }

})();
