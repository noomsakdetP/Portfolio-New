/**
 * Shared building blocks of the case study template (Figma "Case Study v2"):
 * intro plaque, section header, gold frame, image slot, hand note.
 * Reveal classes (.rv-*) animate once their [data-reveal] ancestor gets .is-in (case.css).
 */
import type { ReactNode } from 'react'
import { useT } from '../../i18n/lang'
import TransitionLink from '../../transition/TransitionLink'
import { isPh, isTbc, textOf, type CaseStudy, type ImageRef, type Text } from '../../data/caseStudies'
import { ArrowToPlaque, SectionUnderline } from './CaseArt'

/** Render a Text; placeholders keep the design text (data-placeholder), unconfirmed content gets data-tbc. */
export function T({ value, as: Tag = 'span', className }: { value: Text; as?: 'span' | 'p' | 'strong'; className?: string }) {
  const t = useT()
  if (isPh(value)) return <Tag className={className} data-placeholder="">{value.ph}</Tag>
  return <Tag className={className} {...(isTbc(value) ? { 'data-tbc': '' } : {})}>{t(textOf(value))}</Tag>
}

/** 1 Intro: back link, plaque (title, summary, Year / Role / Tools / Result), "start here" note. */
export function IntroPlaque({ cs, no }: { cs: CaseStudy; no: string }) {
  const t = useT()
  const meta: [string, Text][] = [['YEAR', cs.meta.year], ['ROLE', cs.meta.role], ['TOOLS', cs.meta.tools], ['RESULT', cs.meta.result]]
  return (
    <section className="cs-intro" aria-labelledby="cs-title">
      <TransitionLink to="/projects" className="cs-back cs-back--top">{'←  '}{t('Back to gallery')}</TransitionLink>
      <div className="cs-plaque">
        <span className="cs-plaque-rule" aria-hidden="true" />
        <p className="cs-plaque-no">{t('NO.')} {no}</p>
        <h1 id="cs-title" className="cs-plaque-title">{t(cs.title)}</h1>
        <p className="cs-plaque-summary">{t(cs.summary)}</p>
        <dl className="cs-plaque-meta">
          {meta.map(([label, value]) => (
            <div key={label} className="cs-plaque-meta-item">
              <dt>{t(label)}</dt>
              <dd><T value={value} /></dd>
            </div>
          ))}
        </dl>
      </div>
      {cs.startNote && (
        <HandNote className="cs-note--start" text={cs.startNote} arrow={<ArrowToPlaque className="cs-arrow cs-arrow--plaque" />} immediate />
      )}
    </section>
  )
}

/** Section header: number, plain title, hand-drawn underline (60% of the title width, as in Figma). */
export function SectionHeader({ no, title, id }: { no: string; title: string; id: string }) {
  const t = useT()
  return (
    <header className="cs-head">
      <p className="cs-head-no rv rv-num">{no}</p>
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
