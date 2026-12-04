/**
 * Case study content (Figma: "Case Study v2" frames on the Portfolio page). One template
 * (src/pages/CaseStudy.tsx) renders every case: a fixed intro plaque, then the page's own
 * sections in order (each kind is an exhibit component), then the next-room door.
 *
 * Placeholders: anything the Figma frame shows as a placeholder (XX values, IMAGE SLOT,
 * placeholder quotes, placeholder palette colours, missing hotspot copy) is wrapped in ph(),
 * so it is easy to find and the page marks it (data-placeholder). Never replace a ph() with
 * invented content. tbc() marks real content that still needs the owner's confirmation.
 */

import vitrineButton from '../assets/cases/hr/vitrines/button.webp'
import vitrineDatePicker from '../assets/cases/hr/vitrines/date-picker.webp'
import vitrineAlert from '../assets/cases/hr/vitrines/alert.webp'
import vitrineColorTokens from '../assets/cases/hr/vitrines/color-tokens.webp'
import vitrineCardTable from '../assets/cases/hr/vitrines/card-table.webp'
import vitrineIconSet from '../assets/cases/hr/vitrines/icon-set.webp'
import weddingMain from '../assets/UI-wedding1.webp'
import weddingPackage from '../assets/UI-wedding2.webp'
import weddingLogin from '../assets/UI-wedding3.webp'
import weddingCustomise from '../assets/UI-wedding4.webp'
import weddingDetails from '../assets/UI-wedding5.webp'
import weddingPdf from '../assets/UI-wedding6.webp'
import weddingPreview from '../assets/UI-wedding7.webp'
import weddingWfPdf from '../assets/wireframe-wedding1.webp'
import weddingWfMain from '../assets/wireframe-wedding3.webp'

/** A placeholder from the design, kept as-is until the real content exists. */
export type Ph = { ph: string }
export const ph = (text: string): Ph => ({ ph: text })
/** Real content that still needs the owner's confirmation (rendered as normal text, data-tbc). */
export type Tbc = { tbc: string }
export const tbc = (text: string): Tbc => ({ tbc: text })
export type Text = string | Ph | Tbc
export const isPh = (t: Text | undefined): t is Ph => typeof t === 'object' && t !== null && 'ph' in t
export const isTbc = (t: Text | undefined): t is Tbc => typeof t === 'object' && t !== null && 'tbc' in t
export const textOf = (t: Text) => (isPh(t) ? t.ph : isTbc(t) ? t.tbc : t)

/** An image slot: `src` null shows the IMAGE SLOT placeholder labelled with `slot`. */
export type ImageRef = { src: string | null; slot: string; alt: string; width: number; height: number }
const slot = (file: string, alt: string, width: number, height: number): ImageRef => ({ src: null, slot: file, alt, width, height })
const img = (src: string, file: string, alt: string, width: number, height: number): ImageRef => ({ src, slot: file, alt, width, height })

export type Hotspot = { x: number; y: number; title: Text; text: Text } // x, y: % of the artwork
export type Stat = { value: Text; count?: number; suffix?: string; label: string } // count: animate 0 -> count
export type Quote = { text: Text; by?: Text }

/* ── section kinds (one exhibit component each, see src/components/case/exhibits) ── */
export type HeroSection = { kind: 'hero'; image: ImageRef; caption: string; hotspots: Hotspot[]; zoomNote?: string }
export type TriptychSection = { kind: 'triptych'; left: ImageRef; center: ImageRef; right: ImageRef; caption: string }
export type ProblemGoalsSection = { kind: 'problemGoals'; title: string; problems: string[]; goals: string[] }
export type ProcessSection = { kind: 'process'; title: string; intro: string; steps: { title: string; desc: string; image: ImageRef }[]; note?: string }
export type BeforeAfterSection = { kind: 'beforeAfter'; title: string; before: ImageRef; after: ImageRef; caption: string; note?: string }
export type VitrinesSection = {
  kind: 'vitrines'; title: string; intro: string
  vitrines: { title: string; image: ImageRef; storyId?: string }[]
  link?: { label: string; href: string; display: string }
}
/** The right page (quotes) is hidden while every quote is still a placeholder, unless
 *  showPlaceholderQuotes is set (Figma annotation: hide it until real quotes exist). */
