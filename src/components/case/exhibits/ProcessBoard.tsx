/**
 * 4 Process (Figma 465:1303): pinned cards on the wall, joined by a red thread.
 * Thread draws on scroll (stroke-dashoffset) as the section passes; each pin pops in
 * (scale 0 -> 1) when the thread reaches it. Reduced motion: drawn, pins shown.
 *
 * Desktop (>= 1280px): one staggered row across a 1220px stage; every other card hangs 90px
 * lower. Five cards use Figma's exact geometry and thread (220px cards every 250px); other
 * counts spread wider cards across the same stage and get a generated thread through the
 * pins. Cards grow with their text. Below 1280px the cards stack and the thread runs down
 * the left side.
 */
import './ProcessBoard.css'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { ProcessSection } from '../../../data/caseStudies'
import { flattenCubicPath } from '../../projects/threadGeometry'
import { HandNote, ImageSlot, SectionHeader } from '../CaseKit'
import { prefersReducedMotion } from '../motion'

const ROW_QUERY = '(min-width: 1280px)'
const STAGE_W = 1220        // 5 x 220px cards every 250px (Figma)
const LOW_OFFSET = 90       // every other card hangs lower
const PIN_DX = 10           // Figma: the pin sits 10px right of the card centre, 8px below its top
const PIN_Y = 8
const LANE_X = 14           // stacked: thread lane
/** Figma 465:1343, the thread for 5 cards (1211 x 110, at stage x 30.5, y 26.5). */
const FIGMA_THREAD_5 = 'M0.602833 21.5113C30.6028 44.178 60.6028 37.5113 90.6028 1.51132C173.936 90.8447 257.269 124.178 340.603 101.511C423.936 124.178 507.269 90.8447 590.603 1.51132C673.936 90.8447 757.269 124.178 840.603 101.511C923.936 124.178 1007.27 90.8447 1090.6 1.51132C1130.6 24.178 1170.6 27.5113 1210.6 11.5113'

function useMedia(q: string) {
  return useSyncExternalStore((cb) => { const m = matchMedia(q); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) }, () => matchMedia(q).matches, () => false)
}

type Geo = { w: number; h: number; d: string; offsetX: number; offsetY: number; pins: { x: number; y: number }[] }
type Row = { cardW: number; step: number }

/** Card width and spacing for n cards across the stage. */
function rowLayout(n: number): Row {
  const cardW = n >= 5 ? 220 : 280
  return { cardW, step: n > 1 ? (STAGE_W - cardW) / (n - 1) : 0 }
}

