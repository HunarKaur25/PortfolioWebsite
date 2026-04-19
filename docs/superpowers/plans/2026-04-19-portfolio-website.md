# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page portfolio website for Hunar Kaur with "Editorial Boldness with Warmth" design — warm parchment canvas, Playfair Display + General Sans typography, violet/rose accents, expressive scroll animations, light/dark themes, and a contact form backend.

**Architecture:** Vanilla HTML/CSS/JS single-page site served by a Node.js/Express backend. All design tokens live in CSS custom properties with theme switching via `data-theme` attribute. Animations use Intersection Observer + CSS transitions. Contact form posts to an Express API endpoint.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript, Node.js, Express, nodemailer

**Spec:** `docs/superpowers/specs/2026-04-16-portfolio-website-design.md`

---

## File Map

| File | Responsibility |
|------|---------------|
| `index.html` | All HTML — semantic structure, all 6 sections, nav, footer |
| `css/style.css` | Design tokens, base styles, component styles, responsive breakpoints, themes, animation keyframes |
| `js/main.js` | Theme toggle, scroll animations (IntersectionObserver), hero animations (letter reveal, typewriter), timeline scroll draw, magnetic cursor, mobile nav, contact form submission |
| `server.js` | Express server — serves static files, `POST /api/contact` endpoint with validation and nodemailer |
| `package.json` | Node project config with express and nodemailer dependencies |

---

## Task 1: Project Scaffolding & Dev Server

**Files:**
- Create: `package.json`
- Create: `server.js`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "hunar-portfolio",
  "version": "1.0.0",
  "description": "Portfolio website for Hunar Kaur",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "express": "^4.21.0",
    "nodemailer": "^6.9.0"
  }
}
```

- [ ] **Step 2: Create minimal server.js**

```js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('.'));
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

- [ ] **Step 3: Install dependencies**

Run: `npm install`
Expected: `node_modules/` created, `package-lock.json` generated

- [ ] **Step 4: Create .gitignore**

```
node_modules/
.env
```

- [ ] **Step 5: Create placeholder index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hunar Kaur — Software Engineer</title>
</head>
<body>
  <h1>Hunar Kaur</h1>
</body>
</html>
```

- [ ] **Step 6: Verify dev server works**

Run: `npm run dev`
Open: `http://localhost:3000`
Expected: Page shows "Hunar Kaur" heading

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json server.js index.html .gitignore
git commit -m "feat: scaffold project with Express dev server"
```

---

## Task 2: CSS Design Tokens & Base Styles

**Files:**
- Create: `css/style.css`
- Modify: `index.html` (add stylesheet link + font imports)

- [ ] **Step 1: Create css/style.css with design tokens**

```css
/* ===== FONTS ===== */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=JetBrains+Mono:wght@400&display=swap');
@import url('https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap');

/* ===== DESIGN TOKENS ===== */
:root {
  /* Light theme (default) */
  --bg-primary: #F5F4ED;
  --bg-surface: #FAF9F5;
  --text-primary: #1A1A2E;
  --text-secondary: #5E5D59;
  --text-tertiary: #87867F;
  --accent-primary: #7C3AED;
  --accent-secondary: #E879A8;
  --border-default: #E8E6DC;
  --border-subtle: #F0EEE6;
  --success: #10B981;
  --error: #B53333;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  --space-4xl: 96px;

  /* Typography */
  --font-serif: 'Playfair Display', Georgia, serif;
  --font-sans: 'General Sans', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Shadows */
  --shadow-1: 0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-2: 0 8px 24px rgba(124, 58, 237, 0.08);
  --shadow-3: 0 4px 16px rgba(0, 0, 0, 0.1);
  --shadow-whisper: 0 4px 24px rgba(0, 0, 0, 0.05);

  /* Layout */
  --max-width: 1120px;
  --nav-height: 64px;

  /* Transitions */
  --transition-fast: 200ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 500ms ease-out;
}

/* Dark theme */
[data-theme="dark"] {
  --bg-primary: #141413;
  --bg-surface: #30302E;
  --text-primary: #FAF9F5;
  --text-secondary: #B0AEA5;
  --text-tertiary: #87867F;
  --border-default: #30302E;
  --border-subtle: #3D3D3A;
}

/* ===== RESET & BASE ===== */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: var(--nav-height);
}

body {
  font-family: var(--font-sans);
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-primary);
  background-color: var(--bg-primary);
  transition: background-color var(--transition-base), color var(--transition-base);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: var(--accent-primary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--accent-secondary);
}

/* ===== ACCESSIBILITY ===== */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  top: -100%;
  left: var(--space-md);
  padding: var(--space-sm) var(--space-md);
  background: var(--accent-primary);
  color: #fff;
  border-radius: 0 0 8px 8px;
  z-index: 1000;
  font-size: 14px;
  font-weight: 500;
}

.skip-link:focus {
  top: 0;
}

*:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

/* ===== TYPOGRAPHY ===== */
h1, h2, h3, h4 {
  font-family: var(--font-serif);
  line-height: 1.15;
}

.section__overline {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--accent-primary);
  letter-spacing: 0.5px;
  margin-bottom: var(--space-md);
}

.section__title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: var(--space-xl);
}

/* ===== LAYOUT ===== */
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3xl);
}

section {
  padding: var(--space-4xl) 0;
}

/* ===== BUTTONS ===== */
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast), background-color var(--transition-fast);
}

.btn:hover {
  transform: translateY(-1px);
}

.btn--primary {
  background-color: var(--accent-primary);
  color: #fff;
}

.btn--primary:hover {
  background-color: #6D28D9;
  box-shadow: var(--shadow-2);
}

.btn--outline {
  background-color: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-default);
}

.btn--outline:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.btn--small {
  font-size: 13px;
  padding: 8px 16px;
  border-radius: 8px;
}

/* ===== TAGS ===== */
.tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 20px;
  background-color: rgba(124, 58, 237, 0.15);
  color: var(--accent-primary);
}

/* ===== CARDS ===== */
.card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: var(--space-lg);
  box-shadow: var(--shadow-1);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-2);
}

/* ===== DARK SECTIONS ===== */
.section--dark {
  background-color: #141413;
  color: #FAF9F5;
}

.section--dark .section__overline {
  color: var(--accent-primary);
}

.section--dark .section__title {
  color: #FAF9F5;
}

/* ===== REDUCED MOTION ===== */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .container {
    padding: 0 var(--space-2xl);
  }

  .section__title {
    font-size: 36px;
  }

  section {
    padding: var(--space-3xl) 0;
  }
}

@media (max-width: 640px) {
  .container {
    padding: 0 var(--space-lg);
  }

  .section__title {
    font-size: 28px;
  }
}
```

- [ ] **Step 2: Update index.html to link stylesheet**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hunar Kaur — Software Engineer</title>
  <meta name="description" content="Hunar Kaur — Backend-focused Software Engineer at PayPal. IIIT Delhi Alumna. Building scalable communication systems for 50M+ users.">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <main id="main">
    <h1>Hunar Kaur</h1>
  </main>
</body>
</html>
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: Parchment background (#F5F4ED), Playfair Display heading, General Sans body text visible

- [ ] **Step 4: Commit**

```bash
git add css/style.css index.html
git commit -m "feat: add CSS design tokens, base styles, and typography"
```

---

## Task 3: Navigation

**Files:**
- Modify: `index.html` (add nav markup)
- Modify: `css/style.css` (add nav styles)

- [ ] **Step 1: Add navigation HTML to index.html**

Add before `<main>`:

```html
<header class="nav" id="nav">
  <div class="nav__inner container">
    <a href="#hero" class="nav__logo">Hunar Kaur</a>
    <button class="nav__toggle" aria-label="Open menu" aria-expanded="false">
      <span class="nav__hamburger"></span>
    </button>
    <nav class="nav__menu" aria-label="Main navigation">
      <ul class="nav__list">
        <li><a href="#hero" class="nav__link nav__link--active">Home</a></li>
        <li><a href="#about" class="nav__link">About</a></li>
        <li><a href="#experience" class="nav__link">Experience</a></li>
        <li><a href="#projects" class="nav__link">Projects</a></li>
        <li><a href="#skills" class="nav__link">Skills</a></li>
        <li><a href="#contact" class="nav__link">Contact</a></li>
      </ul>
    </nav>
    <button class="nav__theme-toggle" aria-label="Toggle dark mode">
      <svg class="nav__theme-icon nav__theme-icon--sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
      <svg class="nav__theme-icon nav__theme-icon--moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    </button>
  </div>
</header>
```

- [ ] **Step 2: Add navigation CSS**

Append to `css/style.css` before the responsive section:

```css
/* ===== NAVIGATION ===== */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  background-color: rgba(245, 244, 237, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  z-index: 100;
  transition: border-color var(--transition-base), background-color var(--transition-base);
  border-bottom: 1px solid transparent;
}

.nav--scrolled {
  border-bottom-color: var(--border-default);
}

[data-theme="dark"] .nav {
  background-color: rgba(20, 20, 19, 0.85);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.nav__logo {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.nav__logo:hover {
  color: var(--text-primary);
}

.nav__list {
  display: flex;
  list-style: none;
  gap: var(--space-xl);
}

.nav__link {
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
  color: var(--text-secondary);
  position: relative;
  padding: 4px 0;
}

.nav__link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--accent-primary);
  transition: width var(--transition-fast);
}

.nav__link:hover,
.nav__link--active {
  color: var(--text-primary);
}

.nav__link--active::after {
  width: 100%;
}

.nav__theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid var(--border-default);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.nav__theme-toggle:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.nav__theme-icon--moon {
  display: none;
}

[data-theme="dark"] .nav__theme-icon--sun {
  display: none;
}

[data-theme="dark"] .nav__theme-icon--moon {
  display: block;
}

.nav__toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
}

.nav__hamburger,
.nav__hamburger::before,
.nav__hamburger::after {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--text-primary);
  border-radius: 2px;
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}

.nav__hamburger {
  position: relative;
}

.nav__hamburger::before,
.nav__hamburger::after {
  content: '';
  position: absolute;
  left: 0;
}

.nav__hamburger::before {
  top: -7px;
}

.nav__hamburger::after {
  top: 7px;
}

.nav__toggle[aria-expanded="true"] .nav__hamburger {
  background-color: transparent;
}

.nav__toggle[aria-expanded="true"] .nav__hamburger::before {
  top: 0;
  transform: rotate(45deg);
}

.nav__toggle[aria-expanded="true"] .nav__hamburger::after {
  top: 0;
  transform: rotate(-45deg);
}
```

- [ ] **Step 3: Add nav responsive/mobile styles**

Add inside the `@media (max-width: 640px)` block:

```css
.nav__toggle {
  display: flex;
}

.nav__menu {
  position: fixed;
  top: var(--nav-height);
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--transition-base), visibility var(--transition-base);
}

.nav__menu--open {
  opacity: 1;
  visibility: visible;
}

.nav__list {
  flex-direction: column;
  align-items: center;
  gap: var(--space-xl);
}

.nav__link {
  font-size: 24px;
}
```

- [ ] **Step 4: Verify navigation renders**

Run dev server. Expected: Fixed top nav with logo left, links center, theme toggle right. On resize to mobile width, hamburger button appears.

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add fixed navigation with glass-morphism and mobile hamburger"
```

---

## Task 4: Hero Section

**Files:**
- Modify: `index.html` (add hero markup)
- Modify: `css/style.css` (add hero styles)

- [ ] **Step 1: Add hero HTML inside `<main>`**

