/**
 * Clean near U intro (Figma 476:3012): a floor plan of the five design thinking stages beside
 * the plaque. On page enter the rooms draw their outlines one by one (300ms each, 80ms stagger),
 * then the dashed tour path draws (900ms in-out) and the pin drops (y -20 -> 0, 400ms bounce).
 * While scrolling, the pin moves to the room of the stage in view (300ms out). Each room is a
 * button that scrolls to its stage and moves focus there. A room whose stage is not on show
 * (ship mode removed it) is drawn dimmed and is not a button. Reduced motion: final state, jumps.
 * Loaded on its own (lazyTracked); it opens one frame after mounting, like the sketchbook.
 */
import './FloorPlan.css'
import { useEffect, useId, useState, type CSSProperties } from 'react'
import { useT } from '../../i18n/lang'
import type { CaseStudy } from '../../data/caseStudies'
import { prefersReducedMotion } from './motion'

type Plan = NonNullable<NonNullable<CaseStudy['plaque']>['floorPlan']>

// Figma geometry (card 420 x 480): rooms 170 x 110, the pin sits at +122, +64 inside a room
const W = 420, H = 480, RW = 170, RH = 110
const ROOMS = [[28, 60], [222, 60], [28, 190], [222, 190], [125, 320]]
const PIN = [122, 64]
const PATH = 'M 198 140 L 222 140 M 307 170 L 307 180 L 113 180 L 113 190 M 198 245 L 222 245 M 307 300 L 307 310 L 210 310 L 210 320'
const pct = (v: number, of: number) => `${(v / of) * 100}%`

export default function FloorPlan({ plan, entered }: { plan: Plan; entered: boolean }) {
  const t = useT()
  const maskId = useId()
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!entered) return
    let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => setOpen(true)) })
    return () => cancelAnimationFrame(id)
  }, [entered])

  // the stage in view: the last one whose top has passed the middle of the viewport
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const mid = innerHeight / 2
      let at = 0
      plan.rooms.forEach((r, i) => {
        const el = document.getElementById(r.target)
        if (el && el.getBoundingClientRect().top <= mid) at = i
      })
      setCurrent(at)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [plan.rooms])

  const go = (target: string) => {
    const el = document.getElementById(target)
    if (!el) return
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }

  const [px, py] = ROOMS[current] ?? ROOMS[0]
  return (
    <nav className={`cs-fp${open ? ' is-open' : ''}`} aria-label={t('Floor plan: go to a stage')}>
      <p className="cs-fp-title">{t(plan.title)}</p>
      <svg className="cs-fp-art" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <path className="cs-fp-reveal" d={PATH} pathLength={1} />
          </mask>
        </defs>
        {ROOMS.slice(0, plan.rooms.length).map(([x, y], i) => (
          <rect key={i} className="cs-fp-wall" x={x} y={y} width={RW} height={RH} pathLength={1} style={{ '--i': i } as CSSProperties} />
        ))}
        <path className="cs-fp-path" d={PATH} mask={`url(#${maskId})`} />
      </svg>
      <ol className="cs-fp-rooms">
        {plan.rooms.map((r, i) => {
          const [x, y] = ROOMS[i]
          return (
            <li key={r.target} style={{ left: pct(x, W), top: pct(y, H), width: pct(RW, W), height: pct(RH, H) }}>
              {r.closed ? (
                <span className="cs-fp-room is-closed">
                  <span className="cs-fp-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cs-fp-label">{t(r.label)}</span>
                </span>
              ) : (
                <button type="button" className="cs-fp-room" onClick={() => go(r.target)}
                  aria-current={i === current ? 'step' : undefined} aria-label={`${String(i + 1).padStart(2, '0')} ${t(r.label)}: ${t('go to this stage')}`}>
                  <span className="cs-fp-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cs-fp-label" aria-hidden="true">{t(r.label)}</span>
                </button>
              )}
            </li>
          )
        })}
      </ol>
      <span className="cs-fp-pin" aria-hidden="true" style={{ left: pct(px + PIN[0], W), top: pct(py + PIN[1], H) }}>
        <span className="cs-fp-pin-dot" />
      </span>
      <p className="cs-fp-note" aria-hidden="true">{t(plan.note)}</p>
    </nav>
  )
}
