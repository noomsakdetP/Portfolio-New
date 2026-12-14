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
  /** door with sway 'folds': each fold skewX 0 -> 2deg -> 0, 600ms in-out, 30ms stagger (Wedding) */
  doorFold: { skewDeg: 2, ms: 600, stagger: 30 },

  /** IMPACT Wedding (Figma 473:2883) */
  wedding: {
    plaque: { borderMs: 800, borderDelay: 200, flourishMs: 500, flourishDelay: 600 },
    seal: { ms: 300, delay: 900, scaleFrom: 1.4, wobbleDeg: 1, wobbleMs: 400 },
    triptych: { centerMs: 600, sideMs: 700, sideDelay: 200, rightExtra: 120, rotateFrom: 70, perspective: 1200, ropeMs: 800 },
    quote: { wordMs: 300, wordStagger: 40 },
    journey: { lineMs: 900, cardRise: 20, cardMs: 400, cardStagger: 80, hoverLift: 4, hoverMs: 200 },
    palettes: { cardStagger: 100, chipMs: 300, chipStagger: 60, chosenLift: 20, liftMs: 400, rosetteFrom: -30, rosetteMs: 500 },
    salon: { wireMs: 300, dropFrom: -24, swingFrom: 2, dropMs: 600, stagger: 120, hoverTilt: 1.5, hoverMs: 250 },
    award: { ms: 600, rotateFrom: -20, scaleFrom: 0.6, tailMs: 800, tailDeg: 4, textDelay: 200 },
  },

  /** Flexible Benefits Awareness (Figma 474:2926) */
  flex: {
    meta: { stagger: 60 },                                   // plaque meta rows fade in after the description
    counter: { stepMs: 60, startAfterPlaque: 300 },          // split flap: 60ms per flip, starts 300ms after the plaque
    vitrine: { riseFrom: 40, riseMs: 500, stagger: 100, glintMs: 900, scrollMs: 8000, scrollPauseMs: 1000, scrollTo: -60 },
    card: { fromX: -40, fromRotate: -3, restRotate: 0.8, ms: 500, writeMs: 900 },
    drawer: { slideFrom: 40, slideMs: 500, cardFrom: 80, cardMs: 400, cardStagger: 120, hoverRise: 40, hoverMs: 250, dim: 0.8 },
    portraits: { scaleFrom: 0.9, ms: 500, stagger: 120, plateRise: 10, flipMs: 600 },
    sketch: { dropFrom: -20, rotateFrom: -6, restRotate: -3, dropMs: 500, arrowMs: 600, phoneFrom: 40, phoneMs: 500 },
    gauges: { ms: 1200, overshootDeg: 4, stagger: 150 },
  },

  /** IMPACT Hire Hub (Figma 475:2969) */
  hire: {
    book: { openMs: 700, writeMs: 300, writeStagger: 120, squiggleMs: 500 },  // right page opens, meta writes in line by line
    frame: { noteMs: 500, lineMs: 400, stagger: 250, panMs: 6000, returnMs: 800 }, // callouts; hover pans the long screenshot
    sticky: { rotateFrom: 10, rest: 3, dropFrom: -12, ms: 400, hoverTilt: 2, hoverMs: 200 },
    postcards: { dropFrom: -30, settleFrom: 3,  /* x the rest angle */ ms: 500, stagger: 100, stampFrom: 1.4, stampMs: 200, flipMs: 600 },
    pair: { riseFrom: 24, ms: 500, mobileFrom: 60, mobileDelay: 200 },
    letter: { riseFrom: 20, rotateFrom: -3, rest: -1, ms: 500, writeMs: 900, signMs: 600 },
  },

  /** Clean near U (Figma 476:3012) */
  clean: {
    plan: { roomMs: 300, roomStagger: 80, pathMs: 900, pinFrom: -20, pinMs: 400, moveMs: 300 },
    shelf: { slideFrom: -40, slideMs: 400, dropFrom: -40, dropMs: 500, stagger: 90, hoverLift: 6, hoverMs: 250 },
    tags: { railMs: 600, stringMs: 300, swingFrom: 12, swingMs: 900, stagger: 100, swayDeg: 1.5, swayMs: 3000 },
    badge: { strapMs: 400, dropFrom: -60, swingMs: 1200, bubbleFrom: 0.8, bubbleMs: 300 },
    hmw: { slapFrom: 1.15, slapMs: 250, stagger: 120, axesMs: 500, pinFrom: -16, pinMs: 300, pinStagger: 80, tipMs: 150 },
    layers: { hoverLift: 8, hoverMs: 250 },
    test: { bubbleFrom: 0.9, bubbleMs: 300, stagger: 150, certFrom: 0.96, certMs: 600, shineMs: 900 },
  },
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
    '--cm-fold-skew': `${m.doorFold.skewDeg}deg`,
    '--cm-fold-ms': `${m.doorFold.ms}ms`,
    '--cm-fold-stagger': `${m.doorFold.stagger}ms`,
    // wedding
    '--wd-border-ms': `${m.wedding.plaque.borderMs}ms`,
    '--wd-border-delay': `${m.wedding.plaque.borderDelay}ms`,
    '--wd-flourish-ms': `${m.wedding.plaque.flourishMs}ms`,
    '--wd-flourish-delay': `${m.wedding.plaque.flourishDelay}ms`,
    '--wd-seal-ms': `${m.wedding.seal.ms}ms`,
    '--wd-seal-delay': `${m.wedding.seal.delay}ms`,
    '--wd-seal-from': String(m.wedding.seal.scaleFrom),
    '--wd-seal-wobble': `${m.wedding.seal.wobbleDeg}deg`,
    '--wd-seal-wobble-ms': `${m.wedding.seal.wobbleMs}ms`,
    '--wd-center-ms': `${m.wedding.triptych.centerMs}ms`,
    '--wd-side-ms': `${m.wedding.triptych.sideMs}ms`,
    '--wd-side-delay': `${m.wedding.triptych.sideDelay}ms`,
    '--wd-right-extra': `${m.wedding.triptych.rightExtra}ms`,
    '--wd-side-rotate': `${m.wedding.triptych.rotateFrom}deg`,
    '--wd-perspective': `${m.wedding.triptych.perspective}px`,
    '--wd-rope-ms': `${m.wedding.triptych.ropeMs}ms`,
    '--wd-rope-delay': `${m.wedding.triptych.sideDelay + m.wedding.triptych.rightExtra + m.wedding.triptych.sideMs}ms`,
    '--wd-word-ms': `${m.wedding.quote.wordMs}ms`,
    '--wd-word-stagger': `${m.wedding.quote.wordStagger}ms`,
    '--wd-line-ms': `${m.wedding.journey.lineMs}ms`,
    '--wd-card-rise': `${m.wedding.journey.cardRise}px`,
    '--wd-card-ms': `${m.wedding.journey.cardMs}ms`,
    '--wd-card-lift': `${m.wedding.journey.hoverLift}px`,
    '--wd-card-hover-ms': `${m.wedding.journey.hoverMs}ms`,
    '--wd-pal-stagger': `${m.wedding.palettes.cardStagger}ms`,
    '--wd-chip-ms': `${m.wedding.palettes.chipMs}ms`,
    '--wd-chip-stagger': `${m.wedding.palettes.chipStagger}ms`,
    '--wd-chosen-lift': `${m.wedding.palettes.chosenLift}px`,
    '--wd-lift-ms': `${m.wedding.palettes.liftMs}ms`,
    '--wd-rosette-from': `${m.wedding.palettes.rosetteFrom}deg`,
    '--wd-rosette-ms': `${m.wedding.palettes.rosetteMs}ms`,
    '--wd-wire-ms': `${m.wedding.salon.wireMs}ms`,
    '--wd-drop-from': `${m.wedding.salon.dropFrom}px`,
    '--wd-swing-from': `${m.wedding.salon.swingFrom}deg`,
    '--wd-drop-ms': `${m.wedding.salon.dropMs}ms`,
    '--wd-drop-stagger': `${m.wedding.salon.stagger}ms`,
    '--wd-tilt': `${m.wedding.salon.hoverTilt}deg`,
    '--wd-tilt-ms': `${m.wedding.salon.hoverMs}ms`,
    '--wd-award-ms': `${m.wedding.award.ms}ms`,
    '--wd-award-rotate': `${m.wedding.award.rotateFrom}deg`,
    '--wd-award-scale': String(m.wedding.award.scaleFrom),
    '--wd-tail-ms': `${m.wedding.award.tailMs}ms`,
    '--wd-tail-deg': `${m.wedding.award.tailDeg}deg`,
    '--wd-award-text-delay': `${m.wedding.award.textDelay}ms`,
    // flexible benefits
    '--fx-meta-stagger': `${m.flex.meta.stagger}ms`,
    '--fx-rise-from': `${m.flex.vitrine.riseFrom}px`,
    '--fx-rise-ms': `${m.flex.vitrine.riseMs}ms`,
    '--fx-rise-stagger': `${m.flex.vitrine.stagger}ms`,
    '--fx-glint-ms': `${m.flex.vitrine.glintMs}ms`,
    '--fx-scroll-ms': `${m.flex.vitrine.scrollMs + m.flex.vitrine.scrollPauseMs}ms`,
    '--fx-scroll-end': `${(m.flex.vitrine.scrollMs / (m.flex.vitrine.scrollMs + m.flex.vitrine.scrollPauseMs)) * 100}%`,
    '--fx-scroll-to': `${m.flex.vitrine.scrollTo}%`,
    '--fx-card-x': `${m.flex.card.fromX}px`,
    '--fx-card-from': `${m.flex.card.fromRotate}deg`,
    '--fx-card-rest': `${m.flex.card.restRotate}deg`,
    '--fx-card-ms': `${m.flex.card.ms}ms`,
    '--fx-write-ms': `${m.flex.card.writeMs}ms`,
    '--fx-drawer-from': `${m.flex.drawer.slideFrom}px`,
    '--fx-drawer-ms': `${m.flex.drawer.slideMs}ms`,
    '--fx-dcard-from': `${m.flex.drawer.cardFrom}px`,
    '--fx-dcard-ms': `${m.flex.drawer.cardMs}ms`,
    '--fx-dcard-stagger': `${m.flex.drawer.cardStagger}ms`,
    '--fx-dcard-rise': `${m.flex.drawer.hoverRise}px`,
    '--fx-dcard-hover-ms': `${m.flex.drawer.hoverMs}ms`,
    '--fx-dcard-dim': String(m.flex.drawer.dim),
    '--fx-oval-from': String(m.flex.portraits.scaleFrom),
    '--fx-oval-ms': `${m.flex.portraits.ms}ms`,
    '--fx-oval-stagger': `${m.flex.portraits.stagger}ms`,
    '--fx-plate-rise': `${m.flex.portraits.plateRise}px`,
    '--fx-flip-ms': `${m.flex.portraits.flipMs}ms`,
    '--fx-paper-from': `${m.flex.sketch.dropFrom}px`,
    '--fx-paper-rot-from': `${m.flex.sketch.rotateFrom}deg`,
    '--fx-paper-rot': `${m.flex.sketch.restRotate}deg`,
    '--fx-paper-ms': `${m.flex.sketch.dropMs}ms`,
    '--fx-arrow-ms': `${m.flex.sketch.arrowMs}ms`,
    '--fx-phone-from': `${m.flex.sketch.phoneFrom}px`,
    '--fx-phone-ms': `${m.flex.sketch.phoneMs}ms`,
    '--fx-gauge-ms': `${m.flex.gauges.ms}ms`,
    // impact hire hub
    '--hh-open-ms': `${m.hire.book.openMs}ms`,
    '--hh-write-ms': `${m.hire.book.writeMs}ms`,
    '--hh-write-stagger': `${m.hire.book.writeStagger}ms`,
    '--hh-squiggle-ms': `${m.hire.book.squiggleMs}ms`,
    '--hh-note-ms': `${m.hire.frame.noteMs}ms`,
    '--hh-line-ms': `${m.hire.frame.lineMs}ms`,
    '--hh-callout-stagger': `${m.hire.frame.stagger}ms`,
    '--hh-pan-ms': `${m.hire.frame.panMs}ms`,
    '--hh-return-ms': `${m.hire.frame.returnMs}ms`,
    '--hh-sticky-from': `${m.hire.sticky.rotateFrom}deg`,
    '--hh-sticky-rest': `${m.hire.sticky.rest}deg`,
    '--hh-sticky-drop': `${m.hire.sticky.dropFrom}px`,
    '--hh-sticky-ms': `${m.hire.sticky.ms}ms`,
    '--hh-sticky-tilt': `${m.hire.sticky.hoverTilt}deg`,
    '--hh-sticky-hover-ms': `${m.hire.sticky.hoverMs}ms`,
    '--hh-card-drop': `${m.hire.postcards.dropFrom}px`,
    '--hh-card-settle': String(m.hire.postcards.settleFrom),
    '--hh-card-ms': `${m.hire.postcards.ms}ms`,
    '--hh-card-stagger': `${m.hire.postcards.stagger}ms`,
    '--hh-stamp-from': String(m.hire.postcards.stampFrom),
    '--hh-stamp-ms': `${m.hire.postcards.stampMs}ms`,
    '--hh-flip-ms': `${m.hire.postcards.flipMs}ms`,
    '--hh-pair-rise': `${m.hire.pair.riseFrom}px`,
    '--hh-pair-ms': `${m.hire.pair.ms}ms`,
    '--hh-mobile-from': `${m.hire.pair.mobileFrom}px`,
    '--hh-mobile-delay': `${m.hire.pair.mobileDelay}ms`,
    '--hh-letter-rise': `${m.hire.letter.riseFrom}px`,
    '--hh-letter-from': `${m.hire.letter.rotateFrom}deg`,
    '--hh-letter-rest': `${m.hire.letter.rest}deg`,
    '--hh-letter-ms': `${m.hire.letter.ms}ms`,
    '--hh-letter-write-ms': `${m.hire.letter.writeMs}ms`,
    '--hh-sign-ms': `${m.hire.letter.signMs}ms`,
    // clean near u
    '--cn-room-ms': `${m.clean.plan.roomMs}ms`,
    '--cn-room-stagger': `${m.clean.plan.roomStagger}ms`,
    '--cn-path-ms': `${m.clean.plan.pathMs}ms`,
    '--cn-pin-from': `${m.clean.plan.pinFrom}px`,
    '--cn-pin-ms': `${m.clean.plan.pinMs}ms`,
    '--cn-move-ms': `${m.clean.plan.moveMs}ms`,
    '--cn-shelf-from': `${m.clean.shelf.slideFrom}px`,
    '--cn-shelf-ms': `${m.clean.shelf.slideMs}ms`,
    '--cn-drop-from': `${m.clean.shelf.dropFrom}px`,
    '--cn-drop-ms': `${m.clean.shelf.dropMs}ms`,
    '--cn-drop-stagger': `${m.clean.shelf.stagger}ms`,
    '--cn-phone-lift': `${m.clean.shelf.hoverLift}px`,
    '--cn-phone-hover-ms': `${m.clean.shelf.hoverMs}ms`,
    '--cn-rail-ms': `${m.clean.tags.railMs}ms`,
    '--cn-string-ms': `${m.clean.tags.stringMs}ms`,
    '--cn-swing-from': `${m.clean.tags.swingFrom}deg`,
    '--cn-swing-ms': `${m.clean.tags.swingMs}ms`,
    '--cn-tag-stagger': `${m.clean.tags.stagger}ms`,
    '--cn-sway': `${m.clean.tags.swayDeg}deg`,
    '--cn-sway-ms': `${m.clean.tags.swayMs}ms`,
    '--cn-strap-ms': `${m.clean.badge.strapMs}ms`,
    '--cn-badge-from': `${m.clean.badge.dropFrom}px`,
    '--cn-badge-ms': `${m.clean.badge.swingMs}ms`,
    '--cn-bubble-from': String(m.clean.badge.bubbleFrom),
    '--cn-bubble-ms': `${m.clean.badge.bubbleMs}ms`,
    '--cn-slap-from': String(m.clean.hmw.slapFrom),
    '--cn-slap-ms': `${m.clean.hmw.slapMs}ms`,
    '--cn-slap-stagger': `${m.clean.hmw.stagger}ms`,
    '--cn-axes-ms': `${m.clean.hmw.axesMs}ms`,
    '--cn-mpin-from': `${m.clean.hmw.pinFrom}px`,
    '--cn-mpin-ms': `${m.clean.hmw.pinMs}ms`,
    '--cn-mpin-stagger': `${m.clean.hmw.pinStagger}ms`,
    '--cn-tip-ms': `${m.clean.hmw.tipMs}ms`,
    '--cn-layer-lift': `${m.clean.layers.hoverLift}px`,
    '--cn-layer-hover-ms': `${m.clean.layers.hoverMs}ms`,
    '--cn-qb-from': String(m.clean.test.bubbleFrom),
    '--cn-qb-ms': `${m.clean.test.bubbleMs}ms`,
    '--cn-qb-stagger': `${m.clean.test.stagger}ms`,
    '--cn-cert-from': String(m.clean.test.certFrom),
    '--cn-cert-ms': `${m.clean.test.certMs}ms`,
    '--cn-shine-ms': `${m.clean.test.shineMs}ms`,
  } as CSSProperties
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/** Desktop pointer with hover (magnifier, hover effects). */
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches
