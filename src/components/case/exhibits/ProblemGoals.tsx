/**
 * 3 Problem & Goals (Figma 465:1282): a note card taped to the wall (washi tape, 1.2deg tilt)
 * with the section header inside, the problems and the goals as hand-numbered lists;
 * "Goals" is circled by hand. Phones: one column.
 */
import { useT } from '../../../i18n/lang'
import type { CaseStudy } from '../../../data/caseStudies'
import { HandCircle } from '../CaseArt'
import { SectionHeader } from '../CaseKit'

export default function ProblemGoals({ data, no, headingId }: { data: NonNullable<CaseStudy['problemGoals']>; no: string; headingId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-pg" id="problem" aria-labelledby={headingId}>
      <div className="cs-pg-card" data-reveal="">
        <span className="cs-washi" aria-hidden="true" />
        <SectionHeader no={no} title="Problem & Goals" id={headingId} />
        <div className="cs-pg-cols rv rv-body">
          <div className="cs-pg-col">
            <h3 className="cs-pg-sub">{t('The problem')}</h3>
            <ol className="cs-hand-list">{data.problems.map((p) => <li key={p}>{t(p)}</li>)}</ol>
          </div>
          <div className="cs-pg-col">
            <h3 className="cs-pg-sub cs-pg-sub--goals">
              {t('Goals')}
              <HandCircle className="cs-pg-circle" />
            </h3>
            <ol className="cs-hand-list">{data.goals.map((g) => <li key={g}>{t(g)}</li>)}</ol>
          </div>
        </div>
      </div>
    </section>
  )
}
