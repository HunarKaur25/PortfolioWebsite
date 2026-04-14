# DESIGN.md — Portfolio Website for a Female Software Engineer

## 1. Visual theme and atmosphere

The design language is **"refined technical elegance."** It communicates deep technical competence through clean structure and precise spacing, while maintaining warmth and approachability through soft accent tones and considered typography. The aesthetic draws from modern developer tooling (VS Code, Linear) but softens the edges — rounded corners are a touch more generous, whites are slightly warm, and accent colors lean toward rose-violet rather than the typical cold blue. Every element should feel intentional and unhurried. Whitespace is a design tool, not leftover space. The overall impression: someone who writes clean code and thinks clearly.

## 2. Color palette and roles

| Role                | Token                | Value       | Usage                                                        |
| ------------------- | -------------------- | ----------- | ------------------------------------------------------------ |
| Background primary  | --bg-primary         | `#FAFAF9`   | Page background — warm off-white, avoids clinical feel       |
| Background dark     | --bg-dark            | `#1A1A2E`   | Dark sections (hero, footer) — deep navy with subtle warmth  |
| Surface             | --bg-surface         | `#FFFFFF`   | Cards, panels, elevated content                              |
| Surface muted       | --bg-muted           | `#F3F0ED`   | Code blocks, subtle highlight areas                          |
| Accent primary      | --accent-primary     | `#7C3AED`   | Primary interactive elements — confident violet               |
| Accent secondary    | --accent-secondary   | `#E879A8`   | Secondary highlights, tags, subtle decoration — soft rose     |
| Accent gradient-start | --gradient-start   | `#7C3AED`   | Gradient start for hero elements                             |
| Accent gradient-end | --gradient-end       | `#EC4899`   | Gradient end — violet to rose transition                     |
| Text primary        | --text-primary       | `#1A1A2E`   | Main body text on light backgrounds                          |
| Text secondary      | --text-secondary     | `#6B7280`   | Captions, metadata, subtle labels                            |
| Text on dark        | --text-on-dark       | `#F5F5F4`   | Body text on dark backgrounds                                |
| Text heading dark   | --text-heading-dark  | `#FFFFFF`   | Headings on dark sections                                    |
| Border default      | --border-default     | `#E5E2DE`   | Card borders, dividers — warm gray                           |
| Border focus        | --border-focus       | `#7C3AED`   | Focus rings — matches primary accent                         |
| Success             | --color-success      | `#10B981`   | Status indicators, available for work badge                  |
| Code text           | --code-text          | `#7C3AED`   | Inline code text color                                       |
| Code background     | --code-bg            | `#F3F0ED`   | Inline code background                                       |

### Gradient usage
- Hero headline or name: `linear-gradient(135deg, #7C3AED, #EC4899)` — used sparingly, only on the primary identity element.
- Do not apply gradients to buttons, cards, or body text.

## 3. Typography

**Primary font:** Inter (headings + body)
**Monospace font:** JetBrains Mono (code snippets, tech tags, terminal-style elements)

| Level         | Size   | Weight | Line-height | Letter-spacing | Usage                                       |
| ------------- | ------ | ------ | ----------- | -------------- | ------------------------------------------- |
| Display       | 56px   | 700    | 1.1         | -1.5px         | Hero name / main headline only              |
| Heading 1     | 36px   | 600    | 1.2         | -0.8px         | Section titles ("Projects", "Experience")   |
| Heading 2     | 24px   | 600    | 1.3         | -0.5px         | Card titles, project names                  |
| Heading 3     | 18px   | 600    | 1.4         | -0.2px         | Subsection headings                         |
| Body          | 16px   | 400    | 1.7         | 0              | Paragraphs, descriptions                    |
| Body small    | 14px   | 400    | 1.6         | 0              | Secondary descriptions, metadata            |
| Caption       | 12px   | 500    | 1.4         | 0.3px          | Labels, dates, badge text                   |
| Code inline   | 14px   | 400    | 1.5         | 0              | Inline code references (JetBrains Mono)     |

