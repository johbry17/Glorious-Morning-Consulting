/**
 * Glorious Morning Consulting — Curious Cabinet
 * curious.js: mobile nav toggle, scroll behavior, masthead entrance
 */

(function () {
  'use strict';

  const nav        = document.querySelector('.site-nav');
  const navToggle  = document.querySelector('.nav-toggle');
  const navLinks   = document.querySelector('.nav-links');

  // Mobile nav toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('nav-open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (nav && !nav.contains(e.target)) {
        navLinks.classList.remove('nav-open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Scroll: add .scrolled class after 100px for subtle nav shadow
  if (nav) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          nav.classList.toggle('scrolled', window.scrollY > 100);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // Masthead: subtle fade-in on load
  const masthead = document.querySelector('.site-masthead');
  if (masthead) {
    masthead.style.opacity = '0';
    masthead.style.transform = 'translateY(-8px)';
    masthead.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    window.addEventListener('load', function () {
      setTimeout(function () {
        masthead.style.opacity = '1';
        masthead.style.transform = 'translateY(0)';
      }, 100);
    });
  }

})();
