/**
 * Flexible Benefits 7 Usability testing (Figma 474:2926): three gauge dials.
 * The arc draws from 0 to its value (stroke-dashoffset, 1200ms out), the needle rotates in sync
 * with a 4deg overshoot, the number counts up (1200ms); 150ms stagger between gauges.
 * Placeholder values (XX) are shown as they are. Reduced motion: the final state.
 */
import { useEffect, useState, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import { isPh, textOf, type GaugesSection } from '../../../data/caseStudies'
import { HandNote, SectionHeader, T } from '../CaseKit'
import { CASE_MOTION, prefersReducedMotion } from '../motion'
import { useInViewOnce } from '../useCaseReveal'

type Gauge = GaugesSection['gauges'][number]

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
      setN(Math.round(target * (1 - (1 - k) ** 3)))
      if (k < 1) raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [run, target, delay])
  if (isPh(g.value) || target === undefined) return <T value={g.value} className="cs-gauge-value" />
  const shown = n ?? (run || prefersReducedMotion() ? target : 0)
  return <span className="cs-gauge-value" aria-hidden="true">{shown}{g.suffix ?? ''}</span>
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
            const f = Math.min(1, Math.max(0, g.fraction))
            return (
              <li key={g.label} className="cs-gauge rv rv-media" role="img" aria-label={`${t(g.label)}: ${textOf(g.value)}`}
                style={{ '--f': f, '--needle': `${-90 + 180 * f}deg`, '--over': `${-90 + 180 * f + overshootDeg}deg`, '--gd': `${i * stagger}ms` } as CSSProperties}>
                <svg className="cs-gauge-dial" viewBox="-8 -8 216 116" aria-hidden="true">
                  <path className="cs-gauge-track" d="M 0 100 A 100 100 0 0 1 200 100" />
                  <path className="cs-gauge-arc" d="M 0 100 A 100 100 0 0 1 200 100" pathLength={1} />
                  <g className="cs-gauge-needle"><line x1="100" y1="100" x2="100" y2="34" /></g>
                  <circle className="cs-gauge-hub" cx="100" cy="100" r="8" />
                </svg>
                <Value g={g} run={inView} delay={i * stagger} />
                <span className="cs-gauge-label" aria-hidden="true">{t(g.label)}</span>
              </li>
            )
          })}
        </ul>
        {data.note && <HandNote className="cs-note--gauges" text={data.note} />}
      </div>
    </section>
  )
}