### Typography rules
- Headings use tight negative letter-spacing to feel purposeful and dense.
- Body text uses generous line-height (1.7) for comfortable reading.
- Never use more than 3 font weights on a single page.
- Code/tech terms in body text use `JetBrains Mono` at 14px with a muted background pill.
- Max paragraph width: 680px for readability.

## 4. Component styles

### Button (primary)
- Background: var(--accent-primary)
- Color: #FFFFFF
- Padding: 12px 24px
- Border-radius: 8px
- Font-size: 15px, weight 500
- Hover: brightness(1.1), translateY(-1px), shadow level 1
- Focus: 2px ring var(--border-focus) offset 2px
- Disabled: opacity 0.5, pointer-events none
- Transition: all 0.2s ease

### Button (secondary / outline)
- Background: transparent
- Border: 1.5px solid var(--border-default)
- Color: var(--text-primary)
- Padding: 12px 24px
- Border-radius: 8px
- Hover: background var(--bg-muted), border-color var(--accent-primary)
- Transition: all 0.2s ease

### Card (project card)
- Background: var(--bg-surface)
- Border: 1px solid var(--border-default)
- Border-radius: 12px
- Padding: 24px
- Shadow: 0 1px 3px rgba(0,0,0,0.04)
- Hover: shadow 0 8px 24px rgba(124,58,237,0.08), translateY(-2px), border-color var(--accent-primary) at 30% opacity
- Transition: all 0.3s ease
- Image area: border-radius 8px, aspect-ratio 16/9, object-fit cover

### Tag / tech badge
- Background: var(--code-bg)
- Color: var(--accent-primary)
- Font: JetBrains Mono, 12px, weight 500
- Padding: 4px 10px
- Border-radius: 6px
- No border, no shadow

### Navigation
- Position: fixed top, full width
- Background: rgba(250,250,249,0.85) with backdrop-filter: blur(12px)
- Height: 64px
- Border-bottom: 1px solid var(--border-default)
- Links: 14px, weight 500, color var(--text-secondary)
- Active link: color var(--accent-primary)
- Hover: color var(--text-primary)
- Mobile: hamburger menu, slide-in from right

### Section heading
- Includes a small overline label (Caption style, uppercase, accent color, letter-spacing 1.5px)
- Main heading below in H1 style
- Optional subtitle in Body style, color var(--text-secondary), max-width 560px

### Footer
- Background: var(--bg-dark)
- Text: var(--text-on-dark)
- Padding: 64px vertical
- Social icons: 20px, color var(--text-secondary), hover color var(--accent-secondary)

## 5. Layout principles

- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
- Max content width: 1120px
- Content padding (horizontal): 24px mobile, 48px tablet, 64px desktop
- Section vertical gap: 96px (desktop), 64px (mobile)
- Card grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Card grid gap: 24px
- Border-radius scale: 6px (badge/tag), 8px (button/input), 12px (card), 16px (modal/image)
- The hero section is full viewport height on desktop, auto on mobile
- Content flows in a single column on all screen sizes — no complex multi-column body layouts

## 6. Depth and elevation

| Level   | Usage              | Shadow                                         |
| ------- | ------------------ | ---------------------------------------------- |
| Level 0 | Page background    | none                                           |
| Level 1 | Cards at rest      | 0 1px 3px rgba(0,0,0,0.04)                    |
| Level 2 | Cards on hover     | 0 8px 24px rgba(124,58,237,0.08)               |
| Level 3 | Dropdown, tooltip  | 0 4px 16px rgba(0,0,0,0.1)                    |
| Level 4 | Modal, dialog      | 0 16px 48px rgba(0,0,0,0.15)                  |

### Depth rules
- Prefer border over shadow for static separation.
- Shadows only appear on interactive hover states and floating elements.
- The accent-tinted shadow on card hover (Level 2) is the signature depth effect — it adds a subtle violet cast that reinforces the brand.
- Never stack shadows. One level per element.

## 7. Do's and don'ts

