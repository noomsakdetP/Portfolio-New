/**
 * Wedding 4 User journey (Figma 473:2883): wireframe cards along a gold line.
 * The line draws left to right (900ms in-out); each card rises y 20 -> 0 + opacity (400ms out)
 * when the line reaches it. Hover: lift 4px, shadow grows (200ms).
 * Mobile: a horizontal scroll-snap strip (focusable, arrow keys scroll), no line animation.
 */
import './Filmstrip.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { JourneySection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader } from '../CaseKit'
import { CASE_MOTION } from '../motion'

const CARD_STEP = 176 // Figma: 150px cards, 26px apart, along a 1040px line
const LINE_W = 1040

export default function Filmstrip({ data, no, headingId, sectionId }: { data: JourneySection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const { lineMs } = CASE_MOTION.wedding.journey
  return (
    <section className="cs-section cs-journey" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
      </div>
      <div className="cs-film">
        <svg className="cs-film-line" viewBox="0 -10 1040 32" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 5.77 C200 -14.23 400 25.77 600 5.77 C800 -14.23 1000 25.77 1040 5.77" pathLength={1} />
        </svg>
        <ol className="cs-film-list" tabIndex={0} aria-label={t(data.title)}>
          {data.steps.map((s, i) => (
            // the card rises when the drawing line reaches its left edge
            <li key={s.title} className="cs-film-card" style={{ '--d': `${Math.round((lineMs * i * CARD_STEP) / LINE_W)}ms` } as CSSProperties}>
              <ImageSlot image={s.image} className="cs-film-img" />
              <p className="cs-film-no">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="cs-film-title">{t(s.title)}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