export type ResultsSection = { kind: 'results'; title: string; stats: Stat[]; quotes: Quote[]; showPlaceholderQuotes?: boolean }
export type OverviewSection = { kind: 'overview'; title: string; quote: string; body: string }
export type JourneySection = { kind: 'journey'; title: string; intro: string; steps: { title: string; image: ImageRef }[] }
export type PalettesSection = {
  kind: 'palettes'; title: string; intro: string
  /** chips: page-local colours (allowed by the brief for the wedding palettes) */
  palettes: { name: string; chips: Text[]; note?: string; chosen?: boolean }[]
  specimen?: { glyph: string; name: string; desc: string }
}
/** Salon hang: screens placed on a stage (Figma coordinates), each on its own wire. */
export type SalonSection = { kind: 'salon'; title: string; intro: string; stage: { w: number; h: number }; screens: { image: ImageRef; x: number; y: number; w: number; h: number }[] }
export type RecognitionSection = { kind: 'recognition'; title: string; award: { kicker: string; title: string; sub: string }; heading: string; body: string }

export type Section = HeroSection | TriptychSection | ProblemGoalsSection | ProcessSection | BeforeAfterSection
  | VitrinesSection | ResultsSection | OverviewSection | JourneySection | PalettesSection | SalonSection | RecognitionSection

export type CaseStudy = {
  id: string
  title: string
  summary: Text
  meta: { year: string; role: Text; tools: string; result: Text }
  /** 'left': the HR-style plaque; 'centered': chapel plaque with inner border, flourish and wax seal */
  plaque?: { style: 'left' | 'centered'; seal?: string }
  startNote?: string
  sections: Section[]
  /** door: 'folds' sways each curtain fold in turn on hover (Wedding annotation); note: the
   *  hand note beside the door (default 'next room this way'; omitted when a frame has none) */
  door?: { sway: 'whole' | 'folds'; note?: string }
}

