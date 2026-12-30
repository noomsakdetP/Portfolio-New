/**
 * Motion of the not-found page (Figma "Not found / Desktop", 510:3098). On enter: the wire and
 * nail fade in, the faded spot appears, "404" fades in, the hand note writes in, its arrow draws.
 * The plaque uses the global plaque reveal, and easing / reduced motion come from CASE_MOTION.
 */
import type { CSSProperties } from 'react'
import { CASE_MOTION, caseMotionVars } from '../case/motion'

const HANG_MS = CASE_MOTION.duration.base
const SPOT_MS = 600
const CODE_MS = CASE_MOTION.duration.base

export const NOT_FOUND_MOTION = {
  hang: { ms: HANG_MS },
  spot: { ms: SPOT_MS, delay: HANG_MS },
  code: { ms: CODE_MS, delay: HANG_MS + SPOT_MS },
  note: { delay: HANG_MS + SPOT_MS + CODE_MS }, // 700ms write-in and the arrow after it: CASE_MOTION.note
} as const

export function notFoundMotionVars(): CSSProperties {
  const m = NOT_FOUND_MOTION
  return {
    ...caseMotionVars(),
    '--nf-hang-ms': `${m.hang.ms}ms`,
    '--nf-spot-ms': `${m.spot.ms}ms`,
    '--nf-spot-delay': `${m.spot.delay}ms`,
    '--nf-code-ms': `${m.code.ms}ms`,
    '--nf-code-delay': `${m.code.delay}ms`,
    '--nf-note-delay': `${m.note.delay}ms`,
    '--nf-arrow-delay': `${m.note.delay + CASE_MOTION.note.arrowDelay}ms`,
  } as CSSProperties
}
