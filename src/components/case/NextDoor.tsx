/**
 * Next project (Figma 466:1398): an arched door hung with the curtain fabric, the next room's
 * plaque and a hand note. The next case study comes from the /projects wall order
 * (nextCaseStudyId: skips "Under restoration", wraps around). Click runs the page curtain.
 *
 * Hover (desktop): sway 'whole' swings the curtain as one piece; sway 'folds' (Wedding) skews
 * each of the 11 folds 0 -> 2deg -> 0 in turn, 600ms in-out, 30ms stagger left to right.
 */
import type { CSSProperties } from 'react'
import { useT } from '../../i18n/lang'
import TransitionLink from '../../transition/TransitionLink'
import { WORKS, nextCaseStudyId } from '../../data/projects'
import type { CaseStudy } from '../../data/caseStudies'
import { ArrowToDoor } from './CaseArt'
import { HandNote } from './CaseKit'

const FOLDS = 11

export default function NextDoor({ currentId, door, headingId }: { currentId: string; door?: CaseStudy['door']; headingId: string }) {
  const t = useT()
  const nextId = nextCaseStudyId(currentId)
  const next = nextId ? WORKS.find((w) => w.caseStudyId === nextId) : undefined
  if (!next || !nextId) return null
  const folds = door?.sway === 'folds'
  // after the last open room the chain wraps to the first one (Clean near U annotation)
  const wraps = WORKS.findIndex((w) => w.caseStudyId === nextId) < WORKS.findIndex((w) => w.caseStudyId === currentId)
  const note = door ? door.note : 'next room this way'
  return (
    <section className="cs-section cs-next" id="next" aria-labelledby={headingId} data-reveal="">
      <h2 id={headingId} className="visually-hidden">{t('Next project')}</h2>
      <TransitionLink to={`/projects/${nextId}`} className={`cs-door-link${folds ? ' is-folds' : ''}`} aria-label={`${t('Next room')}: ${t(next.title)}`}>
        <span className="cs-door rv rv-media" aria-hidden="true">
          {folds ? (
            <span className="cs-door-folds">
              {Array.from({ length: FOLDS }, (_, i) => (
                <span key={i} className="cs-door-fold" style={{ '--i': i, '--n': FOLDS } as CSSProperties} />
              ))}
            </span>
          ) : <span className="cs-door-curtain" />}
          <span className="cs-door-shade" />
        </span>
        <span className="cs-door-plaque rv rv-body">
          <span className="cs-door-rule" aria-hidden="true" />
          <span className="cs-door-kicker">{t('NEXT ROOM')}&nbsp;&nbsp;{t('NO.')} {next.no}</span>
          <span className="cs-door-title">{t(next.title)}</span>
          <span className="cs-door-hint">{t(wraps ? 'Back to the first open room.' : 'Click the door, the curtain takes you there.')}</span>
        </span>
      </TransitionLink>
      {note && <HandNote className="cs-note--door" text={note} arrow={<ArrowToDoor className="cs-arrow cs-arrow--door" />} />}
      <TransitionLink to="/projects" className="cs-back cs-back--bottom rv rv-body">{'←  '}{t('Back to gallery')}</TransitionLink>
    </section>
  )
}
