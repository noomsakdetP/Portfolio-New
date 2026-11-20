/**
 * Motion rules for every case study page (Figma "Case Study v2" frame root annotation).
 * All timings live here; CSS reads them through the custom properties from caseMotionVars().
 *
 * Easing: out, in-out, bounce. Durations: fast 200, base 400, slow 700.
 * Trigger: IntersectionObserver, threshold 0.25, once per page view.
 * Reduced motion: every reveal is opacity only, 200ms; no loops, swing, auto pan or count up.
 * Mobile (< 768px): same timings, travel distances halved, hover effects off.
 */
import type { CSSProperties } from 'react'

export const CASE_MOTION = {
  ease: {
    out: 'cubic-bezier(.22,1,.36,1)',
    inOut: 'cubic-bezier(.65,0,.35,1)',
    bounce: 'cubic-bezier(.34,1.56,.64,1)',
  },
  duration: { fast: 200, base: 400, slow: 700 },
  trigger: { threshold: 0.25 },
  /** Page enter, after the curtain has opened (300ms after mount without one). */
  page: { fallbackMs: 300, plaqueRise: 16, plaqueMs: 500, backLinkMs: 300, backLinkDelay: 100 },
  /** Section header: number, title, underline, then the body text. */
  header: { numberMs: 300, titleRise: 24, titleMs: 500, underlineMs: 600, underlineDelay: 200, bodyRise: 12, bodyMs: 400, bodyDelay: 150 },
  /** Images and frames: opacity 0 -> 1 and scale .98 -> 1. */
  media: { ms: 600, scaleFrom: 0.98 },
  /** Hand notes reveal left to right; their arrow draws 500ms after the note starts. */
  note: { ms: 700, arrowMs: 500, arrowDelay: 500 },
  /** Ticket progress: a hole punches when its section passes 50% of the viewport. */
  ticket: { punchMs: 200, punchScaleFrom: 1.3, sectionLine: 0.5 },
  /** Mobile travel factor (< 768px). */
  mobileTravel: 0.5,
  reducedMs: 200,
  // exhibits (annotations on each exhibit)
  hotspotPulseMs: 900,         // rings pulse once when the artwork enters view
  lensSize: 170,               // magnifier, 2x zoom
  lensZoom: 2,
  compare: { hintFrom: 30, start: 50, step: 5 }, // before/after: eases 30% -> 50% on first view; arrows move 5%
  vitrineLiftPx: 4,
  countUpMs: 700,              // guest book numbers (slow)
  doorSwayMs: 1400,
} as const

/** CSS custom properties for the page root. */
export function caseMotionVars(): CSSProperties {
  const m = CASE_MOTION
  return {
    '--cm-out': m.ease.out,
    '--cm-in-out': m.ease.inOut,
    '--cm-bounce': m.ease.bounce,
    '--cm-fast': `${m.duration.fast}ms`,
    '--cm-base': `${m.duration.base}ms`,
    '--cm-slow': `${m.duration.slow}ms`,
    '--cm-plaque-rise': `${m.page.plaqueRise}px`,
    '--cm-plaque-ms': `${m.page.plaqueMs}ms`,
    '--cm-back-ms': `${m.page.backLinkMs}ms`,
    '--cm-back-delay': `${m.page.backLinkDelay}ms`,
    '--cm-num-ms': `${m.header.numberMs}ms`,
    '--cm-title-rise': `${m.header.titleRise}px`,
    '--cm-title-ms': `${m.header.titleMs}ms`,
    '--cm-underline-ms': `${m.header.underlineMs}ms`,
    '--cm-underline-delay': `${m.header.underlineDelay}ms`,
    '--cm-body-rise': `${m.header.bodyRise}px`,
    '--cm-body-ms': `${m.header.bodyMs}ms`,
    '--cm-body-delay': `${m.header.bodyDelay}ms`,
    '--cm-media-ms': `${m.media.ms}ms`,
    '--cm-media-scale': String(m.media.scaleFrom),
    '--cm-note-ms': `${m.note.ms}ms`,
    '--cm-arrow-ms': `${m.note.arrowMs}ms`,
    '--cm-arrow-delay': `${m.note.arrowDelay}ms`,
    '--cm-punch-ms': `${m.ticket.punchMs}ms`,
    '--cm-punch-from': String(m.ticket.punchScaleFrom),
    '--cm-reduced-ms': `${m.reducedMs}ms`,
    '--cm-pulse-ms': `${m.hotspotPulseMs}ms`,
    '--cm-lift': `${m.vitrineLiftPx}px`,
    '--cm-door-ms': `${m.doorSwayMs}ms`,
  } as CSSProperties
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/** Desktop pointer with hover (magnifier, hover effects). */
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches
