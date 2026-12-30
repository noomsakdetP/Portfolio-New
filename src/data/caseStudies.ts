/**
 * Case study content (Figma: "Case Study v2" frames on the Portfolio page). One template
 * (src/pages/CaseStudy.tsx) renders every case: a fixed intro plaque, then the page's own
 * sections in order (each kind is an exhibit component), then the next-room door.
 *
 * Placeholders: anything the Figma frame shows as a placeholder (XX values, IMAGE SLOT,
 * placeholder quotes, placeholder palette colours, missing hotspot copy) is wrapped in ph(),
 * so it is easy to find and the page marks it (data-placeholder). Never replace a ph() with
 * invented content. tbc() marks real content that still needs the owner's confirmation.
 *
 * Ship mode (src/data/ship.ts): production builds hide every ph() and every image slot
 * without a real image (the item, or the section when nothing real is left). Dev shows them
 * with a 'placeholder' badge. VITE_SHOW_PLACEHOLDERS=true|false overrides either way.
 */

import hrBanner from '../assets/project-banner.webp'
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
import flexOnboarding from '../assets/UI Design6.webp'
import flexBrowse from '../assets/UI Design5.webp'
import flexClaim from '../assets/UI Design2.webp'
import flexHome from '../assets/UI Design4.webp'
import flexIaFlow from '../assets/cases/flex/ia-flow.webp'
import flexSketch from '../assets/cases/flex/sketch.webp'
import flexPersona1 from '../assets/cases/flex/persona-1.webp'
import flexPersona2 from '../assets/cases/flex/persona-2.webp'
import flexPersona3 from '../assets/cases/flex/persona-3.webp'
import hireLanding from '../assets/cases/hirehub/landing-full.webp'
import hireDesktop from '../assets/cases/hirehub/desktop.webp'
import hireFeature1 from '../assets/cases/hirehub/feature-1.webp'
import hireFeature2 from '../assets/cases/hirehub/feature-2.webp'
import hireFeature3 from '../assets/cases/hirehub/feature-3.webp'
import hireFeature4 from '../assets/cases/hirehub/feature-4.webp'
import hireFeature5 from '../assets/cases/hirehub/feature-5.webp'
import hireFeature6 from '../assets/cases/hirehub/feature-6.webp'
import cleanDiscover from '../assets/cases/cleannearu/1.webp'
import cleanCustomise from '../assets/cases/cleannearu/2.webp'
import cleanOrder from '../assets/cases/cleannearu/3.webp'
import cleanTrack from '../assets/cases/cleannearu/4.webp'
import cleanIaFlow from '../assets/cases/cleannearu/ia-flow.webp'
import cleanMockup from '../assets/cases/cleannearu/mockup.webp'
import cleanWireframe from '../assets/cases/cleannearu/wireframe.webp'
import cleanUi from '../assets/cases/cleannearu/ui-design.webp'
import cleanCertificate from '../assets/cases/cleannearu/certificate.webp'

// The HR dashboard replaces the banner as the hero as soon as the file exists (no code change).
const hrDashboard = Object.values(import.meta.glob<string>('../assets/cases/hr/dashboard.webp', { eager: true, import: 'default' }))[0] as string | undefined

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
/** A step's image is optional: ship mode removes a missing one and keeps the step's text. */
export type ProcessSection = { kind: 'process'; title: string; intro: string; steps: { title: string; desc: string; image?: ImageRef }[]; note?: string }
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
  /** chips: page-local colours (allowed by the brief for the wedding palettes), in labelled groups of shades */
  palettes: { name: string; groups: { label: string; chips: Text[] }[]; note?: Text; chosen?: boolean }[]
  specimen?: { glyph: string; name: string; desc: string }
}
/** Salon hang: screens placed on a stage (Figma coordinates), each on its own wire. */
export type SalonSection = { kind: 'salon'; title: string; intro: string; stage: { w: number; h: number }; screens: { image: ImageRef; x: number; y: number; w: number; h: number }[] }
export type RecognitionSection = { kind: 'recognition'; title: string; award: { kicker: string; title: string; sub: string }; heading: string; body: string }

/** Phones in one vitrine (Flexible Benefits hero). `featured`: the middle, highest phone; its
 *  screen auto scrolls when `scroll` is set (a long screenshot). */
export type PhoneVitrineSection = { kind: 'phoneVitrine'; label: string; featured: number; phones: { label: string; image: ImageRef; scroll?: boolean }[] }
/** Handwritten goals on a ruled index card, one per line. */
export type IndexCardSection = { kind: 'indexCard'; title: string; kicker: string; lines: string[] }
/** Research as index cards in an archive drawer, with an optional image beside it. */
export type ArchiveSection = { kind: 'archive'; title: string; intro: string; cards: { title: string; text: string }[]; aside?: { image: ImageRef; caption: string } }
/** Oval persona portraits; a portrait with `back` notes (goals, pains, habits) flips to show
 *  them. Without `back` the portrait is static (no empty backs). */
export type PortraitsSection = {
  kind: 'portraits'; title: string; intro: string
  people: { name: Text; desc: Text; image: ImageRef; back?: { label: string; text: Text }[] }[]
}
/** Paper sketch, an arrow, then the prototype phone (poster image, optional screen recording). */
export type SketchSection = {
  kind: 'sketch'; title: string; sketch: ImageRef; phone: ImageRef; video?: string; caption: string
  link?: { label: string; href: string | null } // href null: link still to come (a placeholder; ship mode removes it)
}
/** Gauge dials. `fraction` (0..1) is how far the arc and needle go; `count` animates the number
 *  (`decimals` places, or `time`: count is seconds shown as m:ss). A gauge without `fraction`
 *  (nothing to measure it against) is a stopwatch card: the number and a small clock, no arc. */
export type Gauge = { label: string; value: Text; count?: number; decimals?: number; time?: boolean; suffix?: string; fraction?: number }
export type GaugesSection = { kind: 'gauges'; title: string; intro: string; note?: string; gauges: Gauge[] }

/** A long screenshot in a gold frame that pans on hover, with handwritten callouts around it.
 *  Callout geometry is in frame pixels (Figma frame 452 x 872): the note box, and its line
 *  (an SVG box plus a path drawn from the note towards the frame). */
export type ScrollFrameSection = {
  kind: 'scrollFrame'; image: ImageRef; caption: string; label: string
  callouts: { text: string; x: number; y: number; w: number; line: { x: number; y: number; w: number; h: number; d: string } }[]
}
/** Overview paragraph with a sticky note for the brief. */
export type BriefSection = { kind: 'brief'; title: string; body: string; note: { kicker: string; text: string } }
/** Postcards pinned to the wall: a feature screen, a numbered stamp, the feature name. A card
 *  with `back` flips (hover, Enter or tap) to that description. */
export type PostcardsSection = { kind: 'postcards'; title: string; note?: string; cards: { title: Text; image: ImageRef; back?: Text }[] }
/** A desktop screen on a stand with a phone beside it. */
export type ResponsiveSection = { kind: 'responsive'; title: string; desktop: ImageRef; mobile: ImageRef; caption: string }
/** A handwritten letter on ruled paper, signed. */
export type LetterSection = { kind: 'letter'; title: string; heading: string; paragraphs: string[]; signature: string }

/* Clean near U: stage sections carry `stage` ('STAGE 1 OF 5'), shown after the section number. */
/** Phones standing on a shelf, each at its tilt. */
export type ShelfSection = { kind: 'shelf'; label: string; caption: string; phones: { image: ImageRef; tilt: number }[] }
/** Fact tags hanging from a rail on strings (alternating string lengths). */
export type TagsSection = { kind: 'tags'; title: string; stage?: string; intro: string; tags: string[] }
/** A persona badge on a lanyard, with a quote bubble and a side note. */
export type BadgeSection = {
  kind: 'badge'; title: string; stage?: string; intro: string
  persona: { kicker: string; name: string; age: string; role: string; desc: string; photo?: ImageRef }
  quote?: Text; quoteNote?: Text
}
/** How might we stickies, and an Impact / Effort matrix with feature pins (x, y: % of the plot). */
export type HmwSection = {
  kind: 'hmw'; title: string; stage?: string; questions: Text[]; note?: Text; caption: string; pinsNote?: Text
  quadrants: [string, string, string, string]; axes: { y: string; x: string }
  pins: { id: string; name: Text; x: number; y: number }[]
}
/** An image beside layers that fan out as the section scrolls. */
export type LayersSection = { kind: 'layers'; title: string; stage?: string; intro: string; flow: ImageRef; layers: { label: string; image: ImageRef }[] }
/** Question bubbles and a framed certificate. */
export type CertificateSection = { kind: 'certificate'; title: string; stage?: string; intro: string; questions: Text[]; note?: Text; certificate: ImageRef; caption: string }

