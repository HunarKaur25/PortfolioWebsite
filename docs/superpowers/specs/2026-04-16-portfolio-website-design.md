# Portfolio Website Design Spec — Hunar Kaur

## Overview

Single-page portfolio website for Hunar Kaur, a backend-focused software engineer at PayPal. The site serves two goals: **job hunting** (impress recruiters/hiring managers) and **personal brand** (establish online presence as a software engineer).

Design direction: **"Editorial Boldness with Warmth"** — merging Claude's warm literary aesthetic, editorial precision from Linear/Stripe/Vercel, and bold dramatic scale from Nike/Framer/Spotify.

## Sections (scroll order)

1. Hero
2. About
3. Experience
4. Projects
5. Skills
6. Contact

## Color System

### Light Mode (warm parchment canvas)

| Token               | Value      | Usage                                  |
|----------------------|-----------|----------------------------------------|
| `--bg-primary`       | `#F5F4ED` | Page background (warm cream parchment) |
| `--bg-surface`       | `#FAF9F5` | Cards, elevated containers (ivory)     |
| `--text-primary`     | `#1A1A2E` | Headings, primary body text            |
| `--text-secondary`   | `#5E5D59` | Secondary body text (olive gray)       |
| `--text-tertiary`    | `#87867F` | Captions, metadata (stone gray)        |
| `--accent-primary`   | `#7C3AED` | Violet — CTA buttons, overlines, links |
| `--accent-secondary` | `#E879A8` | Soft rose — gradient pair, hover tints |
| `--border-default`   | `#E8E6DC` | Card borders, dividers (warm cream)    |
| `--border-subtle`    | `#F0EEE6` | Lighter borders, section separators    |
| `--success`          | `#10B981` | Form success states                    |
| `--error`            | `#B53333` | Form error states                      |

### Dark Mode (warm near-black)

| Token               | Value      | Usage                                  |
|----------------------|-----------|----------------------------------------|
| `--bg-primary`       | `#141413` | Page background (warm near-black)      |
| `--bg-surface`       | `#30302E` | Cards, elevated containers (charcoal)  |
| `--text-primary`     | `#FAF9F5` | Headings, primary text (ivory)         |
| `--text-secondary`   | `#B0AEA5` | Secondary text (warm silver)           |
| `--text-tertiary`    | `#87867F` | Captions, metadata                     |
| `--accent-primary`   | `#7C3AED` | Violet (same across themes)            |
| `--accent-secondary` | `#E879A8` | Rose (same across themes)              |
| `--border-default`   | `#30302E` | Card borders (matches surface)         |
| `--border-subtle`    | `#3D3D3A` | Lighter dark borders                   |
| `--success`          | `#10B981` | Form success states                    |
| `--error`            | `#B53333` | Form error states                      |

### Design rule

All neutrals have warm yellow-brown undertones. No cool blue-grays anywhere. The violet accent pops against warm backgrounds.

### Gradient

Used only on the hero name text: `linear-gradient(135deg, #7C3AED, #E879A8)` — violet to rose, applied via `background-clip: text`.

## Typography

### Font Stack

| Role      | Font             | Source     | Fallback         |
|-----------|------------------|------------|------------------|
| Headlines | Playfair Display | Google     | Georgia, serif   |
| Body/UI   | General Sans     | Fontshare  | system-ui, sans  |
| Code/Tags | JetBrains Mono   | Google     | monospace        |

### Type Scale

