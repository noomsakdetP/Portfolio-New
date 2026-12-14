/**
 * Flexible Benefits 3 Goal (Figma 474:2926): the goals handwritten on a ruled index card, one
 * numbered line each.
 * The card slides in from x -40 and rotate -3deg to its resting 0.8deg (500ms out); the
 * handwriting then reveals left to right (clip-path, 900ms in-out).
 */
import './IndexCard.css'
import { useT } from '../../../i18n/lang'
import type { IndexCardSection } from '../../../data/caseStudies'
import { SectionHeader } from '../CaseKit'

export default function IndexCard({ data, no, headingId, sectionId }: { data: IndexCardSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-goal" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <div className="cs-icard">
          <p className="cs-icard-kicker">{t(data.kicker)}</p>
          <ol className="cs-icard-text">
            {data.lines.map((line, i) => (
              <li key={i}><span className="cs-icard-no" aria-hidden="true">{i + 1}.</span>{t(line)}</li>
            ))}
          </ol>
          <span className="cs-icard-hole" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
