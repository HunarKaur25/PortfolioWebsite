# Design System — Y2K / Neo-Pop Maximalist

## 1. Visual Theme & Atmosphere

Bold, playful, maximalist Y2K/neo-pop aesthetic inspired by graphic design brand-kit templates. The vibe is cheerful, confident, sticker-culture, risograph-adjacent — Gen-Z branding agency meets 2000s scrapbook. Light mode only.

The page reads like a grid of chunky colored tiles separated by indigo gutters, like stickers placed on a designer's pinboard. Every section commits to one saturated background color. Sharp, high-contrast accents win over gradients. No glassmorphism, no muted purple gradients on white, no minimalist beige.

**Key Characteristics:**
- Asymmetric bento grid layout on an indigo (#5E4AE3) backing
- Thick 8-12px solid black borders on all tiles
- Hard 6px offset drop shadows (no blur) in indigo or black
- Rounded corners 20-28px on all tiles
- Scalloped/wavy edges on select tiles via SVG clip-path
- SVG sticker decorations scattered with absolute positioning, rotated -15 to +15 deg
- Risograph-print grain texture overlay (SVG turbulence at ~4% opacity)
- Light mode only — no dark mode

## 2. Color Palette & Roles

### CSS Custom Properties
```css
:root {
  --lime:       #C6F24E;  /* hero accent, dominant */
  --hot-pink:   #FF6FB5;  /* section backgrounds */
  --indigo:     #5E4AE3;  /* body background, frame/gutter color */
  --cyan:       #22D3DB;  /* accent blocks */
  --orange:     #FF7A2E;  /* CTAs, stickers */
  --lilac:      #C9A8FF;  /* secondary surfaces */
  --cornflower: #7FA9FF;  /* card backgrounds */
  --cream:      #FFF6E0;  /* neutral surface */
  --ink:        #0F1020;  /* near-black for type */
}
```

### Usage Rules
- Every section tile commits to ONE saturated background color
- The page background is always --indigo (#5E4AE3), showing through as gutters between tiles
- Never wash the whole page in one color
- Sharp high-contrast accents over gradients

### Tile Background Assignments
| Tile | Background Color |
|------|-----------------|
| Hero | --lime (#C6F24E) |
| About Me | --lime (#C6F24E), wavy bottom edge |
| Knowledge/Stack | --lilac (#C9A8FF) |
| Featured Project | --hot-pink (#FF6FB5) |
| Color Palette | --cream (#FFF6E0) |
| Work/Mock-ups | --cornflower (#7FA9FF), wavy top edge |
| Contact | --orange (#FF7A2E) |

## 3. Typography Rules

### Font Stack
| Role | Font | Weight | Usage |
|------|------|--------|-------|
| Display/Headings | Climate Crisis (Google Fonts) or Bagel Fat One | 400 (variable) | Chunky rounded-geometric shouty headlines |
| Sub-display/Labels | Darker Grotesque | 800 | Section eyebrows, all caps, moderate tracking |
| Script accent | Caveat Brush | 400 | Hand-drawn italic flourishes, sticker text |
| Body | DM Sans | 500 | Readable body text, line-height 1.45 |
| Monospace | JetBrains Mono or DM Mono | 400-500 | RGB codes, dates, numerical labels |

### Banned Fonts
Inter, Roboto, Arial, system-ui, Poppins, Space Grotesk, Montserrat

### Typography Details
- Display headlines: tracking tight, weight black/900 (or max available)
- Section labels: all caps, moderate tracking, slightly condensed
- Numerical labels (RGB codes, dates, percentages): monospaced font inside tiny cream pills
- Section eyebrows: pill-shaped tags with 2px solid black border, rotated -2 deg

## 4. Component Stylings

### Tiles (universal)
- Border: 8-12px solid black (#0F1020)
- Shadow: 6px 6px 0px var(--indigo) or 6px 6px 0px #0F1020 (hard offset, NO blur)
- Border-radius: 20-28px (consistent)
- Padding: 24-40px inner
- Hover: tile lifts 4px, shadow grows from 6px to 10px offset

### Sticker Badges
- Small pill/circle shapes
- Rotated -8 to +15 deg
- Solid background (orange, lime, etc.)
- 2-3px solid black border
- Bold condensed text
- Example: "HELLO" orange sticker-badge, "MADE BY ME" lime badge

### Skill Chips
- Rounded-square icon chips
- Each on a different pastel background
- 2px solid black border
- 12-16px border-radius

### Project Images
- Extra inner border of cream/white between image and outer black border ("polaroid mat" look)
- Tiny lime sticker badge ("MADE BY ME") in top-right corner, rotated

### Buttons (CTA)
- Background: --orange (#FF7A2E)
- Color: --ink (#0F1020)
- Border: 3px solid #0F1020
- Border-radius: 20px (pill)
- Shadow: 4px 4px 0px #0F1020
- Font: DM Sans weight 700, 16px
- Hover: translate -2px -2px, shadow grows to 6px 6px

### Section Eyebrow Pills
- Background: transparent or cream
- Border: 2px solid #0F1020
- Border-radius: 20px
- Font: Darker Grotesque 800, all caps, 12-13px
- Rotation: -2deg
- Padding: 4px 14px

## 5. Decorative Elements (Sticker Layer)

All decorations are absolutely-positioned SVG elements floating above tiles, rotated between -15 and +15 deg:

### Smiley Flower Sticker
- 8-petal daisy shape in lime with tiny kawaii face center
- SVG, ~40-60px
- Gentle 2deg wobble loop animation

### Sunburst Sticker
- Orange/yellow starburst with smiley face
- SVG, ~50px

### Circular Typographic Sticker
- Text curved around a circle ("BRANDING" repeated)
- Ring seal style
- Slow rotation (20s linear infinite)

### Squiggles & Asterisks
- Thick hand-drawn squiggles as section dividers
- SVG asterisks scattered decoratively

### Outline Text
- Stroke 3px, no fill, layered behind solid text for depth
- Used on hero headline

## 6. Layout Principles

### Bento Grid
- Asymmetric grid, NOT centered one-column
- Tiles of different sizes: 2x1, 1x1, 2x2, 1x2
- Indigo (#5E4AE3) backing visible as gutters (16-24px gaps)
- CSS Grid with explicit placement

### Spacing
- Grid gap: 16-24px
- Tile inner padding: 24-40px
- Page horizontal padding: 24-48px (responsive)

### Responsive
- Desktop: full bento grid, 2-4 columns
- Tablet: 2 columns, tiles stack naturally
- Mobile: single column, full-width tiles

## 7. Motion & Animation

All CSS-only. Respect prefers-reduced-motion.

### Page Load — Tile Reveal
- Tiles drop in with staggered animation-delay (60-120ms between each)
- Slight overshoot/bounce easing: cubic-bezier(0.34, 1.56, 0.64, 1)
- Subtle rotation from +/-3deg settling to 0deg
- "Stickers being placed on a board" metaphor

### Sticker Spin
- Circular typographic stickers and smiley daisies: rotate 360deg over 20s, linear, infinite

### Sticker Wiggle
- Smiley flowers: 2deg wobble loop
- @keyframes wiggle { 0%,100% { rotate: -2deg } 50% { rotate: 2deg } }

### Tile Hover
- Tile lifts 4px (translateY)
- Shadow grows from 6px to 10px offset
- Small lime arrow sticker peeks out from corner

### Custom Cursor
- Small filled indigo circle with lime outline
- CSS cursor: none + custom div following mouse

## 8. Background & Texture

- Base page background: --indigo (#5E4AE3)
- Subtle noise/grain texture overlay: SVG turbulence filter at ~4% opacity
- Optional: faint dotted or plus-sign grid at 8% opacity across the indigo field

## 9. Do's and Don'ts

### Do
- Commit each tile to one saturated background color
- Use thick black borders (8-12px) on all tiles
- Use hard offset shadows with NO blur
- Use SVG stickers instead of emoji
- Use monospace font in cream pills for numerical labels
- Keep border-radius 20-28px consistently
- Use indigo as the page background / gutter color
- Add grain texture for risograph feel

### Don't
- Use Inter, Roboto, or any banned font
- Use blurred/soft shadows
- Use glassmorphism or blur effects
- Build dark mode
- Use gradient backgrounds on tiles
- Use emoji anywhere
- Make it look like a SaaS landing page
- Use centered one-column narrative layout

## 10. Agent Prompt Guide

### Quick Color Reference
- Page background: Indigo (#5E4AE3)
- Hero tile: Lime (#C6F24E)
- About tile: Lime (#C6F24E)
- Skills tile: Lilac (#C9A8FF)
- Featured tile: Hot Pink (#FF6FB5)
- Palette tile: Cream (#FFF6E0)
- Work tile: Cornflower (#7FA9FF)
- Contact tile: Orange (#FF7A2E)
- CTA buttons: Orange (#FF7A2E)
- Text: Ink (#0F1020)
- Sticker accents: Orange (#FF7A2E), Lime (#C6F24E)
- Borders: Ink (#0F1020)