```html
<section class="hero" id="hero">
  <div class="hero__inner container">
    <div class="hero__content">
      <h1 class="hero__name" aria-label="Hunar Kaur">
        <!-- JS will populate individual letter spans -->
        <span class="hero__name-text">Hunar Kaur</span>
      </h1>
      <p class="hero__subtitle">
        <span class="hero__typewriter"></span><span class="hero__cursor">|</span>
      </p>
      <div class="hero__ctas">
        <a href="#projects" class="btn btn--primary">View My Work</a>
        <a href="#contact" class="btn btn--outline">Get In Touch</a>
      </div>
    </div>
    <div class="hero__image-wrapper">
      <img src="resources/hunar.jpg" alt="Hunar Kaur — Software Engineer" class="hero__image" loading="eager">
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add hero CSS**

```css
/* ===== HERO ===== */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: var(--nav-height);
}

.hero__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3xl);
  width: 100%;
}

.hero__content {
  flex: 1;
  max-width: 640px;
}

.hero__name-text {
  font-family: var(--font-serif);
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 700;
  line-height: 1.05;
  background: linear-gradient(135deg, #7C3AED, #E879A8);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

.hero__name .hero__letter {
  display: inline-block;
  opacity: 0;
  transform: translateY(20px);
  -webkit-text-fill-color: transparent;
  background: linear-gradient(135deg, #7C3AED, #E879A8);
  -webkit-background-clip: text;
  background-clip: text;
}

.hero__name .hero__letter--visible {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.hero__name .hero__letter--space {
  width: 0.3em;
}

.hero__subtitle {
  font-family: var(--font-sans);
  font-size: 20px;
  color: var(--text-secondary);
  margin-top: var(--space-lg);
  min-height: 32px;
}

.hero__cursor {
  animation: blink 1s step-end infinite;
  color: var(--accent-primary);
  font-weight: 300;
}

@keyframes blink {
  50% { opacity: 0; }
}

.hero__ctas {
  display: flex;
  gap: var(--space-md);
  margin-top: var(--space-xl);
  opacity: 0;
  transform: translateY(20px);
}

.hero__ctas--visible {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.hero__image-wrapper {
  flex-shrink: 0;
  width: 320px;
  height: 320px;
  border-radius: 32px;
  overflow: hidden;
  box-shadow: var(--shadow-whisper);
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 1024px) {
  .hero__image-wrapper {
    width: 260px;
    height: 260px;
  }
}

@media (max-width: 640px) {
  .hero {
    min-height: auto;
    padding-top: calc(var(--nav-height) + var(--space-2xl));
    padding-bottom: var(--space-2xl);
  }

  .hero__inner {
    flex-direction: column-reverse;
    text-align: center;
  }

  .hero__image-wrapper {
    width: 200px;
    height: 200px;
    border-radius: 24px;
  }

  .hero__ctas {
    justify-content: center;
  }
}
```

- [ ] **Step 3: Verify hero layout**

Expected: Name with gradient text, subtitle area (empty — JS fills it later), two CTA buttons, photo on right. Stacked on mobile.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add hero section with gradient name and photo"
```

---

## Task 5: About Section

**Files:**
- Modify: `index.html` (add about markup)
- Modify: `css/style.css` (add about styles)

- [ ] **Step 1: Add about HTML after hero section**

```html
<section class="about" id="about">
  <div class="container">
    <p class="section__overline">About</p>
    <h2 class="section__title">Building for 50M+ users</h2>
    <p class="about__body">
      Backend-focused software engineer specializing in scalable communication systems.
      With 2+ years at PayPal building push notifications, in-app alerts, and real-time
      messaging infrastructure, I bring a user-centric perspective shaped by prior UI/UX
      design experience. IIIT Delhi alumna with a B.Tech in Computer Science and Applied
      Mathematics.
    </p>
    <div class="about__maxims">
      <div class="card about__maxim">
        <h3 class="about__maxim-title">Simplicity is the ultimate sophistication</h3>
        <p class="about__maxim-desc">Code reads like prose. Obsessing over naming, structure, and clarity.</p>
      </div>
      <div class="card about__maxim">
        <h3 class="about__maxim-title">Ship early, iterate always</h3>
        <p class="about__maxim-desc">Get a solid v1 out, gather feedback, iterate relentlessly.</p>
      </div>
      <div class="card about__maxim">
        <h3 class="about__maxim-title">Engineer for humans first</h3>
        <p class="about__maxim-desc">Designing with the end user in mind. Developer experiences matter too.</p>
      </div>
      <div class="card about__maxim">
        <h3 class="about__maxim-title">Leave it better than you found it</h3>
        <p class="about__maxim-desc">Every PR is an opportunity for incremental improvement.</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add about CSS**

```css
/* ===== ABOUT ===== */
.about__body {
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-secondary);
  max-width: 680px;
  margin-bottom: var(--space-2xl);
}

.about__maxims {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
}

.about__maxim-title {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  margin-bottom: var(--space-sm);
  color: var(--text-primary);
}

.about__maxim-desc {
  font-size: 15px;
  color: var(--text-secondary);
}

.about__maxim:hover {
  box-shadow: 0 0 0 1px var(--accent-primary);
}

@media (max-width: 640px) {
  .about__maxims {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Verify about section**

Expected: Overline in violet, serif heading, body text with max-width, 2x2 card grid with maxims. Cards lift on hover.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add about section with engineering maxims grid"
```

---

## Task 6: Experience Section (Dark)

**Files:**
- Modify: `index.html` (add experience markup)
- Modify: `css/style.css` (add experience/timeline styles)

- [ ] **Step 1: Add experience HTML**

```html
<section class="experience section--dark" id="experience">
  <div class="container">
    <p class="section__overline">Experience</p>
    <h2 class="section__title">Where I've Worked</h2>
    <div class="timeline">
      <div class="timeline__line">
        <div class="timeline__progress"></div>
      </div>
      <div class="timeline__entry timeline__entry--right">
        <div class="timeline__dot"></div>
        <div class="timeline__content">
          <h3 class="timeline__role">Software Engineer 1</h3>
          <p class="timeline__meta">PayPal &middot; Jul 2024 &ndash; Present</p>
          <p class="timeline__desc">Building backend services for the Communications Hub — push notifications, in-app alerts, and out-of-badge alerts serving 50M+ users globally.</p>
          <div class="timeline__tags">
            <span class="tag">Java</span>
            <span class="tag">Spring Boot</span>
            <span class="tag">REST APIs</span>
            <span class="tag">Push Notifications</span>
          </div>
        </div>
      </div>
      <div class="timeline__entry timeline__entry--left">
        <div class="timeline__dot"></div>
        <div class="timeline__content">
          <h3 class="timeline__role">Software Engineer Intern</h3>
          <p class="timeline__meta">PayPal &middot; May 2023 &ndash; Jul 2023</p>
          <p class="timeline__desc">Reduced latency for notification delivery APIs via advanced caching strategies. Received a return offer leading to full-time position.</p>
          <div class="timeline__tags">
            <span class="tag">Java</span>
            <span class="tag">Caching</span>
            <span class="tag">API Optimization</span>
          </div>
        </div>
      </div>
      <div class="timeline__entry timeline__entry--right">
        <div class="timeline__dot"></div>
        <div class="timeline__content">
          <h3 class="timeline__role">UI Designer Intern</h3>
          <p class="timeline__meta">ScrapUncle &middot; Jun 2022 &ndash; Aug 2022</p>
          <p class="timeline__desc">Designed high-fidelity prototypes and improved end-to-end UX for customers using Figma and Canva.</p>
          <div class="timeline__tags">
            <span class="tag">Figma</span>
            <span class="tag">Canva</span>
            <span class="tag">UI/UX</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add experience/timeline CSS**

```css
/* ===== EXPERIENCE / TIMELINE ===== */
.timeline {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
}

.timeline__line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background-color: #3D3D3A;
  transform: translateX(-50%);
}

.timeline__progress {
  width: 100%;
  height: 0%;
  background-color: var(--accent-primary);
  transition: height 0.1s linear;
}

.timeline__entry {
  position: relative;
  width: 50%;
  padding: var(--space-xl) var(--space-2xl);
}

.timeline__entry--left {
  padding-right: var(--space-3xl);
  text-align: right;
}

.timeline__entry--right {
  margin-left: 50%;
  padding-left: var(--space-3xl);
}

.timeline__dot {
  position: absolute;
  top: var(--space-xl);
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: var(--accent-primary);
  border: 3px solid #141413;
}

.timeline__entry--left .timeline__dot {
  right: -7px;
}

.timeline__entry--right .timeline__dot {
  left: -7px;
}

.timeline__role {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 600;
  color: #FAF9F5;
  margin-bottom: var(--space-sm);
}

.timeline__meta {
  font-family: var(--font-sans);
  font-size: 15px;
  color: #B0AEA5;
  margin-bottom: var(--space-md);
}

.timeline__desc {
  font-size: 17px;
  line-height: 1.6;
  color: #B0AEA5;
  margin-bottom: var(--space-md);
}

.timeline__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.timeline__entry--left .timeline__tags {
  justify-content: flex-end;
}

@media (max-width: 640px) {
  .timeline__line {
    left: 16px;
  }

  .timeline__entry,
  .timeline__entry--left,
  .timeline__entry--right {
    width: 100%;
    margin-left: 0;
    padding-left: 48px;
    padding-right: 0;
    text-align: left;
  }

  .timeline__entry--left .timeline__tags {
    justify-content: flex-start;
  }

  .timeline__dot,
  .timeline__entry--left .timeline__dot,
  .timeline__entry--right .timeline__dot {
    left: 9px;
    right: auto;
  }
}
```

- [ ] **Step 3: Verify experience section**

Expected: Dark background (#141413), vertical timeline centered with alternating left/right entries, violet dots on the line, violet pill tags.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add experience timeline on dark background"
```

---

## Task 7: Projects Section

**Files:**
- Modify: `index.html` (add projects markup)
- Modify: `css/style.css` (add projects styles)

- [ ] **Step 1: Add projects HTML**

```html
<section class="projects" id="projects">
  <div class="container">
    <p class="section__overline">Projects</p>
    <h2 class="section__title">Things I've Built</h2>
    <div class="projects__grid">
      <div class="card projects__card">
        <h3 class="projects__name">PayPal Communications Hub</h3>
        <p class="projects__year">2024</p>
        <p class="projects__desc">Backend notification services powering push notifications, in-app alerts, and real-time messaging for PayPal's global platform.</p>
        <div class="projects__tags">
          <span class="tag">Java</span>
          <span class="tag">Spring Boot</span>
          <span class="tag">REST APIs</span>
          <span class="tag">Scalability</span>
        </div>
        <p class="projects__internal">Internal Project</p>
      </div>
      <div class="card projects__card">
        <h3 class="projects__name">Dukh Bank</h3>
        <p class="projects__year">2023</p>
        <p class="projects__desc">Multi-user database management system with role-based access control, transaction management, and full-stack architecture.</p>
        <div class="projects__tags">
          <span class="tag">Java</span>
          <span class="tag">DBMS</span>
          <span class="tag">Security</span>
        </div>
        <a href="https://github.com/HunarKaur25/Dukh_Bank" target="_blank" rel="noopener noreferrer" class="btn btn--small btn--outline projects__link">
          GitHub <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <div class="card projects__card">
        <h3 class="projects__name">Hybrid Entertainment Recommender</h3>
        <p class="projects__year">2023</p>
        <p class="projects__desc">Age-and-context-sensitive recommendation engine combining content-based and collaborative filtering with spell-correcting search.</p>
        <div class="projects__tags">
          <span class="tag">Python</span>
          <span class="tag">Jupyter</span>
          <span class="tag">ML</span>
        </div>
        <a href="https://github.com/HunarKaur25/Age-and-Context-Sensitive-Hybrid-Entertaintment-Recommender-System" target="_blank" rel="noopener noreferrer" class="btn btn--small btn--outline projects__link">
          GitHub <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <div class="card projects__card">
        <h3 class="projects__name">Course Similarity Evaluator</h3>
        <p class="projects__year">2022</p>
        <p class="projects__desc">NLP-based tool for identifying overlapping coursework and content similarity between academic courses.</p>
        <div class="projects__tags">
          <span class="tag">Python</span>
          <span class="tag">NLP</span>
          <span class="tag">Jupyter</span>
        </div>
        <a href="https://github.com/HunarKaur25/Course-Similarity-Evaluator" target="_blank" rel="noopener noreferrer" class="btn btn--small btn--outline projects__link">
          GitHub <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <div class="card projects__card">
        <h3 class="projects__name">Assembler-Simulator</h3>
        <p class="projects__year">2022</p>
        <p class="projects__desc">Custom assembler and simulator for low-level machine code execution, built as a Computer Organization project.</p>
        <div class="projects__tags">
          <span class="tag">Python</span>
          <span class="tag">Computer Architecture</span>
        </div>
        <a href="https://github.com/HunarKaur25/Assembler-Simulator" target="_blank" rel="noopener noreferrer" class="btn btn--small btn--outline projects__link">
          GitHub <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <div class="card projects__card">
        <h3 class="projects__name">Snakes and Ladders</h3>
        <p class="projects__year">2021</p>
        <p class="projects__desc">Asset-rich digital implementation of the classic board game with object-oriented design and interactive gameplay.</p>
        <div class="projects__tags">
          <span class="tag">Java</span>
          <span class="tag">OOP</span>
          <span class="tag">Game Dev</span>
        </div>
        <a href="https://github.com/HunarKaur25/Snakes-and-Ladders" target="_blank" rel="noopener noreferrer" class="btn btn--small btn--outline projects__link">
          GitHub <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add projects CSS**

```css
/* ===== PROJECTS ===== */
.projects__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.projects__card {
  display: flex;
  flex-direction: column;
}

.projects__name {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-xs);
}

.projects__year {
  font-family: var(--font-sans);
  font-size: 13px;
  color: var(--text-tertiary);
  margin-bottom: var(--space-md);
}

.projects__desc {
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-secondary);
  margin-bottom: var(--space-md);
  flex-grow: 1;
}

.projects__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.projects__link {
  align-self: flex-start;
}

.projects__internal {
  font-family: var(--font-sans);
  font-size: 13px;
  color: var(--text-tertiary);
  font-style: italic;
}

@media (max-width: 1024px) {
  .projects__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .projects__grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Verify projects section**

Expected: 3-column card grid on desktop. Each card has title, year, description, tech tags, GitHub link. Cards lift on hover with violet shadow.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add projects section with 6 project cards"
```

---

## Task 8: Skills Section (Dark)

**Files:**
- Modify: `index.html` (add skills markup)
- Modify: `css/style.css` (add skills styles)

- [ ] **Step 1: Add skills HTML**

```html
<section class="skills section--dark" id="skills">
  <div class="container">
    <p class="section__overline">Skills</p>
    <h2 class="section__title">Technologies & Tools</h2>
    <div class="skills__grid">
      <div class="skills__group">
        <h3 class="skills__category">Programming</h3>
        <div class="skills__pills">
          <span class="tag">Java</span>
          <span class="tag">Python</span>
        </div>
      </div>
      <div class="skills__group">
        <h3 class="skills__category">Backend</h3>
        <div class="skills__pills">
          <span class="tag">Spring Boot</span>
          <span class="tag">REST APIs</span>
          <span class="tag">System Caching</span>
          <span class="tag">Low-Latency API Optimization</span>
          <span class="tag">Scalability</span>
        </div>
      </div>
      <div class="skills__group">
        <h3 class="skills__category">Data Science</h3>
        <div class="skills__pills">
          <span class="tag">Jupyter</span>
          <span class="tag">Recommender Systems</span>
        </div>
      </div>
      <div class="skills__group">
        <h3 class="skills__category">Design</h3>
        <div class="skills__pills">
          <span class="tag">Figma</span>
          <span class="tag">Canva</span>
          <span class="tag">High-Fidelity Prototyping</span>
          <span class="tag">UI/UX</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add skills CSS**

```css
/* ===== SKILLS ===== */
.skills__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-2xl);
}

.skills__category {
  font-family: var(--font-sans);
  font-size: 20px;
  font-weight: 600;
  color: #FAF9F5;
  margin-bottom: var(--space-md);
}

.skills__pills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

@media (max-width: 640px) {
  .skills__grid {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }
}
```

- [ ] **Step 3: Verify skills section**

Expected: Dark background, 2-column layout with category labels and violet pill tags.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add skills section with categorized pill badges"
```

---

## Task 9: Contact Section & Footer

**Files:**
- Modify: `index.html` (add contact + footer markup)
- Modify: `css/style.css` (add contact + footer styles)

- [ ] **Step 1: Add contact HTML**

```html
<section class="contact" id="contact">
  <div class="container">
    <p class="section__overline">Contact</p>
    <h2 class="section__title">Let's Connect</h2>
    <div class="contact__inner">
      <form class="contact__form" id="contactForm" novalidate>
        <div class="contact__field">
          <label for="contactName" class="contact__label">Name</label>
          <input type="text" id="contactName" name="name" class="contact__input" required autocomplete="name">
          <p class="contact__error" id="contactNameError" aria-live="polite"></p>
        </div>
        <div class="contact__field">
          <label for="contactEmail" class="contact__label">Email</label>
          <input type="email" id="contactEmail" name="email" class="contact__input" required autocomplete="email">
          <p class="contact__error" id="contactEmailError" aria-live="polite"></p>
        </div>
        <div class="contact__field">
          <label for="contactMessage" class="contact__label">Message</label>
          <textarea id="contactMessage" name="message" class="contact__input contact__textarea" rows="4" required></textarea>
          <p class="contact__error" id="contactMessageError" aria-live="polite"></p>
        </div>
        <button type="submit" class="btn btn--primary contact__submit">Send Message</button>
        <p class="contact__status" id="contactStatus" aria-live="polite"></p>
      </form>
      <div class="contact__info">
        <h3 class="contact__info-title">Get in touch</h3>
        <p class="contact__info-text">Open to opportunities, freelance projects, and mentoring aspiring engineers. I'll respond within 24 hours.</p>
        <ul class="contact__links">
          <li>
            <a href="mailto:hunarkaur25@gmail.com" class="contact__link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              hunarkaur25@gmail.com
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/hunar-kaur-229067242/" target="_blank" rel="noopener noreferrer" class="contact__link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/HunarKaur25" target="_blank" rel="noopener noreferrer" class="contact__link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add footer HTML after `</main>` closing tag**

```html
<footer class="footer">
  <div class="container footer__inner">
    <p class="footer__text">Designed &amp; built by Hunar Kaur</p>
    <div class="footer__links">
      <a href="https://github.com/HunarKaur25" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="footer__link">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
      </a>
      <a href="https://www.linkedin.com/in/hunar-kaur-229067242/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="footer__link">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
      </a>
      <a href="mailto:hunarkaur25@gmail.com" aria-label="Email" class="footer__link">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
      </a>
    </div>
    <p class="footer__copyright">&copy; 2026 Hunar Kaur. All rights reserved.</p>
  </div>
</footer>
```

- [ ] **Step 3: Add contact + footer CSS**

```css
/* ===== CONTACT ===== */
.contact__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
  align-items: start;
}

.contact__field {
  margin-bottom: var(--space-lg);
}

.contact__label {
  display: block;
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: var(--space-sm);
}

.contact__input {
  width: 100%;
  font-family: var(--font-sans);
  font-size: 16px;
  padding: 12px 16px;
  border: 1px solid var(--border-default);
  border-radius: 12px;
  background-color: var(--bg-surface);
  color: var(--text-primary);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.contact__input:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.2);
}

.contact__textarea {
  resize: vertical;
  min-height: 120px;
}

.contact__error {
  font-size: 13px;
  color: var(--error);
  margin-top: var(--space-xs);
  min-height: 18px;
}

.contact__input--invalid {
  border-color: var(--error);
}

.contact__status {
  margin-top: var(--space-md);
  font-size: 15px;
  min-height: 24px;
}

.contact__status--success {
  color: var(--success);
}

.contact__status--error {
  color: var(--error);
}

.contact__info-title {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 600;
  margin-bottom: var(--space-md);
}

.contact__info-text {
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: var(--space-xl);
}

.contact__links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.contact__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: 16px;
  color: var(--text-secondary);
}

.contact__link:hover {
  color: var(--accent-primary);
}

/* ===== FOOTER ===== */
.footer {
  background-color: #141413;
  padding: var(--space-2xl) 0;
}

.footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
}

.footer__text {
  font-size: 14px;
  color: #B0AEA5;
}

.footer__links {
  display: flex;
  gap: var(--space-lg);
}

.footer__link {
  color: #B0AEA5;
  transition: color var(--transition-fast);
}

.footer__link:hover {
  color: var(--accent-primary);
}

.footer__copyright {
  font-size: 13px;
  color: #87867F;
}

@media (max-width: 640px) {
  .contact__inner {
    grid-template-columns: 1fr;
    gap: var(--space-2xl);
  }
}
```

- [ ] **Step 4: Verify contact and footer**

Expected: Two-column layout with form on left, info on right. Dark footer at bottom. Form fields have warm styling and violet focus ring.

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add contact form, social links, and footer"
```

---

## Task 10: JavaScript — Theme Toggle, Mobile Nav, Nav Scroll

**Files:**
- Create: `js/main.js`
- Modify: `index.html` (add script tag)

- [ ] **Step 1: Create js/main.js with theme toggle and nav logic**

```js
// ===== THEME TOGGLE =====
function initTheme() {
  const toggle = document.querySelector('.nav__theme-toggle');
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (stored) {
    document.documentElement.setAttribute('data-theme', stored);
  } else if (prefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

// ===== MOBILE NAV =====
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  const links = menu.querySelectorAll('.nav__link');

  toggleBtn.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !expanded);
    menu.classList.toggle('nav__menu--open');
    document.body.style.overflow = expanded ? '' : 'hidden';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      menu.classList.remove('nav__menu--open');
      document.body.style.overflow = '';
    });
  });
}

// ===== NAV SCROLL EFFECT =====
function initNavScroll() {
  const nav = document.getElementById('nav');
  const hero = document.getElementById('hero');

  const observer = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle('nav--scrolled', !entry.isIntersecting);
    },
    { threshold: 0, rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--nav-height')} 0px 0px 0px` }
  );

  observer.observe(hero);
}

