# Portfolio

React + Vite + TypeScript, museum theme.
Figma: https://www.figma.com/design/9UMlGyIWeCMXhFTfLIPKPi/playground (page "Portfolio").

Commands: `npm run dev`, `npm run build` (type check + build), `npm run lint`.

## Context
- Live on main: Home (cloud welcome intro, curtain only for page transitions, Rive hero in dev only) and Projects v2 (gallery wall, Mona portrait drop, yarn thread).
- Case studies v2: one shared template + 5 pages (HR System, IMPACT Wedding, Flexible Benefits Awareness, IMPACT Hire Hub, Clean near U). Figma frames "Case Study v2 / ...". Content in `src/data/caseStudies.ts`, exhibits in `src/components/case/`.
- Ship mode (`src/data/ship.ts`) hides placeholders in production. Dev shows them with a badge. `VITE_SHOW_PLACEHOLDERS=true|false` overrides.
- Student Activity and Grant Management stay "Under restoration" (the Student Activity route redirects).
- The next-project chain is derived from `src/data/projects.ts`, skipping covered works.
- The old case study content is still in `src/pages/Overview.tsx`: use it as the source for real text.

## Rules
- Read the Development annotations in Figma before building anything.
- Tokens only (`src/styles/tokens.css`).
- No em dash and no "•" in UI text.
- Never invent content: keep placeholders marked with `ph()`, follow the Figma text, list conflicts.
- All animation timings in constants. Respect `prefers-reduced-motion`.
- Commit per task. Never push or merge unless told to. Stop and report after each task.
- Update "Status" below at the end of every task.

## Status
Last updated: 2026-12-30

- Branch `feat/case-studies-v2`, PR 3 to main: open, not merged. Its description lists all missing assets.
- Done: Clean near U Ideate uses the 3 real questions (3 sticky notes) and the 8 real matrix items; the stage and its floor plan room are visible (81b463b).
- Hidden: IMPACT Wedding Design System. `Typography.png` shows one colour system (Primary, Secondary and Third with 3 colours each, plus greys), not 3 palettes of 4. Needs the real palettes.

Open conflicts:
- Clean near U matrix: the 8 items in the old page's text differ from the 8 Thai notes in its image (`Impact-Effort.png`). The site uses the text.
- Clean near U quadrant names: Figma "Fill ins" / "Not now", old page "Optional" / "Avoid". The site uses Figma.
- Clean near U year: Figma 2023, old page and certificate 2025. The site uses 2023.