export type Section = HeroSection | TriptychSection | ProblemGoalsSection | ProcessSection | BeforeAfterSection
  | VitrinesSection | ResultsSection | OverviewSection | JourneySection | PalettesSection | SalonSection | RecognitionSection
  | PhoneVitrineSection | IndexCardSection | ArchiveSection | PortraitsSection | SketchSection | GaugesSection
  | ScrollFrameSection | BriefSection | PostcardsSection | ResponsiveSection | LetterSection
  | ShelfSection | TagsSection | BadgeSection | HmwSection | LayersSection | CertificateSection

/** Anchor id per section kind (ticket holes and floor plan rooms jump here). */
export const SECTION_ID: Record<Section['kind'], string> = {
  hero: 'hero', triptych: 'hero', problemGoals: 'problem', process: 'process', beforeAfter: 'before-after',
  vitrines: 'design-system', palettes: 'design-system', results: 'results', overview: 'overview',
  journey: 'journey', salon: 'ui-design', recognition: 'recognition',
  phoneVitrine: 'hero', indexCard: 'goal', archive: 'research', portraits: 'personas', sketch: 'prototype', gauges: 'usability',
  scrollFrame: 'hero', brief: 'overview', postcards: 'features', responsive: 'result', letter: 'learnings',
  shelf: 'hero', tags: 'empathize', badge: 'define', hmw: 'ideate', layers: 'prototype', certificate: 'test',
}

