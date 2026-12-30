/**
 * Hand-drawn art for the case study pages, from the Figma SVG exports of
 * "Case Study v2 / HR System" (464:2840); sources in design/figma-exports/case-hr.
 * Paths verbatim; colours come from token classes (ca-*) in case.css. Decorative.
 * Paths that draw on use pathLength={1} + the .ca-draw class.
 */
type P = { className?: string }
const svg = { fill: 'none', 'aria-hidden': true, focusable: false } as const

/** Section underline: one hand-drawn stroke stretched to the title width (stroke stays 3px). */
export const SectionUnderline = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 214 4.868" preserveAspectRatio="none" {...svg}>
    <path className="ca-stroke-gold ca-draw" pathLength={1} vectorEffect="non-scaling-stroke" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M1.50006 2.66431C61.5001 -1.33569 141.5 6.66431 212.5 1.66431" />
  </svg>
)

export const ArrowToPlaque = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 30 66" {...svg}>
    <path className="ca-stroke-gold ca-draw" pathLength={1} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M1.25001 1.25001C21.25 19.25 31.25 31.25 23.25 53.25" />
    <path className="ca-stroke-gold ca-draw" pathLength={1} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(15 45.5)" d="M1.25019 1.25019L7.25019 11.2502L14.2502 3.25019" />
  </svg>
)
export const ArrowToLens = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 81.0233 32.2786" {...svg}>
    <path className="ca-stroke-gold ca-draw" pathLength={1} strokeWidth="2.5" strokeLinejoin="round" d="M0.559017 31.1606C20.559 21.1606 50.559 13.1606 80.559 1.1606" />
  </svg>
)
export const ArrowToHandle = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 92.5004 42.5004" {...svg}>
    <path className="ca-stroke-gold ca-draw" pathLength={1} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M91.2501 41.2501C71.2501 31.2501 31.2501 21.2501 1.25013 1.25013" />
  </svg>
)
export const ArrowToDoor = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 62.5003 52.5003" {...svg}>
    <path className="ca-stroke-gold ca-draw" pathLength={1} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M61.2503 1.25C41.2503 21.25 21.2503 41.25 1.25027 51.25" />
  </svg>
)
export const HandCircle = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 126.389 33.0586" {...svg}>
    <path className="ca-stroke-primary ca-draw" pathLength={1} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5.00005 19.3326C-4.99995 -0.667399 115 -6.6674 125 13.3326C133 33.3326 15 39.3326 1.00005 21.3326" />
  </svg>
)
export const SignatureSquiggle = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 112 9.79305" {...svg}>
    <path className="ca-stroke-ink" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M1.00004 8.48323C21 -7.51677 31 18.4832 51 4.48323C71 -7.51677 81 16.4832 111 2.48323" />
  </svg>
)
export const KnobArrows = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 30.5 16.5" {...svg}>
    <path className="ca-stroke-ink" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M7.25 1.25002L1.25 8.25002L7.25 15.25M23.25 1.25002L29.25 8.25002L23.25 15.25" />
  </svg>
)
export const GlassGlint = ({ className = '' }: P) => (
  <svg className={className} viewBox="0 0 63 63" {...svg}>
    <path className="ca-stroke-cream" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M1.5 61.5L61.5 1.5" />
  </svg>
)
