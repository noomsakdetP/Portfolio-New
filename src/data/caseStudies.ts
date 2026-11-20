/**
 * Case study content (Figma: "Case Study v2" frames on the Portfolio page). One template
 * (src/pages/CaseStudy.tsx) renders every case; a section is skipped when its data is missing.
 *
 * Placeholders: anything the Figma frame shows as a placeholder (XX values, IMAGE SLOT,
 * placeholder quotes, missing hotspot copy) is wrapped in ph(), so it is easy to find and
 * the page can mark it (data-placeholder). Never replace a ph() with invented content.
 */

/** A placeholder from the design, kept as-is until the real content exists. */
export type Ph = { ph: string }
export const ph = (text: string): Ph => ({ ph: text })
export type Text = string | Ph
export const isPh = (t: Text | undefined): t is Ph => typeof t === 'object' && t !== null && 'ph' in t
export const textOf = (t: Text) => (isPh(t) ? t.ph : t)

/** An image slot: `src` null shows the IMAGE SLOT placeholder labelled with `slot`. */
export type ImageRef = { src: string | null; slot: string; alt: string; width: number; height: number }
const slot = (file: string, alt: string, width: number, height: number): ImageRef => ({ src: null, slot: file, alt, width, height })

export type Hotspot = { x: number; y: number; title: Text; text: Text } // x, y: % of the artwork
export type Stat = { value: Text; count?: number; suffix?: string; label: string } // count: animate 0 -> count
export type Quote = { text: Text; by?: Text }

export type CaseStudy = {
  id: string
  title: string
  summary: string
  meta: { year: string; role: string; tools: string; result: Text }
  startNote?: string
  hero?: { image: ImageRef; caption: string; hotspots: Hotspot[]; zoomNote?: string }
  problemGoals?: { problems: string[]; goals: string[] }
  process?: { intro: string; steps: { title: string; desc: string; image: ImageRef }[]; note?: string }
  beforeAfter?: { before: ImageRef; after: ImageRef; caption: string; note?: string }
  designSystem?: {
    intro: string
    vitrines: { title: string; image: ImageRef; storyId?: string }[]
    link?: { label: string; href: string; display: string }
  }
  results?: { stats: Stat[]; quotes: Quote[] }
}

/* ── HR System (Figma 464:2840) ── */
const hr: CaseStudy = {
  id: 'hr-system',
  title: 'HR System Redesign, Phase 2',
  summary: 'Took over and led UX/UI design for Phase 2 of an enterprise HR system, designing 9 core modules that cover the full employee lifecycle.',
  meta: {
    year: '2025 to present',
    role: 'Junior UX/UI Designer, Phase 2 lead',
    tools: 'Figma, Angular, PrimeNG, Storybook',
    result: ph('9 modules shipped, XX% faster daily tasks'),
  },
  startNote: 'start here, it takes 10 seconds',
  hero: {
    image: slot('src/assets/cases/hr/dashboard.webp', 'Employee dashboard, Phase 2', 1920, 1200),
    caption: 'Fig. 1   Employee dashboard, Phase 2',
    zoomNote: 'hover to zoom in',
    hotspots: [
      { x: 17.5, y: 23, title: 'Everything at a glance', text: 'Headcount, leave and pending approvals sit in one row, so managers act without opening a module.' },
      { x: 64.4, y: 46.3, title: ph('Audio guide 2: title to come'), text: ph('Audio guide 2: description to come.') },
      { x: 33.1, y: 81.3, title: ph('Audio guide 3: title to come'), text: ph('Audio guide 3: description to come.') },
    ],
  },
  problemGoals: {
    problems: [
      'Phase 1 covered only the basics, so HR staff still tracked leave, payroll changes and approvals in spreadsheets.',
      'Every module looked different, so people had to relearn each screen.',
      'There were no shared components, so developers rebuilt the same UI again and again.',
    ],
    goals: [
      'Cover the full employee lifecycle in 9 modules, from hiring to exit.',
      'One consistent design language across every module.',
      'A component library developers can use directly, documented in Storybook.',
    ],
  },
  process: {
    intro: 'Five steps, pinned in the order they happened.',
    note: 'the thread follows the work',
    steps: [
      { title: 'Research', desc: 'Interviews with HR staff and a review of Phase 1.', image: slot('process-1.webp', 'Research sketch', 392, 340) },
      { title: 'User flows', desc: 'Mapped 9 modules from hiring to exit.', image: slot('process-2.webp', 'User flow sketch', 392, 340) },
      { title: 'Wireframes', desc: 'Low fidelity screens tested with the team.', image: slot('process-3.webp', 'Wireframe sketch', 392, 340) },
      { title: 'UI design', desc: 'High fidelity screens built on the design system.', image: slot('process-4.webp', 'UI design screen', 392, 340) },
      { title: 'Handoff', desc: 'Specs and Storybook docs for developers.', image: slot('process-5.webp', 'Handoff specs', 392, 340) },
    ],
  },
  beforeAfter: {
    before: slot('before-phase1.webp', 'Phase 1 screen', 2080, 1240),
    after: slot('after-phase2.webp', 'Phase 2 screen', 2080, 1240),
    caption: 'Same screen, same data. Phase 2 groups actions by task and uses one shared component set.',
    note: 'drag me',
  },
  designSystem: {
    intro: '30 components and 107 icons, built once and reused across all 9 modules.',
    vitrines: [
      { title: 'Button', storyId: 'design-system-forms-data-entry-button--all-types', image: slot('src/assets/cases/hr/vitrine-button.webp', 'Button component', 600, 460) },
      { title: 'Date Picker', storyId: 'design-system-forms-data-entry-date-picker--interactable', image: slot('src/assets/cases/hr/vitrine-date-picker.webp', 'Date Picker component', 600, 460) },
      { title: 'Alert', storyId: 'design-system-forms-data-entry-alert--all-states', image: slot('src/assets/cases/hr/vitrine-alert.webp', 'Alert component', 600, 460) },
      { title: 'Color tokens', storyId: 'design-system-foundation-colors-semantic--default', image: slot('src/assets/cases/hr/vitrine-color-tokens.webp', 'Semantic colour tokens', 600, 460) },
      { title: 'Card: Table', storyId: 'design-system-layout-navigation-card--content-table', image: slot('src/assets/cases/hr/vitrine-card-table.webp', 'Card with a table', 600, 460) },
      { title: 'Icon set (107)', storyId: 'design-system-asset-icon--all-icons', image: slot('src/assets/cases/hr/vitrine-icon-set.webp', 'Icon set', 600, 460) },
    ],
    link: { label: 'View all on Storybook', href: 'https://hr-design-system.vercel.app', display: 'hr-design-system.vercel.app' },
  },
  results: {
    stats: [
      { value: '9', count: 9, label: 'modules shipped' },
      { value: '30', count: 30, label: 'components in the library' },
      { value: ph('XX%'), label: 'faster daily HR tasks' },
    ],
    quotes: [
      { text: ph('"A quote from an HR user or stakeholder about Phase 2 goes here."'), by: ph('Name, role') },
      { text: ph('"A second short quote, for example from a developer using the components."') },
    ],
  },
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  [hr.id]: hr,
}