// ===== ACTIVE NAV LINK =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'nav__link--active',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-64px 0px -50% 0px' }
  );

  sections.forEach(section => observer.observe(section));
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initNavScroll();
  initActiveNav();
});
```

- [ ] **Step 2: Add script tag to index.html before `</body>`**

```html
<script src="js/main.js"></script>
```

- [ ] **Step 3: Verify**

Test: Click theme toggle — colors should cross-fade between light/dark. Refresh — theme persists. Resize to mobile — hamburger opens/closes overlay. Scroll — nav border appears, active link updates.

- [ ] **Step 4: Commit**

```bash
git add js/main.js index.html
git commit -m "feat: add theme toggle, mobile nav, and scroll-based nav effects"
```

---

## Task 11: JavaScript — Scroll Reveal Animations

**Files:**
- Modify: `js/main.js` (add scroll reveal)
- Modify: `css/style.css` (add reveal animation classes)

- [ ] **Step 1: Add reveal CSS classes**

Append to `css/style.css`:

```css
/* ===== SCROLL REVEAL ===== */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.5s ease-out, transform 0.5s ease-out;
}

.reveal--visible {
  opacity: 1;
  transform: translateY(0);
}

.reveal--left {
  opacity: 0;
  transform: translateX(-40px);
  transition: opacity 0.5s ease-out, transform 0.5s ease-out;
}

.reveal--right {
  opacity: 0;
  transform: translateX(40px);
  transition: opacity 0.5s ease-out, transform 0.5s ease-out;
}

.reveal--left.reveal--visible,
.reveal--right.reveal--visible {
  opacity: 1;
  transform: translateX(0);
}

.stagger-item {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.4s ease-out, transform 0.4s ease-out;
}

.stagger-item--visible {
  opacity: 1;
  transform: translateY(0);
}
```

- [ ] **Step 2: Add `reveal` classes to HTML elements**

Add class `reveal` to these elements in `index.html`:
- `.section__overline` elements (all 6)
- `.section__title` elements (all 6)
- `.about__body`
- `.contact__info-title`
- `.contact__info-text`

Add class `stagger-item` to:
- Each `.about__maxim` card
- Each `.projects__card`
- Each `.skills__group`
- Each `.timeline__entry`

Add `reveal--left` to `.contact__form`
Add `reveal--right` to `.contact__info`

- [ ] **Step 3: Add scroll reveal JS**

Add to `js/main.js` before the INIT section:

```js
// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal--left, .reveal--right');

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

  // Stagger children
  const staggerContainers = document.querySelectorAll('.about__maxims, .projects__grid, .skills__grid, .timeline');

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
    { threshold: 0.1 }
  );

  staggerContainers.forEach(el => staggerObserver.observe(el));
}
```

Add `initScrollReveal();` to the DOMContentLoaded callback.

- [ ] **Step 4: Verify**

Scroll through the page. Elements should fade/slide in as they enter the viewport. Cards and timeline entries should stagger with 100ms delays between siblings.

- [ ] **Step 5: Commit**

```bash
git add js/main.js css/style.css index.html
git commit -m "feat: add scroll reveal and stagger animations"
```

---

## Task 12: JavaScript — Hero Animations (Letter Reveal + Typewriter)

**Files:**
- Modify: `js/main.js` (add hero animations)

- [ ] **Step 1: Add hero animation functions**

Add to `js/main.js` before the INIT section:

```js
// ===== HERO LETTER REVEAL =====
function initHeroReveal() {
  const nameEl = document.querySelector('.hero__name');
  const nameText = document.querySelector('.hero__name-text');
  const text = nameText.textContent.trim();

  // Replace static text with letter spans
  nameText.style.display = 'none';
  const fragment = document.createDocumentFragment();

  text.split('').forEach((char, i) => {
    const span = document.createElement('span');
    span.className = 'hero__letter' + (char === ' ' ? ' hero__letter--space' : '');
    span.textContent = char === ' ' ? '\u00A0' : char;
    span.style.transitionDelay = `${i * 50}ms`;
    fragment.appendChild(span);
  });

  nameEl.appendChild(fragment);

  // Trigger reveal after a brief delay
  requestAnimationFrame(() => {
    setTimeout(() => {
      nameEl.querySelectorAll('.hero__letter').forEach(letter => {
        letter.classList.add('hero__letter--visible');
      });
    }, 200);
  });
}