### Do
- Use whitespace generously — let content breathe, especially between sections.
- Use the violet-to-rose gradient only on the hero name or a single primary CTA — never on more than one element per page.
- Use JetBrains Mono for tech terms, skills, and code — it signals "engineer."
- Keep cards minimal: image + title + short description + tags. No clutter.
- Use subtle hover animations (translateY, shadow shift) to make the interface feel alive.
- Use the overline + heading pattern for section titles — it adds structure without weight.
- Keep the overall vibe professional but personable — this is a portfolio, not a corporate site.

### Don't
- Don't use gradients on buttons, cards, or backgrounds (only the hero text element).
- Don't use more than 2 colors in any single component.
- Don't mix warm and cool grays — stick to the warm gray system (--border-default, --bg-muted).
- Don't use heavy drop shadows. Depth comes from borders and very subtle shadows.
- Don't center-align body paragraphs — always left-align. Center-alignment only for short hero taglines.
- Don't use icon libraries with inconsistent styles — pick one set (Lucide recommended) and stick with it.
- Don't add decorative illustrations or stock photos. Use real project screenshots or abstract geometric accents.
- Don't use rounded-full on rectangular buttons.
- Don't exceed 60ch line length for body text.

## 8. Responsive behavior

| Breakpoint | Width      | Behavior                                              |
| ---------- | ---------- | ----------------------------------------------------- |
| Mobile     | < 640px    | Single column, hamburger nav, stacked cards           |
| Tablet     | 640–1024px | 2-column card grid, condensed hero                    |
| Desktop    | > 1024px   | Full layout, 3-column grid, fixed nav                 |

### Responsive rules
- Touch target minimum: 44×44px
- Font sizes scale down by ~15% on mobile (Display: 36px, H1: 28px, Body: 15px)
- Section gap reduces to 64px on mobile
- Navigation becomes a hamburger with a full-screen overlay on mobile
- Hero section: full viewport height on desktop, auto height on mobile with reduced padding
- Card images maintain 16:9 aspect ratio at all sizes
- Horizontal padding: 24px on mobile, never less

## 9. Agent prompt guide

### Quick palette
- Light bg: `#FAFAF9`, Surface: `#FFFFFF`, Dark sections: `#1A1A2E`
- Accent: `#7C3AED` (violet), Secondary: `#E879A8` (rose)
- Gradient (hero only): `linear-gradient(135deg, #7C3AED, #EC4899)`
- Text: `#1A1A2E` (primary), `#6B7280` (secondary)
- Border: `#E5E2DE`

### Ready-to-use prompts
- **"Build the hero section"** → Full-height on desktop, dark background (#1A1A2E). Large display name with gradient text (violet→rose). Short tagline centered below in 18px, --text-on-dark. One primary CTA button and one outline button side by side. Subtle scroll indicator at the bottom.
- **"Create the projects grid"** → Overline label + H1 section heading. 3-column card grid on desktop. Each card: project screenshot (16:9, rounded-8), H2 title, 2-line description (Body small), row of tech tags (JetBrains Mono pills). Hover lifts card with violet-tinted shadow.
- **"Build the skills/tech stack section"** → Light background. Group skills by category (Frontend, Backend, Tools). Each skill is a pill/badge with icon + label. Use JetBrains Mono for skill names. Subtle grid or flex wrap layout.
- **"Create the about section"** → Two-column on desktop: left side has a professional photo (border-radius 12px), right side has heading + 2-3 paragraphs (max 680px width). On mobile, photo stacks above text.
- **"Build the contact section"** → Dark background (#1A1A2E). Centered layout. H1 heading in white, subtitle in --text-secondary. Email link styled as primary button. Row of social icons (GitHub, LinkedIn, Twitter) below. Keep minimal.
- **"Create the experience/timeline"** → Vertical timeline with left date labels and right content cards. Accent-colored timeline line and dots. Each entry: company name (H3), role (Body, accent color), date range (Caption), description (Body small). On mobile, single-column stacked.
