/**
 * IMPACT Hire Hub 2 Hero (Figma 475:2969): a long screenshot of the landing page in a gold frame,
 * with handwritten callouts around it.
 * The frame fades + scales .98 -> 1. Callouts reveal one by one (note 500ms, then its line draws
 * 400ms), 250ms stagger. Hover (or keyboard focus) on the frame pans the image top to bottom
 * (6s in-out); leaving returns it to the top in 800ms. Touch and reduced motion: no auto pan,
 * the frame scrolls by itself instead. Under 1200px the callouts sit under the frame as a list.
 */
import './ScrollFrame.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { ScrollFrameSection } from '../../../data/caseStudies'
import { GoldFrame, ImageSlot } from '../CaseKit'

export default function ScrollFrame({ data, headingId, sectionId }: { data: ScrollFrameSection; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-sf" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <h2 id={headingId} className="visually-hidden">{t(data.label)}</h2>
      <div className="cs-sf-stage">
        <GoldFrame className="cs-sf-frame rv rv-media">
          {/* focusable so keyboard users get the same pan (or can scroll it with the arrow keys) */}
          <div className="cs-sf-screen" tabIndex={0} role="group" aria-label={`${t(data.label)}: ${t('scrolls through the whole page')}`}>
            <ImageSlot image={data.image} className="cs-sf-img" />
          </div>
        </GoldFrame>
        <ul className="cs-sf-callouts">
          {data.callouts.map((c, i) => (
            <li key={c.text} className="cs-sf-callout" style={{ '--i': i, '--x': `${c.x}px`, '--y': `${c.y}px`, '--w': `${c.w}px` } as CSSProperties}>
              <span className="cs-sf-note">{t(c.text)}</span>
              <svg className="cs-sf-line" viewBox={`-2 -2 ${c.line.w + 4} ${c.line.h + 4}`} aria-hidden="true"
                style={{ '--lx': `${c.line.x - 2}px`, '--ly': `${c.line.y - 2}px`, width: c.line.w + 4, height: c.line.h + 4 } as CSSProperties}>
                <path d={c.line.d} pathLength={1} />
              </svg>
            </li>
          ))}
        </ul>
      </div>
      <p className="cs-caption cs-sf-caption rv rv-body">{t(data.caption)}</p>
    </section>
  )
}
