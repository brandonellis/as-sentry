---
description: Install and use the frontend-design skill via slash command
---

# Front-End Design Skill Setup

## Purpose
Install the `frontend-design` and `responsive-design` skills, confirm they're available, and apply AS-Sentry frontend development rules.

## Required Rules Context
Before implementing design changes, review:
- `.windsurf/rules/front-end-development.md`
- `AGENTS.md` frontend conventions

## Responsive Design Skill Adaptation
Adapt guidance from `https://skills.sh/wshobson/agents/responsive-design` with AS-Sentry-specific constraints:
- Keep Ant Design as the source of responsive truth (`Grid`, `Row`/`Col`, `Space`, `Flex`, `Grid.useBreakpoint`)
- Prefer Ant Design breakpoints over custom defaults:
  - `xs: <576px`
  - `sm: >=576px`
  - `md: >=768px`
  - `lg: >=992px`
  - `xl: >=1200px`
  - `xxl: >=1600px`
- Build mobile-first, then progressively enhance for `md`, `lg`, and above
- Avoid ad-hoc media queries when Ant Design layout props can solve the behavior
- If custom media queries are needed in SCSS, align them to Ant Design breakpoints

Enforce these key rules during implementation:
- Ant Design components first (custom components only when needed)
- Color & Theme: commit to a cohesive aesthetic with dominant colors and sharp accents; use Ant Design theme tokens as the source of truth and CSS variables for consistent application
- Tag components must use `ls-tag` classes (no inline Tag color prop)
- No emojis in UI; use Ant Design icons
- SCSS must be added under assets and imported via `src/assets/scss/app.scss` using `@use`
- Use async/await for API calls
- Maintain accessibility standards (contrast, focus states, touch targets)
- Treat mobile responsiveness as a first-class requirement (design for <=768px first, then scale up)

## Steps
1. Install the frontend-design skill:
```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
```

2. Install the responsive-design skill independently:
```bash
npx skills add https://github.com/wshobson/agents --skill responsive-design
```

3. Verify both skills are installed and available.

4. Read and apply all rules from `.windsurf/rules/front-end-development.md` before generating or editing UI.

5. Apply responsive-design checks (adapted from the skill) using Ant Design conventions:
   - Start from mobile layout first (`xs` / `<576`), then scale to `sm`, `md`, `lg`, `xl`, `xxl`
   - Use `Grid.useBreakpoint` for conditional rendering and responsive control placement
   - Use responsive props on Ant components (`Col` spans, `Space` direction/size, full-width buttons on small screens)
   - Verify interactive controls meet 44x44 touch targets on mobile

6. Use the frontend-design skill for the current task and generate the requested frontend design output.

7. Validate implementation against rules (Ant Design-first, SCSS import path, tag styling, accessibility, no emojis).

8. Run a mobile-first refinement check before finalizing:
   - Verify header/toolbars are visually lighter on mobile (reduced border/shadow density)
   - Ensure primary controls are full-width or comfortably tappable (minimum 44px touch targets)
   - Confirm no horizontal overflow at 320px width
   - Ensure motion remains subtle and respects `prefers-reduced-motion`
   - Re-check contrast and focus visibility after responsive adjustments

## Notes
- This command may require network access.
- If npm prompts for confirmation, approve it.