/** Desktop thread: Figma's path for 5 cards, otherwise a sagging thread through the pins. */
function rowGeo(n: number, { cardW, step }: Row): Geo {
  const pins = Array.from({ length: n }, (_, i) => ({ x: i * step + cardW / 2 + PIN_DX, y: (i % 2 ? LOW_OFFSET : 0) + PIN_Y }))
  if (n === 5) return { w: 1211, h: 110, d: FIGMA_THREAD_5, offsetX: 30.5, offsetY: 26.5, pins: pins.map((p) => ({ x: p.x - 30.5, y: p.y - 26.5 })) }
  // Figma's thread passes ~21px under each pin, starts 30px in from the left and ends past the last card
  const pts = [{ x: 30, y: 48 }, ...pins.map((p) => ({ x: p.x, y: p.y + 21 })), { x: STAGE_W + 100, y: 38 }]
  let d = `M${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], low = Math.max(a.y, b.y) + 34
    d += ` C${a.x + (b.x - a.x) / 3} ${low} ${a.x + (2 * (b.x - a.x)) / 3} ${low} ${b.x} ${b.y}`
  }
  return { w: STAGE_W + 110, h: LOW_OFFSET + 120, d, offsetX: 0, offsetY: 0, pins }
}

/** Stacked: a thread down the left lane through one pin per card. */
function columnGeo(list: HTMLElement): Geo {
  const pins = Array.from(list.querySelectorAll<HTMLElement>('.cs-pcard')).map((c) => ({ x: LANE_X, y: c.offsetTop + 22 }))
  const h = list.offsetHeight
  let d = `M${LANE_X} 0`
  let prev = 0
  for (const p of [...pins, { x: LANE_X, y: h }]) {
    const s = (p.y - prev) / 3
    d += ` C${LANE_X + 5} ${prev + s} ${LANE_X - 5} ${prev + 2 * s} ${LANE_X} ${p.y}`
    prev = p.y
  }
  return { w: 28, h, d, offsetX: 0, offsetY: 0, pins }
}

export default function ProcessBoard({ data, no, headingId, sectionId }: { data: ProcessSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const row = useMedia(ROW_QUERY)
  const n = data.steps.length
  const layout = rowLayout(n)
  const listRef = useRef<HTMLOListElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const pinRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [colGeo, setColGeo] = useState<Geo | null>(null)
  const geo = useMemo(() => (row ? rowGeo(n, rowLayout(n)) : null), [row, n])

  useLayoutEffect(() => {
    if (row) return
    const list = listRef.current
    if (!list) return
    const ro = new ResizeObserver(() => setColGeo(columnGeo(list)))
    ro.observe(list)
    return () => ro.disconnect()
  }, [row, n])
  const active = row ? geo : colGeo

  useEffect(() => {
    const path = pathRef.current, list = listRef.current
    if (!active || !path || !list) return
    const pins = pinRefs.current
    if (prefersReducedMotion()) {
      path.style.strokeDashoffset = '0'
      pins.forEach((p) => p?.classList.add('is-in'))
      return
    }
    const { xs, ys, frac } = flattenCubicPath(active.d)
    const pinFrac = active.pins.map((p) => {
      let best = 0, bestD = Infinity
      xs.forEach((x, i) => { const dd = (x - p.x) ** 2 + (ys[i] - p.y) ** 2; if (dd < bestD) { bestD = dd; best = i } })
      return frac[best]
    })
    let raf = 0
    const update = () => {
      raf = 0
      const r = list.getBoundingClientRect(), vh = window.innerHeight
      // starts as the board comes up the screen, complete when its bottom reaches the middle
      const drawn = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
      path.style.strokeDashoffset = String(1 - drawn)
      pinFrac.forEach((f, i) => pins[i]?.classList.toggle('is-in', drawn >= f - 0.01))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [active])

  const rowStyle = row ? ({ '--pcard-w': `${layout.cardW}px`, '--pcard-gap': `${layout.step - layout.cardW}px`, '--pcard-low': `${LOW_OFFSET}px`, width: STAGE_W } as CSSProperties) : undefined
  return (
    <section className="cs-section cs-process" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
      </div>
      <div className="cs-process-board">
        <div className={`cs-process-stage${row ? ' is-row' : ''}`} style={rowStyle}>
          {active && (
            <svg className="cs-thread" width={active.w} height={active.h} viewBox={`0 0 ${active.w} ${active.h}`} fill="none" aria-hidden="true" focusable="false"
              style={{ left: active.offsetX, top: active.offsetY }}>
              <path ref={pathRef} className="ca-stroke-primary" d={active.d} pathLength={1} strokeWidth="2" strokeOpacity="0.85" />
            </svg>
          )}
          <ol ref={listRef} className="cs-process-list">
            {data.steps.map((s, i) => (
              <li key={s.title} className={`cs-pcard rv rv-media${i % 2 ? ' is-low' : ''}`}>
                {s.image && <ImageSlot image={s.image} className="cs-pcard-img" />}
                <p className="cs-pcard-no">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="cs-pcard-title">{t(s.title)}</h3>
                <p className="cs-pcard-desc">{t(s.desc)}</p>
              </li>
            ))}
          </ol>
          {active && active.pins.map((p, i) => (
            <span key={i} className="cs-tack" aria-hidden="true" ref={(el) => { pinRefs.current[i] = el }}
              style={{ left: p.x + active.offsetX, top: p.y + active.offsetY }} />
          ))}
        </div>
      </div>
      {data.note && <HandNote className="cs-note--thread" text={data.note} />}
    </section>
  )
}