/* ── HR System (Figma 464:2840) ── */
const hr: CaseStudy = {
  id: 'hr-system',
  title: 'HR System Redesign: Phase 2', // old page title (Figma: 'HR System Redesign, Phase 2')
  summary: 'Took over and led UX/UI design for Phase 2 of an enterprise HR system, designing 9 core modules that cover the full employee lifecycle.',
  meta: {
    year: '2025 to present',
    role: tbc('Junior UX/UI Designer, Phase 2 lead'), // Figma wording, awaiting confirmation
    tools: 'Figma, Angular, PrimeNG, Storybook',
    result: ph('9 modules shipped, XX% faster daily tasks'),
  },
  startNote: 'start here, it takes 10 seconds',
  sections: [
    {
      kind: 'hero',
      image: slot('src/assets/cases/hr/dashboard.webp', 'Employee dashboard, Phase 2', 1920, 1200),
      caption: 'Fig. 1   Employee dashboard, Phase 2',
      zoomNote: 'hover to zoom in',
      hotspots: [
        { x: 17.5, y: 23, title: 'Everything at a glance', text: 'Headcount, leave and pending approvals sit in one row, so managers act without opening a module.' },
        { x: 64.4, y: 46.3, title: ph('Audio guide 2: title to come'), text: ph('Audio guide 2: description to come.') },
        { x: 33.1, y: 81.3, title: ph('Audio guide 3: title to come'), text: ph('Audio guide 3: description to come.') },
      ],
    },
    {
      kind: 'problemGoals',
      title: 'Problem & Goals',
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
    // the 4 real steps and their text from the old HR case study (the 5 Figma steps were design placeholders)
    {
      kind: 'process',
      title: 'Process',
      intro: 'Four steps, pinned in the order they happened.', // Figma: 'Five steps, ...' (adjusted to the 4 real steps)
      note: 'the thread follows the work',
      steps: [
        { title: 'Handover & Discovery', desc: 'Reviewed Phase 1 deliverables, existing components, and design tokens. Mapped out the 9 modules to understand scope and dependencies: Recruit, PMS, Training, Employee, Offboarding, Disciplinary Management, Competency Management, IDP, Talent Management, and Career Development.', image: slot('process-1.webp', 'Handover and discovery', 512, 444) },
        { title: 'User Flow & Information Architecture', desc: 'Defined user flows for each module based on HR workflows and stakeholder requirements. Structured the information architecture to ensure logical navigation across interconnected modules covering the full employee lifecycle.', image: slot('process-2.webp', 'User flows and information architecture', 512, 444) },
        { title: 'UI Design & Design System Alignment', desc: 'Designed all 9 modules in Figma, extending the Design System with new components and patterns where needed. Maintained consistency across modules through shared tokens, reusable components, and documented interaction states.', image: slot('process-3.webp', 'UI design', 512, 444) },
        { title: 'Prototype & Handoff', desc: 'Built interactive prototypes for key user journeys across each module. Prepared developer-ready handoff documentation including component specs, spacing guidelines, and annotated flows to streamline the development process.', image: slot('process-4.webp', 'Prototype and handoff', 512, 444) },
      ],
    },
    {
      kind: 'beforeAfter',
      title: 'Before / After',
      before: slot('before-phase1.webp', 'Phase 1 screen', 2080, 1240),
      after: slot('after-phase2.webp', 'Phase 2 screen', 2080, 1240),
      caption: 'Same screen, same data. Phase 2 groups actions by task and uses one shared component set.',
      note: 'drag me',
    },
    {
      kind: 'vitrines',
      title: 'Design System',
      intro: '30 components and 107 icons, built once and reused across all 9 modules.',
      // snapshots captured from the Storybook stories (iframe, cropped to the component, 600 x 460)
      vitrines: [
        { title: 'Button', storyId: 'design-system-forms-data-entry-button--all-types', image: img(vitrineButton, 'src/assets/cases/hr/vitrines/button.webp', 'Button component', 600, 460) },
        { title: 'Date Picker', storyId: 'design-system-forms-data-entry-date-picker--interactable', image: img(vitrineDatePicker, 'src/assets/cases/hr/vitrines/date-picker.webp', 'Date Picker component', 600, 460) },
        { title: 'Alert', storyId: 'design-system-forms-data-entry-alert--all-states', image: img(vitrineAlert, 'src/assets/cases/hr/vitrines/alert.webp', 'Alert component', 600, 460) },
        { title: 'Color tokens', storyId: 'design-system-foundation-colors-semantic--default', image: img(vitrineColorTokens, 'src/assets/cases/hr/vitrines/color-tokens.webp', 'Semantic colour tokens', 600, 460) },
        { title: 'Card: Table', storyId: 'design-system-layout-navigation-card--content-table', image: img(vitrineCardTable, 'src/assets/cases/hr/vitrines/card-table.webp', 'Card with a table', 600, 460) },
        { title: 'Icon set (107)', storyId: 'design-system-asset-icon--all-icons', image: img(vitrineIconSet, 'src/assets/cases/hr/vitrines/icon-set.webp', 'Icon set', 600, 460) },
      ],
      link: { label: 'View all on Storybook', href: 'https://hr-design-system.vercel.app', display: 'hr-design-system.vercel.app' },
    },
    {
      kind: 'results',
      title: 'Results',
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
  ],
}

/* ── IMPACT Wedding (Figma 473:2883, "chapel room") ── */
const wedding: CaseStudy = {
  id: 'impact-wedding',
  title: 'IMPACT Wedding',
  // confirmed by the owner: a freelance project done during the internship
  summary: 'A freelance project I took on during my internship. It helps couples choose wedding decorations and tell the organizer team exactly what they want.',
  meta: { year: '2024', role: 'Freelance, during internship', tools: 'Figma', result: 'Popular Vote, R2i' },
  plaque: { style: 'centered', seal: 'W' },
  door: { sway: 'folds' }, // no hand note by the door in this frame
  sections: [
    {
      kind: 'triptych',
      // existing screens from the old case study (tall full-page captures, shown from the top)
      left: img(weddingPackage, 'wedding/package.webp', 'Package selection page', 1440, 2590),
      center: img(weddingMain, 'wedding/main.webp', 'Main page', 1440, 2114),
      right: img(weddingPdf, 'wedding/summary.webp', 'Final summary as a PDF document', 1440, 2795),
      caption: 'Fig. 1   Main page with package selection and the final summary',
    },
    {
      kind: 'overview',
      title: 'Overview',
      quote: '"I want it to look like this" is hard to say when you are choosing from a catalog of hundreds of items.',
      body: 'The wedding organizer team wanted a better way for clients to pick decoration items and share their preferences. The site walks couples from a package to a fully customised design, then turns their choices into a PDF the team can work from.',
    },
    {
      kind: 'journey',
      title: 'User journey',
      intro: 'Low fidelity wireframes first, to agree on the flow before any visual design.',
      steps: [
        { title: 'Main page', image: img(weddingWfMain, 'wf-1.webp', 'Main page wireframe', 1440, 2058) },
        { title: 'Package selection', image: slot('wf-2.webp', 'Package selection wireframe', 260, 340) },
        { title: 'Customise design', image: slot('wf-3.webp', 'Customise design wireframe', 260, 340) },
        { title: 'Design preview', image: slot('wf-4.webp', 'Design preview wireframe', 260, 340) },
        { title: 'Summary', image: slot('wf-5.webp', 'Summary wireframe', 260, 340) },
        { title: 'PDF report', image: img(weddingWfPdf, 'wf-6.webp', 'PDF report wireframe', 1440, 2254) },
      ],
    },
    {
      kind: 'palettes',
      title: 'Design System',
      intro: 'Three palettes explored, one chosen to match the client brand and the romantic tone of the event. Typeface: Sukhumvit Set.',
      palettes: [
        { name: 'Palette A', note: 'colours are placeholders', chips: [ph('#E9D5CF'), ph('#C99A8C'), ph('#8C5E58'), ph('#3D2B2A')] },
        { name: 'Palette B', note: 'colours are placeholders', chosen: true, chips: [ph('#F3E6D8'), ph('#D8B98F'), ph('#A47B4F'), ph('#3B3026')] },
        { name: 'Palette C', note: 'colours are placeholders', chips: [ph('#E6E3EE'), ph('#B8AFCF'), ph('#7C6E9A'), ph('#2F2A3D')] },
      ],
      specimen: { glyph: 'Aa', name: 'Sukhumvit Set', desc: 'Thai and Latin in one family, soft and readable.' },
    },
    {
      kind: 'salon',
      title: 'UI Design',
      intro: 'A soft, romantic interface. Clear steps, big previews, nothing to learn.',
      stage: { w: 1040, h: 620 },
      screens: [
        { x: 0, y: 40, w: 560, h: 350, image: img(weddingLogin, 'wedding/ui-1.webp', 'Login screen', 1440, 1024) },
        { x: 620, y: 40, w: 420, h: 260, image: img(weddingCustomise, 'wedding/ui-2.webp', 'Customise design screen', 1440, 3033) },
        { x: 620, y: 360, w: 200, h: 260, image: img(weddingDetails, 'wedding/ui-3.webp', 'Decoration details screen', 1440, 3917) },
        { x: 840, y: 360, w: 200, h: 260, image: img(weddingPreview, 'wedding/ui-4.webp', 'Design preview screen', 1440, 2590) },
        { x: 0, y: 430, w: 560, h: 190, image: slot('wedding/ui-5.webp', 'Interface screen', 1120, 380) },
      ],
    },
    {
      kind: 'recognition',
      title: 'Recognition',
      award: { kicker: 'POPULAR', title: 'VOTE', sub: 'R2i' },
      heading: 'Popular Vote award at R2i, Routine to Innovation.',
      body: 'The concept was recognised for being easy to use and lovely to look at. With further development it could become an internal tool that helps clients and staff plan weddings together.',
    },
  ],
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  [hr.id]: hr,
  [wedding.id]: wedding,
}