export type CaseStudy = {
  id: string
  title: string
  summary: Text
  /** resultLabel: the 4th meta label (default RESULT; Hire Hub: FOCUS) */
  meta: { year: string; role: Text; tools: string; result?: Text; resultLabel?: string }
  /** 'left': the HR-style plaque; 'centered': chapel plaque with inner border, flourish and wax seal.
   *  counter: a split-flap visitor counter beside the plaque (Flexible Benefits).
   *  'sketchbook': a spiral sketchbook spread, meta handwritten on the right page, `note` in red
   *  under the summary (Hire Hub).
   *  floorPlan: a floor plan of the stages beside the plaque; a pin marks the stage in view and
   *  each room scrolls to its section (Clean near U). */
  plaque?: { style: 'left' | 'centered' | 'sketchbook'; seal?: string; note?: string; counter?: { label: string; value: number; digits: number; note?: string }
    floorPlan?: { title: string; note: string; rooms: { label: string; target: string; closed?: boolean }[] } }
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
    role: 'Junior UX/UI Designer, Phase 2', // confirmed by the owner
    tools: 'Figma, Angular, PrimeNG, Storybook',
    result: ph('9 modules shipped, XX% faster daily tasks'),
  },
  startNote: 'start here, it takes 10 seconds',
  sections: [
    // Until hr/dashboard.webp exists: the real date picker screen (project-banner), without the
    // audio guide pins (they describe the dashboard). Check the dashboard's width / height when it lands.
    hrDashboard ? {
      kind: 'hero',
      image: img(hrDashboard, 'src/assets/cases/hr/dashboard.webp', 'Employee dashboard, Phase 2', 1920, 1200),
      caption: 'Fig. 1   Employee dashboard, Phase 2',
      zoomNote: 'hover to zoom in',
      hotspots: [
        { x: 17.5, y: 23, title: 'Everything at a glance', text: 'Headcount, leave and pending approvals sit in one row, so managers act without opening a module.' },
        { x: 64.4, y: 46.3, title: ph('Audio guide 2: title to come'), text: ph('Audio guide 2: description to come.') },
        { x: 33.1, y: 81.3, title: ph('Audio guide 3: title to come'), text: ph('Audio guide 3: description to come.') },
      ],
    } : {
      kind: 'hero',
      image: img(hrBanner, 'project-banner.webp', 'Date picker component in the HR design system Storybook', 1895, 906),
      caption: 'Fig. 1   Date picker, HR System Phase 2',
      zoomNote: 'hover to zoom in',
      hotspots: [],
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
      // the old page's text. Only the final palette still exists: its colours are sampled from
      // Typography.png (the hex labels printed there don't match its swatches; Secondary repeats a shade there too)
      intro: 'Three distinct color palettes were explored to provide visual flexibility, and a final palette was selected that best represented the client\'s brand and the nature of the event. The result is a cohesive and emotionally engaging UI that elevates the digital wedding planning experience.',
      palettes: [
        {
          name: 'Final palette', chosen: true,
          groups: [
            { label: 'Primary', chips: ['#E6C7BB', '#D8AC9B', '#C38770'] },
            { label: 'Secondary', chips: ['#EBB8B6', '#EBB8B6', '#CE6965'] },
            { label: 'Third', chips: ['#FBEAD1', '#F7D9B1', '#F2BD7F'] },
          ],
        },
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

/* ── Flexible Benefits Awareness (Figma 474:2926, "research room") ── */
const flex: CaseStudy = {
  id: 'flexible-benefits',
  title: 'Flexible Benefits Awareness',
  summary: 'A mobile app that helps employees understand their flexible benefits and actually use them. I led research, ideation and design.',
  meta: { year: 'May 2024 to Feb 2025', role: 'UX/UI Design Intern', tools: 'Figma, FigJam, Google Forms, Power BI', result: 'Tested with 17 people' },
  plaque: { style: 'left', counter: { label: 'PARTICIPANTS TESTED', value: 17, digits: 3, note: 'real people, real tasks, real numbers' } },
  door: { sway: 'whole' }, // no hand note by the door in this frame
  sections: [
    {
      kind: 'phoneVitrine',
      label: 'App screens: onboarding, browsing benefits and claiming one',
      featured: 1,
      phones: [
        { label: 'Onboarding', image: img(flexOnboarding, 'flex/1.webp', 'Onboarding: pick the topics you care about', 390, 844) },
        { label: 'Browse benefits', scroll: true, image: img(flexBrowse, 'flex/2.webp', 'Browse benefits: the full list of coupons and benefits', 390, 1722) },
        { label: 'Claim a benefit', image: img(flexClaim, 'flex/3.webp', 'Claim a benefit: the coupon with its barcode', 390, 1196) },
      ],
    },
    {
      kind: 'indexCard',
      title: 'Goal',
      kicker: 'GOAL',
      // the 3 goals from the old case study (Figma still shows a single goal sentence)
      lines: [
        'Measure the average time users take to complete essential tasks during usability testing.',
        'Measure the percentage of users who can complete tasks without assistance.',
        'Evaluate overall user satisfaction with a standard SUS questionnaire.',
      ],
    },
    {
      kind: 'archive',
      title: 'Research',
      intro: 'Personas were built from internal data. Three cuts of the data shaped everything after.',
      cards: [
        { title: 'By gender', text: 'Split the data to see how needs differ.' },
        { title: 'By generation', text: 'Gen Z, Millennials and Gen X use benefits differently.' },
        { title: 'Top 5 activities', text: 'The five most joined activities from last year.' },
      ],
      aside: { image: img(flexIaFlow, 'flex/ia-flow.webp', 'Information architecture flow', 1200, 1345), caption: 'Information architecture flow' },
    },
    {
      kind: 'portraits',
      title: 'Personas',
      intro: 'Three people at different life stages, each with different reasons to care about benefits.',
      // portraits cropped from the old persona cards (Persona 1 to 3.png), low resolution until
      // sharper photos arrive. No goals / pains / habits exist yet, so the portraits do not flip.
      people: [
        { name: 'Recent Graduate', desc: 'Early career, wants to grow. Tech savvy, explores new features, values learning, wellness and networking.',
          image: img(flexPersona1, 'flex/persona-1.webp', 'Portrait of the recent graduate persona', 195, 170) },
        { name: 'Mid-Career with Family', desc: 'Puts work-life balance first and wants benefits that support the family: healthcare, flexible hours and education. Practical, and favours features that save time.',
          image: img(flexPersona2, 'flex/persona-2.webp', 'Portrait of the mid-career persona with family', 194, 171) },
        { name: 'Near Retirement', desc: 'Values security, medical cover and clear processes. Slower to adopt new technology, so simple, accessible screens matter most.',
          image: img(flexPersona3, 'flex/persona-3.webp', 'Portrait of the near retirement persona', 196, 171) },
      ],
    },
    {
      kind: 'sketch',
      title: 'From sketch to prototype',
      sketch: img(flexSketch, 'flex/sketch.webp', 'Hand sketches of the mobile screens', 752, 625),
      // poster until the screen recording exists (flex/prototype.mp4)
      phone: img(flexHome, 'flex/prototype.webp', 'Prototype home screen with points and benefits', 391, 843),
      caption: 'Sketches first, for clarity on a small screen. Then a clean UI in the company style, with claiming and onboarding simplified.',
      link: { label: 'Open Figma prototype', href: null },
    },
    {
      kind: 'gauges',
      title: 'Usability testing',
      intro: '17 participants completed real tasks before the design moved forward.',
      // real results from the old case study (16 of 17 succeeded). The time has no target or limit
      // (it is a baseline), so it is a stopwatch card rather than a dial.
      gauges: [
        { label: 'Task success', value: '94.12%', count: 94.12, decimals: 2, suffix: '%', fraction: 0.9412 },
        { label: 'SUS score (out of 100)', value: '69', count: 69, fraction: 0.69 },
        { label: 'Avg. time on task', value: '1:38', count: 98, time: true },
      ],
    },
  ],
}

/* ── IMPACT Hire Hub (Figma 475:2969, "sketchbook room") ── */
const hire: CaseStudy = {
  id: 'impact-hire-hub',
  title: 'IMPACT Hire Hub',
  summary: 'A recruitment landing page for IMPACT Exhibition Management. One place for job seekers to find roles and apply.',
  // usability testing was done (confirmed by the owner; the old page is outdated on this)
  meta: { year: 'May 2024 to Feb 2025', role: 'UX/UI Design Intern, in a team', tools: 'Figma, Usability testing', result: 'User flows, responsive layout', resultLabel: 'FOCUS' },
  plaque: { style: 'sketchbook', note: 'my very first real UX/UI project!' },
  door: { sway: 'whole' }, // no hand note by the door in this frame
  sections: [
    {
      kind: 'scrollFrame',
      label: 'The IMPACT Hire Hub landing page',
      // the full landing page capture from the old case study (feature-01.png)
      image: img(hireLanding, 'hirehub/landing-full.webp', 'The full IMPACT Hire Hub landing page: job search, job categories and footer', 800, 2125),
      caption: 'Fig. 1   Hover the frame to scroll the whole page',
      callouts: [
        { text: 'clear job categories up top', x: -354, y: 146, w: 240, line: { x: -264, y: 218, w: 300, h: 40, d: 'M 0 0 C 80 10 180 20 300 40' } },
        { text: 'short apply form, fewer steps', x: 506, y: 376, w: 240, line: { x: 386, y: 420, w: 110, h: 8, d: 'M 110 7.5 C 70 -2.5 30 -2.5 0 7.5' } },
        { text: 'works on mobile too', x: -354, y: 726, w: 240, line: { x: -264, y: 696, w: 280, h: 30, d: 'M 0 30 C 100 20 200 10 280 0' } },
      ],
    },
    {
      kind: 'brief',
      title: 'Overview',
      body: 'IMPACT Exhibition Management needed one clear place for external job seekers. The old process was long and spread across channels, so the brief was a recruitment landing page that makes applying feel simple.',
      note: { kicker: 'THE BRIEF', text: 'Better application experience + one hub for every opening.' },
    },
    {
      kind: 'postcards',
      title: 'Key features',
      // the 6 features and descriptions from the old case study, each with its own old screen
      cards: [
        { title: 'Job Recommendation', back: "Suggests relevant job openings based on the candidate's selected field of interest during registration.",
          image: img(hireFeature1, 'hirehub/feature-1.webp', 'Recommended jobs grouped by category on the landing page', 600, 584) },
        { title: 'Job Search', back: 'Allows users to search for jobs using filters such as location, department, and job type.',
          image: img(hireFeature2, 'hirehub/feature-2.webp', 'Job search with location, department and job type filters', 855, 417) },
        { title: 'Resume Upload', back: 'Applicants can upload their own resumes directly through the system for faster processing.',
          image: img(hireFeature3, 'hirehub/feature-3.webp', 'Resume upload dialog', 600, 579) },
        { title: 'NPS Feedback', back: 'Allows applicants to rate their application experience using a Net Promoter Score (NPS), helping the company collect valuable feedback for future improvements.',
          image: img(hireFeature4, 'hirehub/feature-4.webp', 'Rating the application experience from 1 to 10', 600, 579) },
        { title: 'Application Step Tracker', back: 'Collects user information step by step to reduce friction and minimize overwhelm throughout the application process.',
          image: img(hireFeature5, 'hirehub/feature-5.webp', 'Application form with the three step tracker', 600, 580) },
        { title: 'Application Status Tracking', back: 'Let candidates track the real-time status of their application after submission, such as "Under Review," "Interview Scheduled," or "Accepted."',
          image: img(hireFeature6, 'hirehub/feature-6.webp', 'Application history with the status of each application', 600, 600) },
      ],
    },
    {
      kind: 'responsive',
      title: 'Result',
      desktop: img(hireDesktop, 'hirehub/desktop.webp', 'The landing page on desktop', 1200, 742),
      mobile: slot('hirehub/mobile.webp', 'The landing page on mobile', 420, 880),
      caption: 'One design, desktop and mobile.',
    },
    {
      kind: 'letter',
      title: 'Learnings',
      heading: 'Note to myself, 2024',
      paragraphs: [
        'This was my first real UX/UI project and my first time working as part of a design team. I learned how to structure user flows, design responsive layouts and think critically about making a long, complex process shorter.',
        'It was a live internship project, so some data was incomplete. Usability testing showed me how much real feedback changes a design, and I keep improving with that in mind.',
      ],
      signature: 'Noom',
    },
  ],
}

/* ── Clean near U (Figma 476:3012, "floor plan room") ── */
const clean: CaseStudy = {
  id: 'clean-near-u',
  title: 'Clean near U',
  summary: 'A clean food ordering app from a UX certification course. It helps busy people find, customise and order healthy meals nearby.',
  // year from the certificate (Figma says 2023); tools as in Figma
  meta: { year: '2025', role: 'UX/UI Designer', tools: 'Figma, Prototyping', result: 'Design thinking, 5 stages', resultLabel: 'METHOD' },
  plaque: {
    style: 'left',
    floorPlan: {
      title: 'FLOOR PLAN',
      note: 'you are here',
      rooms: [
        { label: 'Empathize', target: 'empathize' },
        { label: 'Define', target: 'define' },
        { label: 'Ideate', target: 'ideate' },
        { label: 'Prototype', target: 'prototype' },
        { label: 'Test', target: 'test' },
      ],
    },
  },
  door: { sway: 'whole' }, // no hand note by the door in this frame
  sections: [
    {
      kind: 'shelf',
      label: 'App screens: discover, customise, order, track',
      caption: 'Fig. 1   Discover, customise, order, track',
      // UI screens from the old case study (Clean UI 4 to 7); 1, 3 and 4 are low resolution exports
      phones: [
        { tilt: -4, image: img(cleanDiscover, 'cleannearu/1.webp', 'Discover: daily calories and clean food nearby', 165, 351) },
        { tilt: 2, image: img(cleanCustomise, 'cleannearu/2.webp', 'Customise: a restaurant menu', 306, 660) },
        { tilt: -2, image: img(cleanOrder, 'cleannearu/3.webp', 'Order: the order summary', 221, 476) },
        { tilt: 4, image: img(cleanTrack, 'cleannearu/4.webp', 'Track: the delivery on a map', 217, 475) },
      ],
    },
    {
      kind: 'tags',
      title: 'Empathize',
      stage: 'STAGE 1 OF 5',
      intro: 'Desk research on how people try, and struggle, to live healthily.',
      tags: ['Wants better eating habits', 'Curious about TDEE, BMR and BMI', 'Little time to exercise', 'Irregular water and sleep', 'Busy days make healthy choices hard'],
    },
    {
      kind: 'badge',
      title: 'Define',
      stage: 'STAGE 2 OF 5',
      intro: 'A clear persona kept every later decision focused on real problems.',
      persona: {
        kicker: 'PERSONA', name: 'Jane', age: '30 years old', role: 'Marketing Specialist',
        desc: 'Health conscious but busy. Skips meals, relies on delivery apps, and struggles to stay on a diet or fitness plan.',
        photo: slot('cleannearu/jane.webp', 'Portrait of Jane, the persona', 200, 240),
      },
      quote: ph('"I want to eat well, I just never have time to plan it."'),
      quoteNote: ph('quote is a placeholder'),
    },
    {
      kind: 'hmw',
      title: 'How might we',
      stage: 'STAGE 3 OF 5',
      // the 3 real questions and the quadrant names from the old case study (Figma had 4 placeholder questions).
      // Pins: the 8 workshop notes in Impact-Effort.png, translated from Thai, each where its note sits in
      // the image (top row 3.5% lower, to clear the quadrant names on phones). The two low impact quadrants are empty there too.
      questions: [
        'How might we make healthy food more convenient and accessible for busy people?',
        'How might we make staying healthy feel fun and less forced?',
        'How might we encourage people who have failed before to try again with confidence?',
      ],
      caption: 'Ideate: each question became features, then the Impact Effort matrix decided what to build first.',
      quadrants: ['Quick Wins', 'Big Bets', 'Optional', 'Avoid'],
      axes: { y: 'IMPACT', x: 'EFFORT' },
      pins: [
        { id: 'A', name: 'Filters such as keto, vegetarian and high protein', x: 13.3, y: 18.1 },
        { id: 'B', name: 'Menu suggestions from a fun lifestyle quiz', x: 37.9, y: 18.4 },
        { id: 'C', name: 'Earn points from food orders and redeem them for discounts or health rewards', x: 13.5, y: 37.3 },
        { id: 'D', name: 'Set goals and get suitable menu suggestions', x: 37.9, y: 38.1 },
        { id: 'E', name: 'Order meals in advance, by the day or by the week', x: 67.6, y: 17 },
        { id: 'F', name: 'Random clean menu picks nearby, to add excitement', x: 89.6, y: 19.8 },
        { id: 'G', name: 'Monthly membership to receive clean meals on a chosen plan', x: 64.5, y: 37.1 },
        { id: 'H', name: 'Reviews shared by users who lost weight eating clean food from the app', x: 87.8, y: 37.1 },
      ],
    },
    {
      kind: 'layers',
      title: 'Prototype',
      stage: 'STAGE 4 OF 5',
      intro: 'IA flow, then mockup, wireframe and UI, each built on the one before.',
      flow: img(cleanIaFlow, 'cleannearu/ia-flow.webp', 'Information architecture flow of the app', 1400, 987),
      layers: [
        { label: 'Mockup', image: img(cleanMockup, 'cleannearu/mockup.webp', 'Hand drawn mockups of the screens', 600, 794) },
        { label: 'Wireframe', image: img(cleanWireframe, 'cleannearu/wireframe.webp', 'Wireframe of the home screen', 428, 1208) },
        { label: 'UI design', image: img(cleanUi, 'cleannearu/ui-design.webp', 'UI design of the health goal screen', 428, 926) },
      ],
    },
    {
      kind: 'certificate',
      title: 'Test',
      stage: 'STAGE 5 OF 5',
      intro: 'Final trigger questions at the end of each session caught what tasks alone could not.',
      questions: [
        ph('Anything you expected but did not find?'),
        ph('How sure were you that your order went through?'),
        ph('What would make you open this app again?'),
      ],
      note: ph('questions are placeholders'),
      certificate: img(cleanCertificate, 'cleannearu/certificate.webp', 'Certificate of completion for the UX design course', 1200, 849),
      caption: 'UX certification, the course this project came from.',
    },
  ],
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  [hr.id]: hr,
  [wedding.id]: wedding,
  [flex.id]: flex,
  [hire.id]: hire,
  [clean.id]: clean,
}
