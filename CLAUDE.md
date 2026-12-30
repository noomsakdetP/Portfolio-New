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

- Branch `feat/case-studies-v2`, PR 3 to main: open, not merged.
- Clean near U: 3 real questions; the matrix holds the 8 Thai workshop ideas from `Impact-Effort.png`, translated, in the image's quadrants (Optional and Avoid are empty there too). Quadrant names from the old page. Year 2025 (certificate).
- IMPACT Wedding: Design System is visible with the one real palette, sampled from `Typography.png`. Don't add other palettes unless real ones turn up.
- HR System: the hero is `project-banner.webp` without audio guide pins until `src/assets/cases/hr/dashboard.webp` exists, which then takes over by itself.
- Gallery order: Grant Management, Student Activity, HR System, Clean near U, IMPACT Wedding, Flexible Benefits, IMPACT Hire Hub (oldest, "where it all started").

Code differs from Figma on purpose (owner's decisions): Wedding palettes (Figma has 3 placeholders), Clean near U year, matrix and quadrant names, gallery order and year marks.

Open:
- `package-lock.json`: the committed file is missing `@emnapi/core` and `@emnapi/runtime`, so `npm ci` fails. `npm install` adds them (no version changes); not committed yet.
- Still missing assets and texts: see the PR 3 description.
