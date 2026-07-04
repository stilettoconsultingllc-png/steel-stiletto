/* ============================================================
   STEEL & STILETTO CONSULTING
   script.js — Dark Luxury SaaS Interactions
   ============================================================ */

'use strict';

/* ============================================================
   UTILITY HELPERS
   ============================================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const lerp  = (a, b, t) => a + (b - a) * t;

/* ============================================================
   1. LOADER
   ============================================================ */
function initLoader() {
  const loader   = $('#loader');
  const progress = $('.loader__progress');
  if (!loader || !progress) return;

  let pct = 0;
  const interval = setInterval(() => {
    pct += Math.random() * 15;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initRevealAnimations(); // trigger first batch after load
      }, 350);
    }
    progress.style.width = pct + '%';
  }, 60);

  document.body.style.overflow = 'hidden';
}

/* ============================================================
   2. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
  const bar = $('#scrollProgress');
  if (!bar) return;

  function update() {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ============================================================
   3. CANVAS BACKGROUND (animated grid + particles)
   ============================================================ */
function initCanvas() {
  const canvas = $('#bgCanvas');
  if (!canvas) return;

  const ctx    = canvas.getContext('2d');
  let W, H, particles;
  let animFrame;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildParticles();
  }

  function buildParticles() {
    const count = Math.floor((W * H) / 18000);
    particles = Array.from({ length: count }, () => ({
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r:  Math.random() * 1.2 + 0.3,
      a:  Math.random() * 0.35 + 0.05,
    }));
  }

  function drawGrid() {
    const size = 60;
    ctx.strokeStyle = 'rgba(0,194,203,0.04)';
    ctx.lineWidth   = 0.5;
    ctx.beginPath();

    for (let x = 0; x <= W; x += size) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let y = 0; y <= H; y += size) {
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();
  }

  function drawParticles() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,194,203,${p.a})`;
      ctx.fill();
    });
  }

  // Subtle connection lines between nearby particles
  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < maxDist) {
          const alpha = (1 - d / maxDist) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,194,203,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  let lastTime = 0;
  function render(now) {
    if (now - lastTime < 33) { // cap at ~30fps for canvas
      animFrame = requestAnimationFrame(render);
      return;
    }
    lastTime = now;

    ctx.clearRect(0, 0, W, H);
    drawGrid();
    drawParticles();
    if (particles.length < 40) drawConnections(); // only on small screens
    animFrame = requestAnimationFrame(render);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  animFrame = requestAnimationFrame(render);
}

/* ============================================================
   4. MOUSE GLOW
   ============================================================ */
function initMouseGlow() {
  const glow = $('#mouseGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) {
    if (glow) glow.style.display = 'none';
    return;
  }

  let mx = -500, my = -500;
  let cx = -500, cy = -500;
  let raf;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    mx = -500; my = -500;
  });

  function update() {
    cx = lerp(cx, mx, 0.08);
    cy = lerp(cy, my, 0.08);
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    raf = requestAnimationFrame(update);
  }

  raf = requestAnimationFrame(update);
}

/* ============================================================
   5. STICKY NAV
   ============================================================ */
function initNav() {
  const header = $('#siteHeader');
  if (!header) return;

  let lastScroll = 0;

  function update() {
    const y = window.scrollY;
    if (y > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = y;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ============================================================
   6. MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  const toggle = $('#navToggle');
  const menu   = $('#mobileMenu');
  if (!toggle || !menu) return;

  let open = false;

  function setOpen(val) {
    open = val;
    toggle.setAttribute('aria-expanded', open);
    toggle.classList.toggle('active', open);
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', () => setOpen(!open));

  // Close on link click
  $$('.mobile-menu__link', menu).forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Close on backdrop click (outside menu content)
  menu.addEventListener('click', e => {
    if (e.target === menu) setOpen(false);
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && open) setOpen(false);
  });
}

/* ============================================================
   7. SMOOTH SCROLL (polyfill for anchor links)
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();

      const headerH = $('#siteHeader')?.offsetHeight || 70;
      const y = target.getBoundingClientRect().top + window.scrollY - headerH - 16;

      window.scrollTo({ top: y, behavior: 'smooth' });

      // Focus management for accessibility
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    });
  });
}

/* ============================================================
   8. ANNOUNCEMENT BAR
   ============================================================ */
function initAnnouncementBar() {
  const bar   = $('#announcementBar');
  const close = $('#closeAnnouncement');
  if (!bar || !close) return;

  // Check session storage
  if (sessionStorage.getItem('ann-closed')) {
    bar.classList.add('hidden');
    return;
  }

  close.addEventListener('click', () => {
    bar.classList.add('hidden');
    sessionStorage.setItem('ann-closed', '1');
  });
}

/* ============================================================
   9. REVEAL ANIMATIONS (IntersectionObserver)
   ============================================================ */
function initRevealAnimations() {
  const targets = $$('.reveal-up, .reveal-left, .reveal-fade');
  if (!targets.length) return;

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:  0.08,
    rootMargin: '0px 0px -40px 0px',
  });

  targets.forEach(el => observer.observe(el));
}

/* ============================================================
   10. ANIMATED COUNTERS
   ============================================================ */
function initCounters() {
  const counters = $$('.counter, .hero__stat-num[data-count]');
  if (!counters.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counters.forEach(el => {
      const target = +(el.dataset.count || el.dataset.target || 0);
      el.textContent = target;
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +(el.dataset.count || el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      const dur    = 1600;
      const start  = performance.now();

      function step(now) {
        const elapsed = now - start;
        const t       = Math.min(elapsed / dur, 1);
        // easeOutExpo
        const ease    = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        el.textContent = Math.round(lerp(0, target, ease));
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }

      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ============================================================
   11. TESTIMONIALS SLIDER
   ============================================================ */
function initTestimonialsSlider() {
  const track = $('#testimonialsTrack');
  const dotsW = $('#testimonialDots');
  const prev  = $('#prevTestimonial');
  const next  = $('#nextTestimonial');
  if (!track) return;

  const slides = $$('.testimonial', track);
  if (!slides.length) return;

  let current  = 0;
  let perView  = getPerView();
  let maxIndex = Math.max(0, slides.length - perView);
  let autoTimer;
  let touchStartX = 0;
  let isDragging  = false;

  function getPerView() {
    if (window.innerWidth < 768)  return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function buildDots() {
    if (!dotsW) return;
    dotsW.innerHTML = '';
    const count = maxIndex + 1;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.className = 'testimonials__dot' + (i === current ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.setAttribute('aria-selected', i === current);
      dot.addEventListener('click', () => goTo(i));
      dotsW.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsW) return;
    $$('.testimonials__dot', dotsW).forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current);
    });
  }

  function goTo(idx) {
    current = clamp(idx, 0, maxIndex);
    const slideW   = slides[0].offsetWidth + 24; // gap = 1.5rem = 24px approx
    track.style.transform = `translateX(-${current * slideW}px)`;
    updateDots();
  }

  function autoplay() {
    autoTimer = setInterval(() => {
      goTo(current >= maxIndex ? 0 : current + 1);
    }, 5000);
  }

  function pauseAuto() {
    clearInterval(autoTimer);
  }

  // Touch/swipe support
  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    pauseAuto();
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      goTo(current + (dx < 0 ? 1 : -1));
    }
    autoplay();
  }, { passive: true });

  if (prev) prev.addEventListener('click', () => { pauseAuto(); goTo(current - 1); autoplay(); });
  if (next) next.addEventListener('click', () => { pauseAuto(); goTo(current + 1); autoplay(); });

  // Keyboard
  track.closest('.testimonials__slider')?.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { pauseAuto(); goTo(current - 1); autoplay(); }
    if (e.key === 'ArrowRight') { pauseAuto(); goTo(current + 1); autoplay(); }
  });

  // Resize
  window.addEventListener('resize', () => {
    perView  = getPerView();
    maxIndex = Math.max(0, slides.length - perView);
    current  = clamp(current, 0, maxIndex);
    buildDots();
    goTo(current);
  }, { passive: true });

  buildDots();
  goTo(0);
  autoplay();

  // Pause autoplay on hover
  const slider = track.closest('.testimonials__slider');
  if (slider) {
    slider.addEventListener('mouseenter', pauseAuto);
    slider.addEventListener('mouseleave', autoplay);
  }
}

/* ============================================================
   12. FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  const items = $$('.faq__item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = $('.faq__q', item);
    const ans  = $('.faq__a', item);
    if (!btn || !ans) return;

    // Remove native hidden so we control max-height
    ans.removeAttribute('hidden');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      items.forEach(other => {
        if (other !== item && other.classList.contains('open')) {
          other.classList.remove('open');
          const ob = $('.faq__q', other);
          const oa = $('.faq__a', other);
          if (ob) ob.setAttribute('aria-expanded', 'false');
          if (oa) { oa.style.maxHeight = '0'; }
        }
      });

      // Toggle current
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen);

      if (!isOpen) {
        ans.style.maxHeight = ans.scrollHeight + 'px';
      } else {
        ans.style.maxHeight = '0';
      }
    });
  });
}

/* ============================================================
   13. CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form   = $('#contactForm');
  const status = $('#formStatus');
  if (!form) return;

  function showError(input, msg) {
    const errEl = input.parentElement.querySelector('.form-error');
    if (errEl) errEl.textContent = msg;
    input.classList.add('error');
  }

  function clearError(input) {
    const errEl = input.parentElement.querySelector('.form-error');
    if (errEl) errEl.textContent = '';
    input.classList.remove('error');
  }

  // Live validation
  $$('[required]', form).forEach(input => {
    input.addEventListener('blur', () => {
      if (!input.value.trim()) {
        showError(input, 'This field is required.');
      } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        showError(input, 'Please enter a valid email address.');
      } else {
        clearError(input);
      }
    });

    input.addEventListener('input', () => {
      if (input.value.trim()) clearError(input);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    $$('[required]', form).forEach(input => {
      if (!input.value.trim()) {
        showError(input, 'This field is required.');
        valid = false;
      } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        showError(input, 'Please enter a valid email address.');
        valid = false;
      }
    });

    if (!valid) return;

    const btn = $('[type="submit"]', form);
    const origText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = 'Sending…';

    // Simulate submission (replace with real endpoint)
    setTimeout(() => {
      form.reset();
      btn.disabled  = false;
      btn.innerHTML = origText;
      if (status) {
        status.textContent = '✓ Message sent! We\'ll be in touch within 24 hours.';
        status.style.color = 'rgba(0,194,203,0.9)';
      }
    }, 1200);
  });
}

/* ============================================================
   14. PARALLAX (subtle, hero orbs + section backgrounds)
   ============================================================ */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch devices

  const orb1 = $('.hero__orb--1');
  const orb2 = $('.hero__orb--2');

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (orb1) orb1.style.transform = `translate(0, ${y * 0.15}px)`;
      if (orb2) orb2.style.transform = `translate(0, ${y * 0.1}px)`;
      ticking = false;
    });
    ticking = true;
  }, { passive: true });
}

/* ============================================================
   15. BUTTON RIPPLE
   ============================================================ */
function initRipples() {
  $$('.btn--primary, .btn--ghost, .btn--outline').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        left: ${x}px; top: ${y}px;
        width: 0; height: 0;
        background: rgba(255,255,255,0.12);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: ripple-expand 0.5s ease-out forwards;
        pointer-events: none;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 550);
    });
  });

  // Inject ripple keyframes once
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes ripple-expand {
        to { width: 200px; height: 200px; opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ============================================================
   16. NAV ACTIVE STATE ON SCROLL
   ============================================================ */
function initNavActiveState() {
  const links    = $$('.nav__link');
  const sections = links.map(a => {
    const id = a.getAttribute('href')?.replace('#', '');
    return id ? document.getElementById(id) : null;
  }).filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-70px 0px -40% 0px' });

  sections.forEach(sec => observer.observe(sec));
}

/* ============================================================
   17. CARD TILT EFFECT (subtle 3D on hover)
   ============================================================ */
function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cards = $$('.svc-card, .case-card, .price-card, .why__card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -4;
      const tiltY  = dx *  4;
      card.style.transform = `translateY(-6px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ============================================================
   18. HERO STATS COUNTER (on load, not intersection)
   ============================================================ */
function initHeroCounters() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.hero__stat-num[data-count]').forEach(el => {
      el.textContent = el.dataset.count;
    });
    return;
  }

  setTimeout(() => {
    $$('.hero__stat-num[data-count]').forEach(el => {
      const target = +el.dataset.count;
      const dur    = 1400;
      const start  = performance.now();

      function step(now) {
        const t    = Math.min((now - start) / dur, 1);
        const ease = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        el.textContent = Math.round(target * ease);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }

      requestAnimationFrame(step);
    });
  }, 1200); // delay until after loader
}

