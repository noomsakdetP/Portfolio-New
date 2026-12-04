/**
 * IMPACT Hire Hub 3 Overview (Figma 475:2969): the overview paragraph and a sticky note with
 * the brief. The note peels on (rotate 10 -> 3deg and y -12 -> 0, 400ms bounce); on hover its
 * corner lifts (+2deg, 200ms). The sticky yellow is page-local (allowed for sticky notes).
 */
import './Brief.css'
import { useT } from '../../../i18n/lang'
import type { BriefSection } from '../../../data/caseStudies'
import { SectionHeader } from '../CaseKit'

export default function Brief({ data, no, headingId, sectionId }: { data: BriefSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-brief" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap cs-brief-row">
        <div className="cs-brief-main">
          <SectionHeader no={no} title={data.title} id={headingId} />
          <p className="cs-brief-body rv rv-body">{t(data.body)}</p>
        </div>
        <aside className="cs-sticky" aria-label={t(data.note.kicker)}>
          <p className="cs-sticky-kicker">{t(data.note.kicker)}</p>
          <p className="cs-sticky-text">{t(data.note.text)}</p>
        </aside>
      </div>
    </section>
  )
}
