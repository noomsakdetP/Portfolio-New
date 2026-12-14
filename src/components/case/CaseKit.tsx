/**
 * Shared building blocks of the case study template (Figma "Case Study v2"):
 * intro plaque, section header, gold frame, image slot, hand note.
 * Reveal classes (.rv-*) animate once their [data-reveal] ancestor gets .is-in (case.css).
 */
import { Suspense, type CSSProperties, type ReactNode } from 'react'
import { useT } from '../../i18n/lang'
import TransitionLink from '../../transition/TransitionLink'
import { isPh, isTbc, textOf, type CaseStudy, type ImageRef, type Text } from '../../data/caseStudies'
import { ArrowToPlaque, SectionUnderline } from './CaseArt'
import SplitFlap from './SplitFlap'
import { lazyTracked } from '../../transition/pageTransition'

// the sketchbook spread (Hire Hub) loads on its own, with its styles; the curtain waits for it
const SketchbookPlaque = lazyTracked(() => import('./SketchbookPlaque'))
// the floor plan beside the plaque (Clean near U), same way
const FloorPlan = lazyTracked(() => import('./FloorPlan'))

/** Render a Text; placeholders keep the design text (data-placeholder), unconfirmed content gets data-tbc. */
export function T({ value, as: Tag = 'span', className }: { value: Text; as?: 'span' | 'p' | 'strong'; className?: string }) {
  const t = useT()
  if (isPh(value)) return <Tag className={className} data-placeholder="">{value.ph}</Tag>
  return <Tag className={className} {...(isTbc(value) ? { 'data-tbc': '' } : {})}>{t(textOf(value))}</Tag>
}

/**
 * 1 Intro: back link, plaque (title, summary, Year / Role / Tools / Result), "start here" note.
 * plaque.style 'centered' (Wedding chapel plaque): centred text, an inner border that draws
 * around, a flourish that draws left to right and a wax seal that drops on last.
 * plaque.counter (Flexible Benefits): a compact plaque (2 x 2 meta that fades in row by row)
 * with a split-flap visitor counter beside it, started once the page has `entered`.
 * plaque.style 'sketchbook' (Hire Hub): a spiral sketchbook spread (SketchbookPlaque.tsx).
 * plaque.floorPlan (Clean near U): the same compact plaque with a floor plan of the stages
 * beside it (FloorPlan.tsx).
 */
