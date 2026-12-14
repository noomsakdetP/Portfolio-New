/**
 * Clean near U Ideate (Figma 476:3012): "How might we" sticky notes, then an Impact / Effort
 * matrix with lettered feature pins. Stickies slap on (scale 1.15 -> 1, 250ms bounce, 120ms
 * stagger); the axes draw (500ms); the pins drop in (y -16 -> 0, 300ms bounce, 80ms stagger).
 * Each pin is a button: hover or focus shows the feature name (150ms); Esc hides it.
 * Sticky colours are page-local (allowed for sticky notes). Reduced motion: opacity only.
 */
import './HmwMatrix.css'
import { useEffect, useState, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import { textOf, type HmwSection } from '../../../data/caseStudies'
import { SectionHeader, T } from '../CaseKit'

const STICKY = ['#f6e7a6', '#f4c9c0', '#cfe3c8', '#cfe0f0']
const TILT = [-3, 2, 1.5, -2]

function Pin({ pin, i }: { pin: HmwSection['pins'][number]; i: number }) {
  const t = useT()
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    if (hidden) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setHidden(true) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [hidden])
  const name = t(textOf(pin.name))
  return (
    <li className={`cs-mx-pin${hidden ? ' is-quiet' : ''}${pin.x > 60 ? ' is-right' : pin.x < 30 ? ' is-left' : ''}`}
      style={{ '--x': `${pin.x}%`, '--y': `${pin.y}%`, '--i': i } as CSSProperties}
      onMouseLeave={() => setHidden(false)}>
      <button type="button" className="cs-mx-dot" aria-label={`${pin.id}: ${name}`}
        onFocus={() => setHidden(false)} onBlur={() => setHidden(false)}>{pin.id}</button>
      <span className="cs-mx-tip" role="tooltip" aria-hidden="true"><T value={pin.name} /></span>
    </li>
  )
}

export default function HmwMatrix({ data, no, headingId, sectionId }: { data: HmwSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const [q1, q2, q3, q4] = data.quadrants
  return (
    <section className="cs-section cs-hmw" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} stage={data.stage} />
        <div className="cs-hmw-row">
          <div className="cs-hmw-left">
            <ul className="cs-hmw-notes">
              {data.questions.map((q, i) => (
                <li key={i} className="cs-hmw-sticky" style={{ '--i': i, '--r': `${TILT[i % 4]}deg`, '--sticky': STICKY[i % 4] } as CSSProperties}>
                  <T value={q} as="p" />
                </li>
              ))}
            </ul>
            {data.note && <T value={data.note} as="p" className="cs-ph-note" />}
          </div>
          <figure className="cs-mx">
            <div className="cs-mx-card">
              <div className="cs-mx-plot" role="group" aria-label={`${t('Impact effort matrix')}: ${t(data.axes.y)} / ${t(data.axes.x)}`}>
                <span className="cs-mx-line cs-mx-line--y" aria-hidden="true" />
                <span className="cs-mx-line cs-mx-line--x" aria-hidden="true" />
                <span className="cs-mx-axis cs-mx-axis--y">{t(data.axes.y)} <span aria-hidden="true">↑</span></span>
                <span className="cs-mx-axis cs-mx-axis--x">{t(data.axes.x)} <span aria-hidden="true">→</span></span>
                <span className="cs-mx-q cs-mx-q--tl">{t(q1)}</span>
                <span className="cs-mx-q cs-mx-q--tr">{t(q2)}</span>
                <span className="cs-mx-q cs-mx-q--bl">{t(q3)}</span>
                <span className="cs-mx-q cs-mx-q--br">{t(q4)}</span>
                <ul className="cs-mx-pins">
                  {data.pins.map((p, i) => <Pin key={p.id} pin={p} i={i} />)}
                </ul>
              </div>
            </div>
            <figcaption className="cs-caption cs-mx-caption">{t(data.caption)}{data.pinsNote && <> <T value={data.pinsNote} /></>}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
