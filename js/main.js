/* ===== Y2K Portfolio — Interactions ===== */

/* ---------- Custom Cursor ---------- */
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  cursor.classList.add('custom-cursor--active');
  let cx = -100, cy = -100;

  document.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
  });

  const hovers = document.querySelectorAll('a, button, .skill-chip, .project-card, .btn, .nav__link, .tile');
  hovers.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('custom-cursor--hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('custom-cursor--hover'));
  });
}

/* ---------- Mobile Nav ---------- */
function initMobileNav() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  const links = document.querySelectorAll('.nav__link');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('nav__menu--open');
    document.body.style.overflow = expanded ? '' : 'hidden';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('nav__menu--open');
      document.body.style.overflow = '';
    });
  });
}

/* ---------- Scroll Animations (tile reveal) ---------- */
function initScrollAnimations() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  if (reduced) {
    elements.forEach(el => el.classList.add('animated'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ---------- Active Nav Highlighting ---------- */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('nav__link--active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
  );

  sections.forEach(s => observer.observe(s));
}

/* ---------- Smooth Anchor Scrolling ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const status = document.getElementById('contactStatus');
    if (status) { status.textContent = ''; status.className = 'contact__status'; }

    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');
    const nameVal = name ? name.value.trim() : '';
    const emailVal = email ? email.value.trim() : '';
    const messageVal = message ? message.value.trim() : '';

    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameVal) { valid = false; if (name) name.style.borderColor = '#dc2626'; }
    else if (name) { name.style.borderColor = ''; }

    if (!emailVal || !emailRegex.test(emailVal)) { valid = false; if (email) email.style.borderColor = '#dc2626'; }
    else if (email) { email.style.borderColor = ''; }

    if (!messageVal) { valid = false; if (message) message.style.borderColor = '#dc2626'; }
    else if (message) { message.style.borderColor = ''; }

    if (!valid) return;

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'SENDING...'; }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameVal, email: emailVal, message: messageVal }),
      });
      const data = await res.json();

      if (res.ok) {
        if (status) { status.textContent = 'Message sent!'; status.classList.add('contact__status--success'); }
        form.reset();
      } else {
        if (status) { status.textContent = data.error || 'Something went wrong.'; status.classList.add('contact__status--error'); }
      }
    } catch {
      if (status) { status.textContent = 'Network error. Try again.'; status.classList.add('contact__status--error'); }
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'SEND MESSAGE'; }
    }
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initMobileNav();
  initScrollAnimations();
  initActiveNav();
  initSmoothScroll();
  initContactForm();
});
