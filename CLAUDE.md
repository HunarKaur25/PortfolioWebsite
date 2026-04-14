# Portfolio Website — Female Software Engineer

Read `DESIGN.md` before writing any UI code. It defines the active design system.
Read `AGENTS.md` for the full project context, multi-agent workflow, and code conventions.

## Quick Reference

- **Design system**: `DESIGN.md` (root)
- **66 design inspirations**: `design/` folder (apple, stripe, vercel, linear.app, notion, etc.)
- **Agent team**: `.claude/agents/` — orchestrator, designer, frontend-dev, reviewer, oracle
- **Start orchestrator**: `claude --agent orchestrator`
- **Agent teams enabled**: `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` (set in `.claude/settings.json`)
- **Team mode**: Orchestrator can spawn parallel agent teams for complex features

## Code Conventions

- Semantic HTML5, CSS custom properties for all tokens, mobile-first responsive
- Accessibility: ARIA, focus states, 4.5:1 contrast minimum
- No CSS frameworks unless already in use
- BEM-like class naming
