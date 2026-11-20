/**
 * 4 Process (Figma 465:1303): pinned cards on the wall, joined by a red thread.
 * Thread draws on scroll (stroke-dashoffset) as the section passes; each pin pops in
 * (scale 0 -> 1) when the thread reaches it. Desktop (>= 1280px): Figma's staggered row and
 * thread; below that the cards stack and the thread runs down the left side.
 * Reduced motion: thread fully drawn, pins shown.
 */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useT } from '../../../i18n/lang'
import type { CaseStudy } from '../../../data/caseStudies'
import { flattenCubicPath } from '../../projects/threadGeometry'
import { HandNote, ImageSlot, SectionHeader } from '../CaseKit'
import { prefersReducedMotion } from '../motion'

const ROW_QUERY = '(min-width: 1280px)'
/** Figma 465:1343 (1210 x 109, at stage x 30.5, y 26.5) for the 5-card row. */
const FIGMA_THREAD_5 = 'M0.602833 21.5113C30.6028 44.178 60.6028 37.5113 90.6028 1.51132C173.936 90.8447 257.269 124.178 340.603 101.511C423.936 124.178 507.269 90.8447 590.603 1.51132C673.936 90.8447 757.269 124.178 840.603 101.511C923.936 124.178 1007.27 90.8447 1090.6 1.51132C1130.6 24.178 1170.6 27.5113 1210.6 11.5113'
const CARD_STEP = 250       // Figma: cards every 250px, the 2nd / 4th 90px lower
const LOW_OFFSET = 90
const LANE_X = 14           // phones: thread lane

function useMedia(q: string) {
  return useSyncExternalStore((cb) => { const m = matchMedia(q); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) }, () => matchMedia(q).matches, () => false)
}

type Geo = { w: number; h: number; d: string; offsetX: number; offsetY: number; pins: { x: number; y: number }[] }

/** Desktop thread: Figma's path for 5 cards, otherwise a sagging thread through the pins. */
function rowGeo(n: number): Geo {
  const pins = Array.from({ length: n }, (_, i) => ({ x: 120.5 + i * CARD_STEP, y: i % 2 ? 108 : 8 }))
  if (n === 5) return { w: 1211, h: 110, d: FIGMA_THREAD_5, offsetX: 30.5, offsetY: 26.5, pins: pins.map((p) => ({ x: p.x - 30.5, y: p.y - 26.5 })) }
  const pts = [{ x: 0, y: 20 }, ...pins.map((p) => ({ x: p.x, y: p.y + 21 })), { x: pins[n - 1].x + 120, y: 30 }]
  let d = `M${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], sag = 40
    d += ` C${a.x + (b.x - a.x) / 3} ${Math.max(a.y, b.y) + sag} ${a.x + (2 * (b.x - a.x)) / 3} ${Math.max(a.y, b.y) + sag} ${b.x} ${b.y}`
  }
  return { w: pins[n - 1].x + 130, h: 160, d, offsetX: 0, offsetY: 0, pins }
}

/** Phones / tablets: a thread down the left lane through one pin per card. */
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

export default function ProcessBoard({ data, no, headingId }: { data: NonNullable<CaseStudy['process']>; no: string; headingId: string }) {
  const t = useT()
  const row = useMedia(ROW_QUERY)
  const listRef = useRef<HTMLOListElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const pinRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [colGeo, setColGeo] = useState<Geo | null>(null)
  const geo = row ? rowGeo(data.steps.length) : colGeo

  useLayoutEffect(() => {
    if (row) return
    const list = listRef.current
    if (!list) return
    const ro = new ResizeObserver(() => setColGeo(columnGeo(list)))
    ro.observe(list)
    return () => ro.disconnect()
  }, [row])

  useEffect(() => {
    const path = pathRef.current, list = listRef.current
    if (!geo || !path || !list) return
    const pins = pinRefs.current
    if (prefersReducedMotion()) {
      path.style.strokeDashoffset = '0'
      pins.forEach((p) => p?.classList.add('is-in'))
      return
    }
    // where each pin sits along the thread (nearest flattened point)
    const { xs, ys, frac } = flattenCubicPath(geo.d)
    const pinFrac = geo.pins.map((p) => {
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
  }, [geo])

  return (
    <section className="cs-section cs-process" id="process" aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title="Process" id={headingId} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
      </div>
      <div className="cs-process-board">
        <div className={`cs-process-stage${row ? ' is-row' : ''}`} style={row ? { width: (data.steps.length - 1) * CARD_STEP + 240 } : undefined}>
          {geo && (
            <svg className="cs-thread" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} fill="none" aria-hidden="true" focusable="false"
              style={{ left: geo.offsetX, top: geo.offsetY }}>
              <path ref={pathRef} className="ca-stroke-primary" d={geo.d} pathLength={1} strokeWidth="2" strokeOpacity="0.85" />
            </svg>
          )}
          <ol ref={listRef} className="cs-process-list">
            {data.steps.map((s, i) => (
              <li key={s.title} className={`cs-pcard rv rv-media${i % 2 ? ' is-low' : ''}`}
                style={row ? { left: i * CARD_STEP, top: i % 2 ? LOW_OFFSET : 0 } : undefined}>
                <ImageSlot image={s.image} className="cs-pcard-img" />
                <p className="cs-pcard-no">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="cs-pcard-title">{t(s.title)}</h3>
                <p className="cs-pcard-desc">{t(s.desc)}</p>
              </li>
            ))}
          </ol>
          {geo && geo.pins.map((p, i) => (
            <span key={i} className="cs-tack" aria-hidden="true" ref={(el) => { pinRefs.current[i] = el }}
              style={{ left: p.x + geo.offsetX, top: p.y + geo.offsetY }} />
          ))}
        </div>
      </div>
      {data.note && <HandNote className="cs-note--thread" text={data.note} />}
    </section>
  )
}
