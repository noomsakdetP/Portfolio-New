/**
 * Flexible Benefits 7 Usability testing (Figma 474:2926): gauge dials.
 * The arc draws from 0 to its value (stroke-dashoffset, 1200ms out), the needle rotates in sync
 * with a 4deg overshoot, the number counts up (1200ms); 150ms stagger between gauges.
 * A gauge without a fraction (nothing to measure it against, e.g. the average time) is a
 * stopwatch card: the number and a small clock icon whose hand sweeps once, no arc.
 * Reduced motion: the final state.
 */
import './Gauges.css'
import { useEffect, useState, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import { isPh, textOf, type Gauge, type GaugesSection } from '../../../data/caseStudies'
import { HandNote, SectionHeader, T } from '../CaseKit'
import { CASE_MOTION, prefersReducedMotion } from '../motion'
import { useInViewOnce } from '../useCaseReveal'

const format = (g: Gauge, n: number) =>
  g.time ? `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}` : n.toFixed(g.decimals ?? 0)

function Value({ g, run, delay }: { g: Gauge; run: boolean; delay: number }) {
  const target = g.count
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    if (!run || target === undefined || prefersReducedMotion()) return
    const dur = CASE_MOTION.flex.gauges.ms
    let raf = 0
    const t0 = performance.now() + delay
    raf = requestAnimationFrame(function tick(now) {
      const k = Math.min(1, Math.max(0, (now - t0) / dur))
      setN(k === 1 ? target : target * (1 - (1 - k) ** 3))
      if (k < 1) raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [run, target, delay])
  if (isPh(g.value) || target === undefined) return <T value={g.value} className="cs-gauge-value" />
  const shown = n ?? (run || prefersReducedMotion() ? target : 0)
  return <span className="cs-gauge-value" aria-hidden="true">{format(g, shown)}{g.suffix ?? ''}</span>
}

export default function Gauges({ data, no, headingId, sectionId }: { data: GaugesSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const [rowRef, inView] = useInViewOnce<HTMLUListElement>()
  const { stagger, overshootDeg } = CASE_MOTION.flex.gauges
  return (
    <section className="cs-section cs-gauges" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
        <ul ref={rowRef} className={`cs-gauge-row${inView ? ' is-run' : ''}`}>
          {data.gauges.map((g, i) => {
            const label = `${t(g.label)}: ${textOf(g.value)}`
            const value = <Value g={g} run={inView} delay={i * stagger} />
            const name = <span className="cs-gauge-label" aria-hidden="true">{t(g.label)}</span>
            if (g.fraction === undefined) {
              return (
                <li key={g.label} className="cs-gauge cs-gauge--watch rv rv-media" role="img" aria-label={label}
                  style={{ '--gd': `${i * stagger}ms` } as CSSProperties}>
                  <svg className="cs-gauge-watch" viewBox="0 0 48 52" aria-hidden="true">
                    <path className="cs-watch-crown" d="M20 3h8M24 3v8M38 12l3-3" />
                    <circle className="cs-watch-face" cx="24" cy="31" r="18" />
                    <g className="cs-watch-hand"><line x1="24" y1="31" x2="24" y2="19" /></g>
                    <circle className="cs-watch-hub" cx="24" cy="31" r="2.5" />
                  </svg>
                  {value}{name}
                </li>
              )
            }
            const f = Math.min(1, Math.max(0, g.fraction))
            return (
              <li key={g.label} className="cs-gauge rv rv-media" role="img" aria-label={label}
                style={{ '--f': f, '--needle': `${-90 + 180 * f}deg`, '--over': `${-90 + 180 * f + overshootDeg}deg`, '--gd': `${i * stagger}ms` } as CSSProperties}>
                <svg className="cs-gauge-dial" viewBox="-8 -8 216 116" aria-hidden="true">
                  <path className="cs-gauge-track" d="M 0 100 A 100 100 0 0 1 200 100" />
                  <path className="cs-gauge-arc" d="M 0 100 A 100 100 0 0 1 200 100" pathLength={1} />
                  <g className="cs-gauge-needle"><line x1="100" y1="100" x2="100" y2="34" /></g>
                  <circle className="cs-gauge-hub" cx="100" cy="100" r="8" />
                </svg>
                {value}{name}
              </li>
            )
          })}
        </ul>
        {data.note && <HandNote className="cs-note--gauges" text={data.note} />}
      </div>
    </section>
  )
}
