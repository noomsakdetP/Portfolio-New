/**
 * 7 Results (Figma 466:1353): an open visitor book. Left page: the numbers (count up once
 * visible; placeholders such as XX% are shown as they are). Right page: what people wrote
 * (placeholders until real quotes exist); hidden when there are no quotes.
 * Reduced motion: final values, no count up.
 */
import './GuestBook.css'
import { useEffect, useState } from 'react'
import { useT } from '../../../i18n/lang'
import { isPh, type ResultsSection, type Stat } from '../../../data/caseStudies'
import { SignatureSquiggle } from '../CaseArt'
import { SectionHeader, T } from '../CaseKit'
import { CASE_MOTION, prefersReducedMotion } from '../motion'
import { useInViewOnce } from '../useCaseReveal'

function CountUp({ stat, run }: { stat: Stat; run: boolean }) {
  const target = stat.count
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    if (!run || target === undefined || prefersReducedMotion()) return
    const t0 = performance.now(), dur = CASE_MOTION.countUpMs
    let raf = requestAnimationFrame(function tick(now) {
      const k = Math.min(1, (now - t0) / dur)
      setN(Math.round(target * (1 - (1 - k) ** 3)))
      if (k < 1) raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [run, target])
  if (isPh(stat.value) || target === undefined) return <T value={stat.value} className="cs-gb-num" />
  // before the count starts, show 0 only when it will animate; otherwise the final value
  const shown = n ?? (run || prefersReducedMotion() ? target : 0)
  return <span className="cs-gb-num" aria-label={String(stat.value)}><span aria-hidden="true">{shown}{stat.suffix ?? ''}</span></span>
}

export default function GuestBook({ data, no, headingId, sectionId }: { data: ResultsSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const [bookRef, inView] = useInViewOnce<HTMLDivElement>()
  // hide the right page while every quote is still a placeholder (unless the data asks to show them)
  const hasQuotes = data.quotes.length > 0 && (data.showPlaceholderQuotes || data.quotes.some((q) => !isPh(q.text)))
  return (
    <section className="cs-section cs-results" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
      </div>
      <div ref={bookRef} className={`cs-book rv rv-media${hasQuotes ? '' : ' is-single'}`}>
        <div className="cs-book-page cs-book-page--left">
          <p className="cs-book-kicker">{t('VISITOR BOOK')}</p>
          <ul className="cs-gb-stats">
            {data.stats.map((s) => (
              <li key={s.label}><CountUp stat={s} run={inView} /><span className="cs-gb-label">{t(s.label)}</span></li>
            ))}
          </ul>
        </div>
        {hasQuotes && (
          <div className="cs-book-page cs-book-page--right">
            <p className="cs-book-kicker">{t('WHAT PEOPLE WROTE')}</p>
            {data.quotes.map((q, i) => (
              <figure key={i} className={`cs-gb-quote${i === 0 ? ' is-first' : ''}`}>
                <blockquote><T value={q.text} as="p" /></blockquote>
                {q.by && (
                  <figcaption className="cs-gb-by"><T value={q.by} /><SignatureSquiggle className="cs-gb-squiggle" /></figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
        <span className="cs-book-fold" aria-hidden="true" />
      </div>
    </section>
  )
}