// ===== HERO TYPEWRITER =====
function initTypewriter() {
  const el = document.querySelector('.hero__typewriter');
  const fullText = 'Software Engineer @ PayPal \u00B7 IIIT Delhi Alumna';
  let i = 0;

  // Start typewriter after name reveal finishes
  const nameLength = document.querySelector('.hero__name-text').textContent.trim().length;
  const startDelay = 200 + (nameLength * 50) + 400;

  setTimeout(() => {
    function type() {
      if (i < fullText.length) {
        el.textContent += fullText[i];
        i++;
        setTimeout(type, 35);
      } else {
        // Show CTAs after typewriter finishes
        document.querySelector('.hero__ctas').classList.add('hero__ctas--visible');
      }
    }
    type();
  }, startDelay);
}
```

Add `initHeroReveal();` and `initTypewriter();` to the DOMContentLoaded callback.

- [ ] **Step 2: Verify hero animations**

Page load sequence: Letters of "Hunar Kaur" appear one by one with fade+slide, then typewriter types out the subtitle, then CTA buttons fade up.

- [ ] **Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: add hero letter-by-letter reveal and typewriter animation"
```

---

## Task 13: JavaScript — Timeline Scroll Draw

**Files:**
- Modify: `js/main.js` (add timeline progress)

- [ ] **Step 1: Add timeline scroll draw function**

