/**
 * Flexible Benefits 2 Hero (Figma 474:2926): three phones in one glass vitrine on a plinth.
 * The glass fades in, then the phones rise from y 40 to 0 (500ms out, 100ms stagger, the
 * middle phone last and highest). The glint slides across once when the case is fully in view.
 * The featured phone's screen scrolls its long screenshot (0 -> -60%, 8s linear, 1s pause,
 * loop) only while visible; hover or keyboard focus pauses it, reduced motion stops it.
 * A small pause / play button (aria-pressed) stops and restarts it for good.
 * Under 900px: a swipe carousel (scroll snap, focusable, arrow keys scroll).
 */
import './PhoneVitrine.css'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { PhoneVitrineSection } from '../../../data/caseStudies'
import { ImageSlot } from '../CaseKit'
import { useInViewOnce } from '../useCaseReveal'

export default function PhoneVitrine({ data, headingId, sectionId }: { data: PhoneVitrineSection; headingId: string; sectionId: string }) {
  const t = useT()
  const [caseRef, fullyIn] = useInViewOnce<HTMLDivElement>(0.9)
  const featuredRef = useRef<HTMLLIElement>(null)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false) // the visitor pressed pause
  const scrolls = data.phones.some((p) => p.scroll)

  // the screen recording-like scroll runs only while the featured phone is on screen
  useEffect(() => {
    const el = featuredRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // rise order: the side phones first, the featured one last
  const order = data.phones.map((_, i) => i).filter((i) => i !== data.featured).concat(data.featured)
  return (
    <section className="cs-section cs-pv" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <h2 id={headingId} className="visually-hidden">{t(data.label)}</h2>
      <div ref={caseRef} className={`cs-pv-case${fullyIn ? ' is-full' : ''}`}>
        <span className="cs-pv-glass" aria-hidden="true" />
        <span className="cs-pv-glint" aria-hidden="true" />
        <ul className="cs-pv-phones" tabIndex={0} aria-label={t(data.label)}>
          {data.phones.map((p, i) => (
            <li key={p.label} ref={i === data.featured ? featuredRef : undefined}
              className={`cs-pv-item${i === data.featured ? ' is-featured' : ''}`}
              style={{ '--rise-at': `calc(${order.indexOf(i)} * var(--fx-rise-stagger))` } as CSSProperties}>
              <figure className="cs-pv-phone">
                <div className={`cs-pv-screen${p.scroll ? ' is-scroll' : ''}${p.scroll && playing && !paused ? ' is-playing' : ''}`}>
                  <ImageSlot image={p.image} className="cs-pv-img" />
                </div>
                <figcaption className="cs-pv-label">{t(p.label)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <span className="cs-pv-plinth" aria-hidden="true" />
        {scrolls && (
          <button type="button" className="cs-pv-toggle" aria-pressed={paused} onClick={() => setPaused((v) => !v)}
            aria-label={t('Pause the scrolling screen')} title={t(paused ? 'Play' : 'Pause')}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              {paused ? <path d="M4 2.5 13 8l-9 5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
            </svg>
          </button>
        )}
      </div>
    </section>
  )
}
