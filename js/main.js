/* ============================================================
   main.js — Stripe-inspired interactive portfolio
   ============================================================ */

/* ---------- Theme Toggle ---------- */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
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

/* ---------- Nav Scroll ---------- */
function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('nav--scrolled', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ---------- Active Nav ---------- */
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
            link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-64px 0px -50% 0px' }
  );

  sections.forEach(s => observer.observe(s));
}

/* ---------- Scroll Animations ---------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0');
          setTimeout(() => {
            entry.target.classList.add('animated');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ---------- Terminal Typing Effect ---------- */
function initTerminal() {
  const textEl = document.getElementById('terminal-text');
  const outputEl = document.getElementById('terminal-output');
  if (!textEl || !outputEl) return;

  const commands = [
    {
      cmd: 'hunar --about',
      output: [
        '<span class="t-info">Name:</span> <span class="t-highlight">Hunar Kaur</span>',
        '<span class="t-info">Role:</span> <span class="t-highlight">Software Engineer @ PayPal</span>',
        '<span class="t-info">Education:</span> <span class="t-highlight">IIIT Delhi</span>',
        '<span class="t-info">Focus:</span> <span class="t-highlight">Backend Systems, Scale, Clean Code</span>',
        '<span class="t-success">Ready to collaborate.</span>',
      ]
    },
    {
      cmd: 'hunar --stats',
      output: [
        '<span class="t-info">Users served:</span>  <span class="t-highlight">50,000,000+</span>',
        '<span class="t-info">Channels:</span>      <span class="t-highlight">Push, Email, In-App</span>',
        '<span class="t-info">Stack:</span>         <span class="t-highlight">Java, Spring Boot, REST</span>',
        '<span class="t-success">All systems operational.</span>',
      ]
    }
  ];

  let cmdIndex = 0;

  function typeCommand(cmd, callback) {
    let i = 0;
    textEl.textContent = '';
    outputEl.innerHTML = '';

    function tick() {
      if (i < cmd.length) {
        textEl.textContent += cmd[i];
        i++;
        setTimeout(tick, 40 + Math.random() * 30);
      } else {
        callback();
      }
    }
    tick();
  }

  function showOutput(lines, callback) {
    let i = 0;
    function nextLine() {
      if (i < lines.length) {
        const div = document.createElement('div');
        div.innerHTML = lines[i];
        div.style.opacity = '0';
        div.style.transform = 'translateX(-5px)';
        outputEl.appendChild(div);

        requestAnimationFrame(() => {
          div.style.transition = 'opacity 0.3s, transform 0.3s';
          div.style.opacity = '1';
          div.style.transform = 'translateX(0)';
        });

        i++;
        setTimeout(nextLine, 120);
      } else {
        callback();
      }
    }
    nextLine();
  }

  function runSequence() {
    const { cmd, output } = commands[cmdIndex % commands.length];
    typeCommand(cmd, () => {
      setTimeout(() => {
        showOutput(output, () => {
          cmdIndex++;
          setTimeout(runSequence, 3000);
        });
      }, 300);
    });
  }

  setTimeout(runSequence, 800);
}

/* ---------- Interactive Card Tilt ---------- */
function initCardTilt() {
  const cards = document.querySelectorAll('.project__card-inner');

  cards.forEach(card => {
    let tiltRaf;
    card.addEventListener('mousemove', (e) => {
      if (tiltRaf) return;
      tiltRaf = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-4px) perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
        tiltRaf = null;
      });
    });

    card.addEventListener('mouseleave', () => {
      if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = null; }
      card.style.transform = '';
    });
  });
}

/* ---------- Hero Card Parallax ---------- */
function initHeroParallax() {
  const card = document.querySelector('.hero__card');
  const hero = document.querySelector('.hero');
  if (!card || !hero) return;

  let heroRaf;
  hero.addEventListener('mousemove', (e) => {
    if (heroRaf) return;
    heroRaf = requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * -6}deg) rotateX(${y * 4}deg)`;
      heroRaf = null;
    });
  });

  hero.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateY(-2deg) rotateX(1deg)';
  });
}

/* ---------- Card Glow (mouse-following) ---------- */
function initCardGlow() {
  const cards = document.querySelectorAll('.project__card-inner, .about__card');

  cards.forEach(card => {
    let glowRaf;
    card.addEventListener('mousemove', (e) => {
      if (glowRaf) return;
      glowRaf = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--glow-x', `${x}px`);
        card.style.setProperty('--glow-y', `${y}px`);
        glowRaf = null;
      });
    });
  });
}

/* ---------- Smooth Anchor Scrolling ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = document.querySelector('.nav').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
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

    form.querySelectorAll('.contact__error').forEach(el => { el.textContent = ''; });
    form.querySelectorAll('.contact__input--invalid').forEach(el => {
      el.classList.remove('contact__input--invalid');
    });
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

    if (!nameVal) {
      const err = document.getElementById('contactNameError');
      if (err) err.textContent = 'Name is required';
      if (name) name.classList.add('contact__input--invalid');
      valid = false;
    }
    if (!emailVal) {
      const err = document.getElementById('contactEmailError');
      if (err) err.textContent = 'Email is required';
      if (email) email.classList.add('contact__input--invalid');
      valid = false;
    } else if (!emailRegex.test(emailVal)) {
      const err = document.getElementById('contactEmailError');
      if (err) err.textContent = 'Please enter a valid email';
      if (email) email.classList.add('contact__input--invalid');
      valid = false;
    }
    if (!messageVal) {
      const err = document.getElementById('contactMessageError');
      if (err) err.textContent = 'Message is required';
      if (message) message.classList.add('contact__input--invalid');
      valid = false;
    }

    if (!valid) return;

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <span class="btn__arrow">&rarr;</span>';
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
        submitBtn.innerHTML = 'Send message <span class="btn__arrow">&rarr;</span>';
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
  initScrollAnimations();
  initTerminal();
  initCardTilt();
  initHeroParallax();
  initSmoothScroll();
  initContactForm();
  initCardGlow();
});