export function IntroPlaque({ cs, no, entered }: { cs: CaseStudy; no: string; entered: boolean }) {
  const t = useT()
  const rows: [string, Text | undefined][] = [['YEAR', cs.meta.year], ['ROLE', cs.meta.role], ['TOOLS', cs.meta.tools], [cs.meta.resultLabel ?? 'RESULT', cs.meta.result]]
  const meta = rows.filter((row): row is [string, Text] => row[1] !== undefined) // ship mode drops a placeholder result
  const centered = cs.plaque?.style === 'centered'
  const counter = cs.plaque?.counter
  const plan = cs.plaque?.floorPlan
  if (cs.plaque?.style === 'sketchbook') {
    return (
      <section className="cs-intro cs-intro--sketchbook" aria-labelledby="cs-title">
        <TransitionLink to="/projects" className="cs-back cs-back--top">{'←  '}{t('Back to gallery')}</TransitionLink>
        <Suspense fallback={null}><SketchbookPlaque cs={cs} no={no} entered={entered} /></Suspense>
      </section>
    )
  }
  const plaque = (
      <div className={`cs-plaque${centered ? ' cs-plaque--centered' : ''}${counter || plan ? ' cs-plaque--compact' : ''}${plan ? ' cs-plaque--plan' : ''}`}>
        {centered ? (
          <svg className="cs-plaque-border" aria-hidden="true"><rect x="0" y="0" width="100%" height="100%" pathLength={1} /></svg>
        ) : <span className="cs-plaque-rule" aria-hidden="true" />}
        <p className="cs-plaque-no">{t('NO.')} {no}</p>
        <h1 id="cs-title" className="cs-plaque-title">{t(cs.title)}</h1>
        <T value={cs.summary} as="p" className="cs-plaque-summary" />
        {centered && (
          <svg className="cs-plaque-flourish" viewBox="0 -8 160 22" aria-hidden="true">
            <path d="M 0 2.89 C 30 -7.11 50 12.89 80 2.89 C 110 -7.11 130 12.89 160 2.89" pathLength={1} />
          </svg>
        )}
        <dl className="cs-plaque-meta">
          {meta.map(([label, value], i) => (
            <div key={label} className="cs-plaque-meta-item" style={{ '--i': i >> 1 } as CSSProperties}>
              <dt>{t(label)}</dt>
              <dd><T value={value} /></dd>
            </div>
          ))}
        </dl>
        {centered && cs.plaque?.seal && (
          <span className="cs-seal" aria-hidden="true"><span className="cs-seal-ring" />{cs.plaque.seal}</span>
        )}
      </div>
  )
  return (
    <section className={`cs-intro${centered ? ' cs-intro--centered' : ''}${counter ? ' cs-intro--counter' : ''}${plan ? ' cs-intro--plan' : ''}`} aria-labelledby="cs-title">
      <TransitionLink to="/projects" className="cs-back cs-back--top">{'←  '}{t('Back to gallery')}</TransitionLink>
      {counter ? (
        <div className="cs-intro-row">
          {plaque}
          <SplitFlap {...counter} start={entered} />
        </div>
      ) : plan ? (
        <div className="cs-intro-row">
          {plaque}
          <Suspense fallback={null}><FloorPlan plan={plan} entered={entered} /></Suspense>
        </div>
      ) : plaque}
      {cs.startNote && (
        <HandNote className="cs-note--start" text={cs.startNote} arrow={<ArrowToPlaque className="cs-arrow cs-arrow--plaque" />} immediate />
      )}
    </section>
  )
}

/** Section header: number (and an optional stage, 'STAGE 1 OF 5'), plain title, hand-drawn underline (60% of the title width, as in Figma). */
export function SectionHeader({ no, title, id, stage }: { no: string; title: string; id: string; stage?: string }) {
  const t = useT()
  return (
    <header className="cs-head">
      <p className="cs-head-no rv rv-num">{no}{stage && <span className="cs-head-stage">{t(stage)}</span>}</p>
      <h2 id={id} className="cs-head-title rv rv-title">
        {t(title)}
        <SectionUnderline className="cs-head-underline rv-underline" />
      </h2>
    </header>
  )
}

/** Gold frame: gold-frame.webp as border-image (slice 135, width 67px; scales down on small screens). */
export function GoldFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`cs-gold ${className}`}>{children}</div>
}

/** An image, or the IMAGE SLOT placeholder naming the file it waits for. Lazy, sized, async. */
export function ImageSlot({ image, className = '' }: { image: ImageRef; className?: string }) {
  const t = useT()
  if (image.src) {
    return <img className={`cs-img ${className}`} src={image.src} alt={t(image.alt)} width={image.width} height={image.height} loading="lazy" decoding="async" />
  }
  return (
    <div className={`cs-img cs-slot ${className}`} role="img" aria-label={`${t(image.alt)} (${t('image to come')})`} data-placeholder="">
      <span className="cs-slot-label">IMAGE SLOT</span>
      <span className="cs-slot-file">{image.slot}</span>
    </div>
  )
}

/**
 * Hand note: handwriting revealed left to right, then its arrow draws.
 * `immediate`: plays with the page enter instead of on scroll.
 */
export function HandNote({ text, className = '', arrow, immediate = false }: { text: string; className?: string; arrow?: ReactNode; immediate?: boolean }) {
  const t = useT()
  return (
    <div className={`cs-note ${className}`} aria-hidden="true" {...(immediate ? {} : { 'data-reveal': '' })}>
      <p className="cs-note-text rv-note">{t(text)}</p>
      {arrow}
    </div>
  )
}
