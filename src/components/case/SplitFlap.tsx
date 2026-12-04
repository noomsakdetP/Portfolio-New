/**
 * Split-flap visitor counter (Flexible Benefits intro, Figma 474:2926).
 * Each digit flips through numbers (top leaf rotateX 0 -> -90, bottom leaf 90 -> 0, 60ms per
 * step) from 000 up to the value; the left digit settles first, each digit to its right takes
 * one more turn of the wheel. Starts 300ms after the plaque. The hand note reveals after the
 * last flip. Reduced motion: the final value, note shown.
 */
import { useEffect, useState, type CSSProperties } from 'react'
import { useT } from '../../i18n/lang'
import { CASE_MOTION, prefersReducedMotion } from './motion'

export default function SplitFlap({ label, value, digits, note, start }: {
  label: string; value: number; digits: number; note?: string; start: boolean
}) {
  const t = useT()
  const target = String(value).padStart(digits, '0').split('').map(Number)
  // flips per digit: its value, plus one full turn per place to the right of the first
  const steps = target.map((d, i) => d + 10 * i)
  const total = Math.max(...steps)
  const [k, setK] = useState<number>(() => (prefersReducedMotion() ? total : 0))

  useEffect(() => {
    if (!start || k >= total) return
    const { stepMs, startAfterPlaque } = CASE_MOTION.flex.counter
    const id = window.setTimeout(() => setK((n) => n + 1), k === 0 ? CASE_MOTION.page.plaqueMs + startAfterPlaque : stepMs)
    return () => window.clearTimeout(id)
  }, [start, k, total])

  const done = k >= total
  return (
    <div className="cs-flap-board" role="img" aria-label={`${value} ${t(label.toLowerCase())}`}>
      <p className="cs-flap-label" aria-hidden="true">{t(label)}</p>
      <div className="cs-flap-row" aria-hidden="true" style={{ '--flap-ms': `${CASE_MOTION.flex.counter.stepMs}ms` } as CSSProperties}>
        {steps.map((s, i) => {
          const n = Math.min(k, s)
          const cur = n % 10
          const prev = n === 0 ? cur : (n - 1) % 10
          return (
            <span key={i} className="cs-flap">
              <span className="cs-flap-half cs-flap-half--top"><span>{cur}</span></span>
              <span className="cs-flap-half cs-flap-half--bottom"><span>{prev}</span></span>
              {n > 0 && n <= s && (
                <>
                  <span key={`t${n}`} className="cs-flap-half cs-flap-half--top cs-flap-leaf cs-flap-leaf--top"><span>{prev}</span></span>
                  <span key={`b${n}`} className="cs-flap-half cs-flap-half--bottom cs-flap-leaf cs-flap-leaf--bottom"><span>{cur}</span></span>
                </>
              )}
              <span className="cs-flap-split" />
            </span>
          )
        })}
      </div>
      {note && <p className={`cs-flap-note${done ? ' is-in' : ''}`} aria-hidden="true">{t(note)}</p>}
    </div>
  )
}