| Role             | Font             | Size   | Weight | Line Height | Usage                         |
|------------------|------------------|--------|--------|-------------|-------------------------------|
| Hero Name        | Playfair Display | 80px+  | 700    | 1.05        | Hero section name only        |
| Section Heading  | Playfair Display | 48px   | 700    | 1.15        | Section titles                |
| Subheading       | Playfair Display | 28px   | 600    | 1.25        | Card titles, subsections      |
| Overline Label   | General Sans     | 13px   | 600    | 1.0         | Uppercase section labels      |
| Body Large       | General Sans     | 20px   | 400    | 1.6         | Hero subtitle, intro text     |
| Body             | General Sans     | 17px   | 400    | 1.6         | Primary body text             |
| Body Small       | General Sans     | 15px   | 400    | 1.5         | Compact text                  |
| Caption          | General Sans     | 13px   | 400    | 1.4         | Metadata, dates               |
| Code/Tag         | JetBrains Mono   | 13px   | 400    | 1.4         | Tech tags, skill badges       |

### Typography rules

- Serif for authority (headings), sans for utility (everything else)
- Max paragraph width: 680px for readability
- Generous body line-height (1.6) for literary reading rhythm
- JetBrains Mono exclusively for technical terms and code

## Section Designs

### 1. Hero

- **Layout**: Full viewport height on desktop, auto on mobile
- **Background**: Parchment `--bg-primary`
- **Name**: "Hunar Kaur" in Playfair Display 80px+, violet-to-rose gradient applied via `background-clip: text`
- **Subtitle**: "Software Engineer @ PayPal" in General Sans 20px, `--text-secondary`
- **Photo**: `resources/hunar.jpg` in a container with 32px border-radius and whisper shadow (`rgba(0,0,0,0.05) 0px 4px 24px`)
- **CTAs**: Two buttons side by side:
  - "View My Work" — solid violet (`--accent-primary`), white text, 12px radius
  - "Get In Touch" — warm sand outline (`--border-default`), `--text-primary` text, 12px radius
- **Animation**: Staggered letter-by-letter reveal on name, typewriter effect on subtitle, buttons fade up with 200ms delays
- **Responsive**: Stacked layout on mobile, name scales down to ~40px

### 2. About

- **Background**: Parchment `--bg-primary` (light section)
- **Overline**: "ABOUT" in uppercase General Sans, `--accent-primary` color
- **Heading**: "Building for 50M+ users" in Playfair Display 48px
- **Body**: Professional summary text from resources, 17px General Sans, max-width 680px
- **Engineering Maxims**: 2x2 card grid:
  - Each card: ivory `--bg-surface`, 1px `--border-default` border, 16px radius
  - Maxim title in Playfair Display 20px, description in General Sans 15px
  - Hover: ring shadow `0 0 0 1px var(--accent-primary)` + translateY -2px
- **Animation**: Heading and body fade up on scroll, cards stagger in with 100ms delays

### 3. Experience

- **Background**: Always dark (#141413) regardless of theme — Claude's chapter alternation. Uses dark palette text colors (ivory, warm silver) within this section.
- **Overline**: "EXPERIENCE" in uppercase, `--accent-primary`
- **Heading**: Playfair Display 48px in ivory `#FAF9F5`
- **Timeline**: Vertical line (2px) in `--accent-primary`, draws progressively via scroll-linked animation
- **Entries** (3 total):
  1. Software Engineer 1 — PayPal (Jul 2024 – Present)
  2. Software Engineer Intern — PayPal (May 2023 – Jul 2023)
  3. UI Designer Intern — ScrapUncle (Jun 2022 – Aug 2022)
- **Entry layout**: Alternate left/right of timeline on desktop, all left-aligned on mobile
  - Role title in Playfair Display 24px, ivory
  - Company + dates in General Sans 15px, warm silver `#B0AEA5`
  - Description in General Sans 17px, warm silver
  - Tech tags in JetBrains Mono 13px, violet pill badges
- **Animation**: Each entry slides in from its side (left or right) as the timeline reaches it
- **Responsive**: Single column, left-aligned timeline on mobile

### 4. Projects

- **Background**: Parchment `--bg-primary` (back to light)
- **Overline**: "PROJECTS" in uppercase, `--accent-primary`
- **Heading**: Playfair Display 48px
- **Grid**: 3 columns desktop, 2 tablet, 1 mobile — 24px gap
- **Projects** (6 total):
  1. PayPal Communications Hub (2024) — internal, no GitHub link
  2. Dukh Bank (2023) — DBMS with RBAC
  3. Hybrid Entertainment Recommender System (2023)
  4. Course Similarity Evaluator (2022)
  5. Assembler-Simulator — Computer Organization
  6. Snakes and Ladders — Java game
- **Card design**:
  - Ivory `--bg-surface`, 1px `--border-default`, 16px radius, 24px padding
  - Project name in Playfair Display 22px
  - Description in General Sans 15px, `--text-secondary`
  - Tech tags in JetBrains Mono 13px, violet pills at bottom
  - GitHub link button (where applicable): small warm sand button with arrow icon
  - Hover: translateY -4px, violet-tinted ring shadow `0 8px 24px rgba(124,58,237,0.08)`
- **Animation**: Cards stagger in with 100ms delays as they enter viewport

### 5. Skills

- **Background**: Always dark (#141413) regardless of theme — alternation continues. Uses dark palette text colors within this section.
- **Overline**: "SKILLS" in uppercase, `--accent-primary`
- **Heading**: Playfair Display 48px, ivory
- **Categories** (4 groups):
  1. **Programming**: Java, Python
  2. **Backend**: Spring Boot, REST APIs, System Caching, Low-Latency API Optimization, Scalability
  3. **Data Science**: Jupyter, Recommender Systems
  4. **Design**: Figma, Canva, High-Fidelity Prototyping, UI/UX
- **Layout**: Each category as a labeled group with the category name in General Sans 20px weight 600, ivory
- **Skill pills**: JetBrains Mono 13px, violet background at 15% opacity, violet text, 20px radius
- **Animation**: Pills stagger in per category with 50ms delays

### 6. Contact

- **Background**: Parchment `--bg-primary` (back to light)
- **Overline**: "CONTACT" in uppercase, `--accent-primary`
- **Heading**: "Let's Connect" in Playfair Display 48px
- **Layout**: Two-column on desktop (form left, info right), stacked on mobile
- **Form fields**:
  - Name (text input)
  - Email (email input)
  - Message (textarea, 4 rows)
  - Submit button: solid violet, "Send Message"
  - Input styling: 12px radius, 1px `--border-default` border, `--bg-surface` background, violet focus ring (`0 0 0 2px var(--accent-primary)`)
- **Social links** (right column):
  - Email: hunarkaur25@gmail.com
  - LinkedIn: linkedin.com/in/hunar-kaur-229067242
  - GitHub: github.com/HunarKaur25
  - Each as a warm-styled link with icon, hover shifts to violet
- **Animation**: Form slides in from left, social links from right

## Navigation

- **Fixed top**, glass-morphism effect (`backdrop-filter: blur(12px)`, semi-transparent `--bg-primary`)
- **Height**: 64px
- **Logo/Name**: "Hunar Kaur" in Playfair Display 20px, left-aligned
- **Links**: Hero, About, Experience, Projects, Skills, Contact — General Sans 15px, weight 500
- **Theme toggle**: Sun/moon icon button, right side
- **Mobile**: Hamburger menu, slides open a full-height overlay with centered links
- **Active state**: Current section link gets violet underline
- **Scroll behavior**: Shows subtle border-bottom `--border-default` after scrolling past hero

## Depth & Elevation

| Level | Shadow                                          | Usage                      |
|-------|--------------------------------------------------|----------------------------|
| 0     | None                                             | Backgrounds, inline text   |
| 1     | `0 1px 3px rgba(0,0,0,0.04)`                    | Cards at rest              |
| 2     | `0 8px 24px rgba(124,58,237,0.08)`              | Cards hover (violet tint)  |
| 3     | `0 4px 16px rgba(0,0,0,0.1)`                    | Dropdown, nav on scroll    |
| 4     | `rgba(0,0,0,0.05) 0px 4px 24px`                 | Hero photo, featured items |

Ring shadows (`0 0 0 1px`) used for interactive states (buttons, form focus).

## Motion & Animation

| Effect                  | Technique                      | Details                                      |
|-------------------------|--------------------------------|----------------------------------------------|
| Hero name reveal        | CSS + JS                       | Letter-by-letter stagger, 50ms per letter    |
| Hero subtitle           | CSS                            | Typewriter effect with blinking cursor       |
| Hero CTAs               | CSS                            | Fade up with 200ms stagger delay             |
| Scroll reveals          | Intersection Observer + CSS    | Fade + translateY(20px), 400ms ease-out      |
| Card stagger            | Intersection Observer          | 100ms delay between siblings                 |
| Skill pill stagger      | Intersection Observer          | 50ms delay between pills                     |
| Timeline draw           | Scroll-linked JS               | SVG line height tied to scroll position      |
| Experience entry slides | Intersection Observer + CSS    | Slide from left/right, 500ms ease-out        |
| Card hover              | CSS transition                 | translateY(-4px) + shadow change, 200ms      |
| Button magnetic cursor  | JS (mousemove)                 | CTA buttons only, subtle follow (max 4px)    |
| Nav scroll effect       | Scroll listener                | Border appears after hero, 200ms transition  |
| Theme toggle            | CSS transition                 | Colors cross-fade 300ms                      |
| Reduced motion          | `prefers-reduced-motion`       | All animations disabled, instant transitions |

## Layout & Spacing

- **Base unit**: 4px
- **Max content width**: 1120px, centered
- **Section padding**: 24px mobile, 48px tablet, 64px desktop
- **Section vertical gap**: 96px desktop, 64px mobile
- **Card grid gap**: 24px
- **Card grid columns**: 1 mobile, 2 tablet, 3 desktop

### Responsive Breakpoints

| Name    | Width     | Key Changes                                        |
|---------|-----------|----------------------------------------------------|
| Mobile  | <640px    | Single column, hamburger nav, hero name ~40px      |
| Tablet  | 640-1024  | 2-column grids, condensed hero                     |
| Desktop | >1024px   | Full layout, 3-column grid, fixed nav, hero 80px+  |

## Accessibility

- ARIA labels on all interactive elements
- Focus-visible styles on all focusable elements (violet outline)
- Skip-to-content link (visually hidden, appears on focus)
- 4.5:1 contrast minimum for all text (verified against both themes)
- `prefers-reduced-motion` respected — no animations
- `prefers-color-scheme` for initial theme selection
- Semantic HTML5 throughout (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Form labels associated with inputs, error messages via `aria-describedby`

## Technical Architecture

### File Structure

```
index.html              — Single-page HTML
css/style.css           — All styles, CSS custom properties, themes
js/main.js              — Animations, theme toggle, scroll effects, form handling
server.js               — Express server for contact form + static files
package.json            — Node dependencies
resources/hunar.jpg     — Profile photo
resources/information.md — Source content (not served)
```

### Stack

- **Frontend**: Vanilla HTML5 + CSS3 + JavaScript (no frameworks)
- **Backend**: Node.js + Express (contact form API endpoint)
- **Fonts**: Google Fonts (Playfair Display, JetBrains Mono) + Fontshare (General Sans)
- **Hosting**: Custom server / VPS

### Contact Form Backend

- `POST /api/contact` endpoint
- Validates name, email, message server-side
- Sends email via nodemailer (or stores to file/DB — configurable)
- Returns JSON response for client-side feedback
- Rate limiting to prevent abuse

### Theme Toggle

- Toggle button in nav (sun/moon icon)
- Applies `data-theme="dark"` attribute on `<html>`
- Persisted to `localStorage`
- Initial theme: respects `prefers-color-scheme`, then localStorage override

## Footer

- Dark background (#141413) regardless of theme
- "Designed & built by Hunar Kaur" in General Sans 14px, warm silver
- Social icon links (GitHub, LinkedIn, Email)
- Copyright year
