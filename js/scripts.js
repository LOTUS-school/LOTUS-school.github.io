/**
 * LOTUS — Scripts
 * Theme toggle · System theme · Mobile nav · Smooth scroll · Modal · Back to top · Intersection observer
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ── Elements ──────────────────────────────────────────────
  const themeToggle  = document.getElementById('themeToggle');
  const themeIcon    = document.getElementById('themeIcon');
  const navMenu      = document.getElementById('navMenu');
  const navToggle    = document.getElementById('navToggle');
  const navLinks     = document.querySelectorAll('.nav-link');
  const modal        = document.getElementById('surveyModal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('modalCloseBtn');
  const sections     = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale');
  const backToTop    = document.getElementById('backToTop');

  // ── Theme (system-aware) ───────────────────────────────────
  function applyTheme(theme, save) {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
      if (themeToggle) themeToggle.checked = true;
      if (themeIcon) themeIcon.textContent = '🌕';
    } else {
      document.body.classList.remove('dark-theme');
      document.body.classList.remove('light-theme');
      if (themeToggle) themeToggle.checked = false;
      if (themeIcon) themeIcon.textContent = '☀️';
    }
    if (save) localStorage.setItem('theme', theme === 'dark' ? 'dark-theme' : 'light-theme');
  }

  // On first visit with no saved preference — check system theme
  var savedTheme = localStorage.getItem('theme');
  if (!savedTheme) {
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light', true);
  } else {
    applyTheme(savedTheme === 'dark-theme' ? 'dark' : 'light', false);
  }

  // Listen for system theme changes when no user preference saved
  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  systemTheme.addEventListener('change', function (e) {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light', true);
    }
  });

  // Manual toggle overrides system preference
  if (themeToggle) {
    themeToggle.addEventListener('change', function () {
      applyTheme(this.checked ? 'dark' : 'light', true);
    });
  }

  // ── Mobile nav toggle ─────────────────────────────────────
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      this.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.classList.toggle('lock-scroll');
    });

    // Close nav on link click
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navMenu.classList.contains('open')) {
          navToggle.classList.remove('open');
          navMenu.classList.remove('open');
          document.body.classList.remove('lock-scroll');
        }
      });
    });
  }

  // ── Smooth scroll for nav links ───────────────────────────
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      // Only handle hash links on the same page
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const target = document.getElementById(href.substring(1));
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 72,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ── Modal ─────────────────────────────────────────────────
  if (openModalBtn && modal) {
    openModalBtn.addEventListener('click', function () {
      modal.style.display = 'block';
      document.body.classList.add('modal-open');
    });

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', function () {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
      });
    }

    window.addEventListener('click', function (e) {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
      }
    });
  }

  // ── Back to Top ──────────────────────────────────────────
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Intersection Observer (animations) ────────────────────
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    sections.forEach(function (el) {
      el.classList.add('visible');
    });
  }
});