/* ============================================================
   19. FAVICON (SVG inline)
   ============================================================ */
function injectFavicon() {
  // Build inline SVG favicon if no file is served
  const existingLink = $('link[rel="icon"]');
  if (existingLink && existingLink.href && !existingLink.href.endsWith('favicon.svg')) return;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <rect width="32" height="32" rx="8" fill="#080808"/>
    <text x="16" y="22" font-size="13" font-weight="800" font-family="system-ui,sans-serif" fill="#00C2CB" text-anchor="middle">S&amp;S</text>
  </svg>`;

  const url  = 'data:image/svg+xml,' + encodeURIComponent(svg);
  const link = existingLink || document.createElement('link');
  link.rel   = 'icon';
  link.type  = 'image/svg+xml';
  link.href  = url;
  if (!existingLink) document.head.appendChild(link);
}

/* ============================================================
   20. ACCESSIBILITY: KEYBOARD TRAP for mobile menu
   ============================================================ */
function initFocusTrap() {
  const menu = $('#mobileMenu');
  if (!menu) return;

  menu.addEventListener('keydown', e => {
    if (!menu.classList.contains('open')) return;
    if (e.key !== 'Tab') return;

    const focusable = $$('a, button', menu).filter(el => !el.disabled);
    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ============================================================
   INIT — DOM READY
   ============================================================ */
function init() {
  injectFavicon();
  initLoader();
  initScrollProgress();
  initCanvas();
  initMouseGlow();
  initNav();
  initMobileMenu();
  initSmoothScroll();
  initAnnouncementBar();
  initCounters();
  initHeroCounters();
  initTestimonialsSlider();
  initFAQ();
  initContactForm();
  initParallax();
  initRipples();
  initNavActiveState();
  initCardTilt();
  initFocusTrap();

  // Reveal animations start after loader or immediately
  // (loader callback also calls initRevealAnimations)
  setTimeout(initRevealAnimations, 1500);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