Add to `js/main.js` before the INIT section:

```js
// ===== TIMELINE SCROLL DRAW =====
function initTimelineDraw() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;

  const progress = timeline.querySelector('.timeline__progress');
  const line = timeline.querySelector('.timeline__line');

  function updateProgress() {
    const rect = timeline.getBoundingClientRect();
    const timelineTop = rect.top;
    const timelineHeight = rect.height;
    const windowHeight = window.innerHeight;

    if (timelineTop > windowHeight) {
      progress.style.height = '0%';
      return;
    }

    if (timelineTop + timelineHeight < 0) {
      progress.style.height = '100%';
      return;
    }

    const scrolled = windowHeight - timelineTop;
    const percent = Math.min(Math.max((scrolled / (timelineHeight + windowHeight * 0.5)) * 100, 0), 100);
    progress.style.height = `${percent}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}
```

Add `initTimelineDraw();` to the DOMContentLoaded callback.

- [ ] **Step 2: Verify**

Scroll to experience section. The violet line should progressively draw downward as you scroll through the timeline entries.

- [ ] **Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: add scroll-linked timeline progress draw"
```

---

## Task 14: JavaScript — Magnetic Cursor on CTA Buttons

**Files:**
- Modify: `js/main.js` (add magnetic cursor)

- [ ] **Step 1: Add magnetic cursor function**

