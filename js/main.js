/* ============================================================
   main.js — Portfolio interactions
   ============================================================ */

/* ---------- Theme Toggle ---------- */
function initTheme() {
  const toggle = document.querySelector('.nav__theme-toggle');
  const html = document.documentElement;

  const saved = localStorage.getItem('theme');
  if (saved) {
    html.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }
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

/* ---------- Nav Scroll Effect ---------- */
function initNavScroll() {
  const hero = document.querySelector('#hero');
  const nav = document.querySelector('#nav');
  if (!hero || !nav) return;

  const navHeight = nav.offsetHeight;

  const observer = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle('nav--scrolled', !entry.isIntersecting);
    },
    { rootMargin: `-${navHeight}px 0px 0px 0px` }
  );

  observer.observe(hero);
}

/* ---------- Active Nav Link ---------- */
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
            link.classList.toggle(
              'nav__link--active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-64px 0px -50% 0px' }
  );

  sections.forEach(section => observer.observe(section));
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal--left, .reveal--right');

  if (reveals.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach(el => revealObserver.observe(el));
  }

  // Stagger containers
  const containers = document.querySelectorAll(
    '.about__maxims, .projects__grid, .skills__grid, .timeline'
  );

  if (containers.length) {
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.stagger-item');
            items.forEach((item, i) => {
              setTimeout(() => {
                item.classList.add('stagger-item--visible');
              }, i * 100);
            });
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    containers.forEach(el => staggerObserver.observe(el));
  }
}

/* ---------- Hero Letter Reveal ---------- */
function initHeroReveal() {
  const heroName = document.querySelector('.hero__name');
  const heroNameText = document.querySelector('.hero__name-text');
  if (!heroName || !heroNameText) return;

  const text = heroNameText.textContent;
  heroNameText.style.display = 'none';

  const letters = [];
  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    if (text[i] === ' ') {
      span.className = 'hero__letter hero__letter--space';
      span.innerHTML = '&nbsp;';
    } else {
      span.className = 'hero__letter';
      span.textContent = text[i];
    }
    span.style.transitionDelay = `${i * 50}ms`;
    heroName.appendChild(span);
    letters.push(span);
  }

  setTimeout(() => {
    letters.forEach(span => span.classList.add('hero__letter--visible'));
  }, 200);
}

/* ---------- Hero Typewriter ---------- */
function initTypewriter() {
  const el = document.querySelector('.hero__typewriter');
  if (!el) return;

  const text = 'Software Engineer @ PayPal \u00b7 IIIT Delhi Alumna';
  const nameText = document.querySelector('.hero__name-text');
  const nameLen = nameText ? nameText.textContent.length : 10;
  const startDelay = 200 + (nameLen * 50) + 400;

  let i = 0;
  setTimeout(() => {
    function type() {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
        setTimeout(type, 35);
      } else {
        const ctas = document.querySelector('.hero__ctas');
        if (ctas) ctas.classList.add('hero__ctas--visible');
      }
    }
    type();
  }, startDelay);
}

/* ---------- Timeline Scroll Draw ---------- */
function initTimelineDraw() {
  const timeline = document.querySelector('.timeline');
  const progress = document.querySelector('.timeline__progress');
  if (!timeline || !progress) return;

  function onScroll() {
    const rect = timeline.getBoundingClientRect();
    const viewH = window.innerHeight;

    if (rect.top >= viewH) {
      progress.style.height = '0%';
    } else if (rect.bottom <= 0) {
      progress.style.height = '100%';
    } else {
      const scrolled = viewH - rect.top;
      const total = rect.height + viewH;
      const pct = Math.min(Math.max((scrolled / total) * 100, 0), 100);
      progress.style.height = `${pct}%`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Magnetic Cursor ---------- */
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.hero__ctas .btn');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.15;
      const dy = (e.clientY - cy) * 0.15;
      const maxMove = 4;
      const x = Math.max(-maxMove, Math.min(maxMove, dx));
      const y = Math.max(-maxMove, Math.min(maxMove, dy));
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    form.querySelectorAll('.contact__error').forEach(el => { el.textContent = ''; });
    form.querySelectorAll('.contact__input--invalid').forEach(el => {
      el.classList.remove('contact__input--invalid');
    });
    const status = document.querySelector('#contactStatus');
    if (status) {
      status.textContent = '';
      status.className = 'contact__status';
    }

    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');
    const nameVal = name ? name.value.trim() : '';
    const emailVal = email ? email.value.trim() : '';
    const messageVal = message ? message.value.trim() : '';

    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameVal) {
      const err = document.querySelector('#contactNameError');
      if (err) err.textContent = 'Name is required';
      if (name) name.classList.add('contact__input--invalid');
      valid = false;
    }
    if (!emailVal) {
      const err = document.querySelector('#contactEmailError');
      if (err) err.textContent = 'Email is required';
      if (email) email.classList.add('contact__input--invalid');
      valid = false;
    } else if (!emailRegex.test(emailVal)) {
      const err = document.querySelector('#contactEmailError');
      if (err) err.textContent = 'Please enter a valid email';
      if (email) email.classList.add('contact__input--invalid');
      valid = false;
    }
    if (!messageVal) {
      const err = document.querySelector('#contactMessageError');
      if (err) err.textContent = 'Message is required';
      if (message) message.classList.add('contact__input--invalid');
      valid = false;
    }

    if (!valid) return;

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameVal, email: emailVal, message: messageVal }),
      });
      const data = await res.json();

      if (res.ok) {
        if (status) {
          status.textContent = 'Message sent successfully!';
          status.classList.add('contact__status--success');
        }
        form.reset();
      } else {
        if (status) {
          status.textContent = data.error || 'Something went wrong. Please try again.';
          status.classList.add('contact__status--error');
        }
      }
    } catch {
      if (status) {
        status.textContent = 'Network error. Please try again.';
        status.classList.add('contact__status--error');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    }
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initNavScroll();
  initActiveNav();
  initScrollReveal();
  initHeroReveal();
  initTypewriter();
  initTimelineDraw();
  initMagneticButtons();
  initContactForm();
});
