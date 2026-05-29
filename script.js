/**
 * Dr. Abuzar Clinic — script.js
 * Handles: sticky header, mobile nav, scroll reveals, form validation
 */

(function () {
  'use strict';

  /* ---- DOM REFS ---- */
  const header     = document.getElementById('site-header');
  const navToggle  = document.getElementById('nav-toggle');
  const mainNav    = document.getElementById('main-nav');
  const navLinks   = document.querySelectorAll('.nav-link');
  const form       = document.getElementById('contact-form');
  const sections   = document.querySelectorAll('section[id]');

  /* ---- STICKY HEADER ---- */
  function handleScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightActiveNav();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load

  /* ---- MOBILE NAV TOGGLE ---- */
  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);

    // Animate hamburger bars
    const bars = navToggle.querySelectorAll('span');
    if (isOpen) {
      bars[0].style.cssText = 'transform: rotate(45deg) translate(4.5px, 4.5px);';
      bars[1].style.cssText = 'opacity: 0; transform: scaleX(0);';
      bars[2].style.cssText = 'transform: rotate(-45deg) translate(4.5px, -4.5px);';
    } else {
      bars.forEach(b => (b.style.cssText = ''));
    }
  });

  // Close nav on link click (mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelectorAll('span').forEach(b => (b.style.cssText = ''));
    });
  });

  // Close nav on outside click
  document.addEventListener('click', function (e) {
    if (mainNav.classList.contains('open') &&
        !mainNav.contains(e.target) &&
        !navToggle.contains(e.target)) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelectorAll('span').forEach(b => (b.style.cssText = ''));
    }
  });

  /* ---- ACTIVE NAV HIGHLIGHT ---- */
  function highlightActiveNav() {
    let current = '';
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      if (scrollY >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  /* ---- SCROLL REVEAL ---- */
  const revealElements = document.querySelectorAll(
    '.service-card, .about-content, .about-visual, .trust-item, ' +
    '.address-item, .contact-form-wrap, .contact-info, .location-info, .location-map-wrap'
  );

  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger cards within service grid
    if (el.classList.contains('service-card')) {
      const delay = (i % 4) * 0.08;
      el.style.transitionDelay = delay + 's';
    }
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));

  /* ---- CONTACT FORM VALIDATION ---- */
  // Form removed — appointments handled via WhatsApp
  // WhatsApp link: https://wa.me/923337061002

  /* ---- SMOOTH SCROLL POLYFILL (for older browsers) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerOffset = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--header-h')
        ) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();