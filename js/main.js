/* ============================================================
   Agrovetec S.R.L. — main.js
   Vanilla JS — no jQuery, no dependencies
   1. Scroll animations (Intersection Observer)
   2. Sticky navbar shadow on scroll
   3. Top scroll button show/hide
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- 1. SCROLL ANIMATIONS ---- */
  const animatedEls = document.querySelectorAll('.os-animation');

  if (animatedEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay || '0s';
          el.style.transitionDelay = delay;
          el.style.animationDelay  = delay;
          el.classList.add('animated');
          observer.unobserve(el); // fire once
        }
      });
    }, {
      threshold: 0.15
    });

    animatedEls.forEach(el => observer.observe(el));
  }


  /* ---- 2. NAVBAR SHADOW ON SCROLL ---- */
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(27,47,110,.18)';
      } else {
        navbar.style.boxShadow = '0 2px 8px rgba(27,47,110,.10)';
      }
    }, { passive: true });
  }


  /* ---- 3. TOP SCROLL BUTTON ---- */
  const topScroll = document.querySelector('.top-scroll');

  if (topScroll) {
    window.addEventListener('scroll', () => {
      topScroll.style.display = window.scrollY > 400 ? 'flex' : 'none';
    }, { passive: true });
  }

});