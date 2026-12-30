/**
 * Wedding 3 Overview (Figma 473:2883): a pull quote on the left, the story on the right.
 * The quote's words fade in one by one (opacity 0 -> 1, 300ms each, 40ms stagger).
 */
import './OverviewQuote.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { OverviewSection } from '../../../data/caseStudies'
import { SectionHeader } from '../CaseKit'

export default function OverviewQuote({ data, no, headingId, sectionId }: { data: OverviewSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const words = t(data.quote).split(/\s+/)
  return (
    <section className="cs-section cs-overview" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <div className="cs-overview-cols">
          <blockquote className="cs-pullquote">
            <p>
              {words.map((w, i) => (
                <span key={i} className="cs-word" style={{ '--w': i } as CSSProperties}>{w}{i < words.length - 1 ? ' ' : ''}</span>
              ))}
            </p>
          </blockquote>
          <p className="cs-overview-body rv rv-body">{t(data.body)}</p>
        </div>
      </div>
    </section>
  )
}
