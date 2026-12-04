/**
 * Wedding 7 Recognition (Figma 473:2883): an award rosette beside the story.
 * Rosette: rotate -20deg -> 0 + scale .6 -> 1, 600ms bounce; its ribbon tails sway once
 * (rotate 0 -> 4deg -> 0, 800ms in-out) and again on hover. Title and text follow the global
 * reveal, 200ms later.
 */
import './AwardRosette.css'
import { useT } from '../../../i18n/lang'
import type { RecognitionSection } from '../../../data/caseStudies'
import { SectionHeader } from '../CaseKit'

export default function AwardRosette({ data, no, headingId, sectionId }: { data: RecognitionSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const { kicker, title, sub } = data.award
  return (
    <section className="cs-section cs-award" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <div className="cs-award-row">
          <div className="cs-award-rosette" role="img" aria-label={`${t(kicker)} ${t(title)}, ${t(sub)}`}>
            <span className="cs-award-tail cs-award-tail--l" />
            <span className="cs-award-tail cs-award-tail--r" />
            <span className="cs-award-petals" />
            <span className="cs-award-ring">
              <span className="cs-award-kicker">{t(kicker)}</span>
              <span className="cs-award-title">{t(title)}</span>
              <span className="cs-award-sub">{t(sub)}</span>
            </span>
          </div>
          <div className="cs-award-text">
            <h3 className="cs-award-heading rv rv-body">{t(data.heading)}</h3>
            <p className="cs-award-body rv rv-body">{t(data.body)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
