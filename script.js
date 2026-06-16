/**
 * BELLA SALÓN DE BELLEZA — script.js
 * Clean, professional JavaScript for premium beauty salon website
 */

'use strict';

/* ===================== DOM READY ===================== */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initScrollAnimations();
  initServiceTabs();
  initContactForm();
  initSmoothScroll();
  initActiveNavOnScroll();
});

/* ===================== HEADER ===================== */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load
}

/* ===================== MOBILE NAV ===================== */
function initMobileNav() {
  const hamburger    = document.getElementById('hamburger');
  const mobileNav    = document.getElementById('mobileNav');
  const mobileClose  = document.getElementById('mobileClose');
  const overlay      = document.getElementById('mobileOverlay');
  const mobileLinks  = document.querySelectorAll('.mobile-nav__link, .mobile-nav__cta');

  if (!hamburger || !mobileNav) return;

  const open = () => {
    mobileNav.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  };

  const close = () => {
    mobileNav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', open);
  mobileClose.addEventListener('click', close);
  overlay.addEventListener('click', close);

  mobileLinks.forEach(link => {
    link.addEventListener('click', close);
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* ===================== SCROLL ANIMATIONS ===================== */
function initScrollAnimations() {
  const targets = document.querySelectorAll('.fade-in');
  if (!targets.length) return;

  // Immediate check for elements already in view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  targets.forEach(el => observer.observe(el));
}

/* ===================== SERVICE TABS ===================== */
function initServiceTabs() {
  const tabs   = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.tab-panel');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update panels
      panels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.dataset.panel === target) {
          panel.classList.add('active');

          // Re-trigger fade-ins inside the panel
          const fadeEls = panel.querySelectorAll('.fade-in:not(.visible)');
          fadeEls.forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 80);
          });
        }
      });
    });
  });
}

/* ===================== CONTACT FORM ===================== */
function initContactForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  if (!form) return;

  const nameInput  = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const nameError  = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');

  // Live validation on blur
  nameInput?.addEventListener('blur', () => validateName(nameInput, nameError));
  emailInput?.addEventListener('blur', () => validateEmail(emailInput, emailError));

  // Clear error on input
  nameInput?.addEventListener('input', () => clearError(nameInput, nameError));
  emailInput?.addEventListener('input', () => clearError(emailInput, emailError));

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameOk  = validateName(nameInput, nameError);
    const emailOk = validateEmail(emailInput, emailError);

    if (!nameOk || !emailOk) return;

    // Simulate async send
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar Mensaje';

      if (successMsg) {
        successMsg.classList.add('visible');
        setTimeout(() => successMsg.classList.remove('visible'), 5000);
      }
    }, 1400);
  });
}

function validateName(input, errorEl) {
  if (!input.value.trim()) {
    setError(input, errorEl, 'Por favor ingresa tu nombre.');
    return false;
  }
  clearError(input, errorEl);
  return true;
}

function validateEmail(input, errorEl) {
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.value.trim()) {
    setError(input, errorEl, 'Por favor ingresa tu correo.');
    return false;
  }
  if (!emailRe.test(input.value.trim())) {
    setError(input, errorEl, 'Ingresa un correo válido.');
    return false;
  }
  clearError(input, errorEl);
  return true;
}

function setError(input, errorEl, msg) {
  input.classList.add('error');
  if (errorEl) errorEl.textContent = msg;
}

function clearError(input, errorEl) {
  input.classList.remove('error');
  if (errorEl) errorEl.textContent = '';
}

/* ===================== SMOOTH SCROLL ===================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ===================== ACTIVE NAV ON SCROLL ===================== */
function initActiveNavOnScroll() {
  const sections    = document.querySelectorAll('section[id]');
  const navLinks    = document.querySelectorAll('.header__nav-link');
  const headerH     = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 80;

  if (!sections.length || !navLinks.length) return;

  const updateActive = () => {
    let current = '';
    const scrollY = window.scrollY + headerH + 60;

    sections.forEach(section => {
      if (section.offsetTop <= scrollY) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}