Add to `js/main.js` before the INIT section:

```js
// ===== MAGNETIC CURSOR =====
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.hero__ctas .btn');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const maxMove = 4;

      btn.style.transform = `translate(${x * 0.15}px, ${Math.min(y * 0.15, maxMove)}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}
```

Add `initMagneticButtons();` to the DOMContentLoaded callback.

- [ ] **Step 2: Verify**

Hover over hero CTA buttons. They should subtly shift (max 4px) following the cursor position. On leave, they snap back.

- [ ] **Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: add magnetic cursor effect on hero CTA buttons"
```

---

## Task 15: JavaScript — Contact Form Submission

**Files:**
- Modify: `js/main.js` (add form handling)
- Modify: `server.js` (add POST /api/contact endpoint)

- [ ] **Step 1: Add contact form JS**

Add to `js/main.js` before the INIT section:

```js
// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    form.querySelectorAll('.contact__error').forEach(el => el.textContent = '');
    form.querySelectorAll('.contact__input').forEach(el => el.classList.remove('contact__input--invalid'));
    status.textContent = '';
    status.className = 'contact__status';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Client-side validation
    let valid = true;

    if (!name) {
      document.getElementById('contactNameError').textContent = 'Name is required';
      document.getElementById('contactName').classList.add('contact__input--invalid');
      valid = false;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('contactEmailError').textContent = 'Valid email is required';
      document.getElementById('contactEmail').classList.add('contact__input--invalid');
      valid = false;
    }

    if (!message) {
      document.getElementById('contactMessageError').textContent = 'Message is required';
      document.getElementById('contactMessage').classList.add('contact__input--invalid');
      valid = false;
    }

    if (!valid) return;

    // Submit
    const submitBtn = form.querySelector('.contact__submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (res.ok) {
        status.textContent = 'Message sent! I\'ll get back to you soon.';
        status.classList.add('contact__status--success');
        form.reset();
      } else {
        status.textContent = data.error || 'Something went wrong. Please try again.';
        status.classList.add('contact__status--error');
      }
    } catch (err) {
      status.textContent = 'Network error. Please try again later.';
      status.classList.add('contact__status--error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });
}
```

Add `initContactForm();` to the DOMContentLoaded callback.

- [ ] **Step 2: Update server.js with contact endpoint**

Replace `server.js` contents:

```js
const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('.'));
app.use(express.json());

// Rate limiting (simple in-memory)
const submissions = new Map();

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email is required' });
  }
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Rate limit: max 3 submissions per IP per hour
  const ip = req.ip;
  const now = Date.now();
  const hourAgo = now - 3600000;

  if (!submissions.has(ip)) {
    submissions.set(ip, []);
  }

  const ipSubmissions = submissions.get(ip).filter(t => t > hourAgo);
  submissions.set(ip, ipSubmissions);

  if (ipSubmissions.length >= 3) {
    return res.status(429).json({ error: 'Too many submissions. Please try again later.' });
  }

  ipSubmissions.push(now);

  // Send email (configure SMTP via env vars)
  try {
    if (process.env.SMTP_HOST) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: 'hunarkaur25@gmail.com',
        subject: `Portfolio Contact: ${name.trim()}`,
        text: `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`,
        replyTo: email.trim(),
      });
    } else {
      // Fallback: log to console when SMTP is not configured
      console.log('--- New Contact Submission ---');
      console.log(`Name: ${name.trim()}`);
      console.log(`Email: ${email.trim()}`);
      console.log(`Message: ${message.trim()}`);
      console.log('---');
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Email send error:', err);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

- [ ] **Step 3: Verify form submission**

Fill out and submit the contact form. Without SMTP configured, server should log submission to console and return success. Check validation errors for empty fields.

- [ ] **Step 4: Commit**

```bash
git add js/main.js server.js
git commit -m "feat: add contact form with client/server validation and rate limiting"
```

---

## Task 16: Final Polish & Verification

**Files:**
- Modify: `index.html` (final HTML tweaks)
- Modify: `css/style.css` (final CSS tweaks)

- [ ] **Step 1: Add slide animation for timeline entries**

Add `reveal--left` class to `.timeline__entry--left` elements and `reveal--right` to `.timeline__entry--right` elements in `index.html`. Remove `stagger-item` from timeline entries (they use directional reveals instead).

- [ ] **Step 2: Add smooth color transition for all themed elements**

Add to `css/style.css`:

```css
body,
.nav,
.card,
.contact__input,
.btn--outline {
  transition: background-color var(--transition-base), color var(--transition-base), border-color var(--transition-base);
}
```

- [ ] **Step 3: Full-page verification checklist**

Open `http://localhost:3000` and verify:

1. **Nav**: Fixed, glass blur, border on scroll, active link updates, theme toggle works, mobile hamburger works
2. **Hero**: Letter reveal animates, typewriter types, CTAs fade in, gradient on name, photo with shadow
3. **About**: Overline + heading + body + 2x2 maxim cards, cards hover with violet ring
4. **Experience**: Dark background, timeline draws on scroll, entries slide from sides, tech tags
5. **Projects**: 3-column grid, cards lift on hover, GitHub links work, "Internal Project" label on PayPal
6. **Skills**: Dark background, 2-column category layout, violet pills
7. **Contact**: Form validates, submits, error/success states, social links
8. **Footer**: Always dark, social icons, copyright
9. **Dark mode**: All sections look correct, theme persists on refresh
10. **Mobile** (resize to 375px): Hamburger nav, stacked layouts, scaled typography
11. **Accessibility**: Tab through all interactive elements — focus rings visible, skip link works

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: finalize portfolio website with all sections and interactions"
```
