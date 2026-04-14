# Agent Instructions

## Project Overview

This is a portfolio website for a female software engineer. The site should communicate deep technical competence through clean structure and precise design, while maintaining warmth and approachability.

## Design System

**Always read `DESIGN.md` in the project root before writing any UI code.** It is the active design system for this project and defines the visual language, color palette, typography, component styles, layout principles, and responsive behavior.

### Design Inspirations

The `design/` folder contains 66 DESIGN.md files inspired by well-known brands and products. Use these as reference when the user asks for a specific aesthetic or when you need inspiration for a particular UI pattern:

| Folder | Brand | Best For |
|--------|-------|----------|
| `design/apple/` | Apple | Premium white space, cinematic imagery |
| `design/linear.app/` | Linear | Ultra-minimal dark UI, precise spacing |
| `design/vercel/` | Vercel | Monochrome precision, Geist font |
| `design/stripe/` | Stripe | Purple gradients, elegant fintech |
| `design/notion/` | Notion | Warm minimalism, serif headings |
| `design/claude/` | Claude | Warm terracotta, editorial layout |
| `design/figma/` | Figma | Vibrant multi-color, playful |
| `design/supabase/` | Supabase | Dark emerald, code-first |
| `design/framer/` | Framer | Bold black/blue, motion-first |
| `design/cursor/` | Cursor | Sleek dark, gradient accents |
| `design/spotify/` | Spotify | Green on dark, bold typography |
| `design/airbnb/` | Airbnb | Warm coral, photography-driven |
| `design/tesla/` | Tesla | Radical subtraction, full-viewport photos |
| `design/spacex/` | SpaceX | Stark black/white, futuristic |
| `design/nike/` | Nike | Massive uppercase type, full-bleed |

For the full list, browse the `design/` folder. Each subfolder contains a `DESIGN.md` with complete design tokens, typography scales, component styles, and layout rules.

### How to Use Design References

1. **Default behavior**: Always follow the root `DESIGN.md` for all UI work.
2. **When user says "make it look like X"**: Read `design/<x>/DESIGN.md` and adapt its patterns while keeping the root DESIGN.md color palette and typography.
3. **When user says "use X design"**: Replace the root `DESIGN.md` with the contents from `design/<x>/DESIGN.md`.
4. **For specific components**: You can cherry-pick component patterns from any design file (e.g., use Stripe's card elevation or Linear's button styles) while staying within the root design system.

## Multi-Agent Team

This project uses a multi-agent architecture. Each agent has a specialized role. Agents communicate through delegation — the orchestrator breaks tasks down and routes to specialists.

### Agent Roster

| Agent | Role | Tools | When to Use |
|-------|------|-------|-------------|
| **Orchestrator** | Engineering manager | All + spawn agents | Starting any new feature, page, or component |
| **Designer** | Design engineer | Read-only | Choosing aesthetics, recommending design patterns |
| **Frontend Dev** | Staff frontend engineer | Read + Write + Execute | Implementing HTML/CSS/JS from design specs |
| **Reviewer** | QA / code review | Read-only | After implementation, before merge |
| **Oracle** | Principal architect | Read-only | Architecture decisions, file structure, tooling |

### Workflow

```
User Task
    │
    ▼
┌─────────────┐
│ Orchestrator │ ← breaks task into subtasks
└──────┬──────┘
       │
       ├──► Oracle (if architectural decision needed)
       │
       ├──► Designer (recommends aesthetics from design/ files)
       │        │
       │        ▼
       ├──► Frontend Dev (implements using designer's specs)
       │        │
       │        ▼
       ├──► Reviewer (reviews implementation)
       │        │
       │        ├── PASS → done
       │        └── NEEDS CHANGES → back to Frontend Dev
       │
       └──► Designer (validates final output matches intent)
```

The orchestrator can spawn sub-orchestrators for complex features and iterate the designer→dev→reviewer loop until quality standards are met.

### Platform Setup

**GitHub Copilot** (VS Code): Agents are in `.github/agents/`. Select any agent from the agents dropdown in Chat, or let the orchestrator delegate automatically.

**Claude Code** (Terminal): Agents are in `.claude/agents/`. Start the orchestrator as the main agent:
```bash
claude --agent orchestrator
```
Then describe your task. The orchestrator spawns designer, frontend-dev, reviewer, and oracle as subagents.

**Claude Code Agent Teams** (parallel mode): Agent teams are enabled via `.claude/settings.json`. For complex features with independent parts, the orchestrator can spawn a full team where teammates work in parallel, share a task list, and communicate directly:
```bash
claude --agent orchestrator
# Then: "Create an agent team with a designer, two frontend-devs, and a reviewer
#        to build the full landing page in parallel."
```
Teammates reference subagent definitions by name (e.g., "using the designer agent type") and inherit the role's tools and system prompt.

## Code Conventions

- Use semantic HTML elements
- Prefer CSS custom properties (variables) for design tokens
- Mobile-first responsive design
- Accessibility: proper ARIA labels, focus states, sufficient color contrast
- Keep components modular and reusable
- Optimize images and assets for web performance

## File Structure

```
DESIGN.md                          # Active design system (read this first)
AGENTS.md                          # This file — agent instructions
design/                            # 66 brand-inspired DESIGN.md files
  apple/DESIGN.md
  stripe/DESIGN.md
  vercel/DESIGN.md
  ...
.github/agents/                    # GitHub Copilot agent definitions
  orchestrator.agent.md
  designer.agent.md
  frontend-dev.agent.md
  reviewer.agent.md
  oracle.agent.md
.claude/agents/                    # Claude Code agent definitions
  orchestrator.md
  designer.md
  frontend-dev.md
  reviewer.md
  oracle.md
.claude/settings.json              # Claude Code settings (agent teams enabled)
```
