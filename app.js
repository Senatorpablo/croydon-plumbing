/* ===== CROYDON PLUMBING SOLUTIONS — app.js ===== */

(function () {
  'use strict';

  /* --- Dynamic Footer Year --- */
  document.querySelectorAll('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* --- Sticky Nav scroll effect --- */
  const navbar = document.querySelector('.navbar');
  function onScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
    // Back to top
    const btn = document.querySelector('.back-to-top');
    if (btn) btn.classList.toggle('visible', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Mobile Menu --- */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navCta = document.querySelector('.nav-cta');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      if (navCta) navCta.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        if (navCta) navCta.classList.remove('open');
      });
    });
  }

  /* --- Scroll Animations (Intersection Observer) --- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  /* --- Stats Counter Animation --- */
  function animateCounters() {
    document.querySelectorAll('.stat-number[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const increment = Math.max(1, Math.floor(target / 60));
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current.toLocaleString() + suffix;
      }, 25);
    });
  }
  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCounters(); statsObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }

  /* --- Testimonial Carousel --- */
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.carousel-dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  function goToSlide(index) {
    if (!track) return;
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

  // Auto-advance
  let autoPlay = setInterval(() => goToSlide(currentSlide + 1), 5000);
  const carousel = document.querySelector('.testimonial-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carousel.addEventListener('mouseleave', () => {
      autoPlay = setInterval(() => goToSlide(currentSlide + 1), 5000);
    });
  }

  /* --- FAQ Accordion --- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* --- Back to Top --- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* --- Active nav link on scroll --- */
  const sections = document.querySelectorAll('section[id]');
  if (sections.length) {
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 100) current = s.id;
      });
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    }, { passive: true });
  }

  /* --- Contact form (Formspree, fail-safe) ---
     OWNER TODO: create a free form at https://formspree.io, then set
     FORMSPREE_ENDPOINT below to your endpoint URL, e.g.
     'https://formspree.io/f/abcdwxyz'.
     Until it is configured, submitting the form shows a clear notice and
     sends nothing: no silent mail client opening, no fake submissions. */
  var FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR-FORM-ID-HERE';

  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var status = document.getElementById('contact-form-status');
      if (!status) {
        status = document.createElement('p');
        status.id = 'contact-form-status';
        status.style.fontSize = '14px';
        status.style.padding = '12px 16px';
        status.style.borderRadius = '8px';
        status.style.marginTop = '12px';
        status.style.lineHeight = '1.5';
        var insertBefore = contactForm.querySelector('button[type="submit"]');
        if (insertBefore) contactForm.insertBefore(status, insertBefore);
        else contactForm.appendChild(status);
      }

      function setNotice(html, bg, border, color) {
        status.style.background = bg;
        status.style.border = border;
        status.style.color = color;
        status.innerHTML = html;
      }

      var unconfigured = !FORMSPREE_ENDPOINT ||
        FORMSPREE_ENDPOINT.indexOf('YOUR-FORM-ID') !== -1 ||
        FORMSPREE_ENDPOINT.indexOf('TODO') !== -1;

      if (unconfigured) {
        setNotice(
          '⚠️ The online form is not connected yet. Please call <a href="tel:02087654321" style="text-decoration:underline;">020 8765 4321</a> or email <a href="mailto:info@croydonplumbing.co.uk" style="text-decoration:underline;">info@croydonplumbing.co.uk</a>.',
          '#fff3cd', '1px solid #ffc107', '#664d03'
        );
        return;
      }

      var submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      setNotice('Sending…', '#f9fafb', '1px solid #e5e7eb', '#6b7280');

      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(contactForm)
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        setNotice('✅ Thanks — your message was sent. We aim to get back to you the same working day.', '#e7f7f1', '1px solid #9fdcc8', '#116149');
        contactForm.reset();
      }).catch(function () {
        setNotice(
          '⚠️ Something went wrong sending your message. Please call <a href="tel:02087654321" style="text-decoration:underline;">020 8765 4321</a> or email <a href="mailto:info@croydonplumbing.co.uk" style="text-decoration:underline;">info@croydonplumbing.co.uk</a>.',
          '#fff3cd', '1px solid #ffc107', '#664d03'
        );
      }).finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
    });
  }

})();