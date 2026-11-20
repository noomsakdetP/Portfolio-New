/**
 * 8 Next project (Figma 466:1398): an arched door hung with the curtain fabric, the next room's
 * plaque and a hand note. The next case study comes from the /projects wall order
 * (nextCaseStudyId: skips "Under restoration", wraps around). Click runs the page curtain.
 */
import { useT } from '../../i18n/lang'
import TransitionLink from '../../transition/TransitionLink'
import { WORKS, nextCaseStudyId } from '../../data/projects'
import { ArrowToDoor } from './CaseArt'
import { HandNote } from './CaseKit'

export default function NextDoor({ currentId, headingId }: { currentId: string; headingId: string }) {
  const t = useT()
  const nextId = nextCaseStudyId(currentId)
  const next = nextId ? WORKS.find((w) => w.caseStudyId === nextId) : undefined
  if (!next || !nextId) return null
  return (
    <section className="cs-section cs-next" id="next" aria-labelledby={headingId} data-reveal="">
      <h2 id={headingId} className="visually-hidden">{t('Next project')}</h2>
      <TransitionLink to={`/projects/${nextId}`} className="cs-door-link" aria-label={`${t('Next room')}: ${t(next.title)}`}>
        <span className="cs-door rv rv-media" aria-hidden="true">
          <span className="cs-door-curtain" />
          <span className="cs-door-shade" />
        </span>
        <span className="cs-door-plaque rv rv-body">
          <span className="cs-door-rule" aria-hidden="true" />
          <span className="cs-door-kicker">{t('NEXT ROOM')}&nbsp;&nbsp;{t('NO.')} {next.no}</span>
          <span className="cs-door-title">{t(next.title)}</span>
          <span className="cs-door-hint">{t('Click the door, the curtain takes you there.')}</span>
        </span>
      </TransitionLink>
      <HandNote className="cs-note--door" text="next room this way" arrow={<ArrowToDoor className="cs-arrow cs-arrow--door" />} />
      <TransitionLink to="/projects" className="cs-back cs-back--bottom rv rv-body">{'←  '}{t('Back to gallery')}</TransitionLink>
    </section>
  )
}
