/**
 * Flexible Benefits 6 From sketch to prototype (Figma 474:2926): a taped paper sketch, a hand
 * drawn arrow, then the prototype phone.
 * The paper drops from y -20 with rotate -6 -> -3deg (500ms bounce); the arrow draws (600ms);
 * then the phone slides in from x 40 (500ms out). The phone shows its poster image, or a muted
 * looping screen recording that plays only while in view (data.video). The link opens the
 * Figma prototype in a new tab (shown as a placeholder until the link exists).
 */
import './SketchToPrototype.css'
import { useEffect, useRef } from 'react'
import { useT } from '../../../i18n/lang'
import type { SketchSection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader } from '../CaseKit'
import { prefersReducedMotion } from '../motion'

export default function SketchToPrototype({ data, no, headingId, sectionId }: { data: SketchSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = video.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !prefersReducedMotion()) void v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section className="cs-section cs-sketch" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <div className="cs-sketch-row">
          <div className="cs-sketch-left">
            <figure className="cs-paper">
              <span className="cs-paper-tape" aria-hidden="true" />
              <ImageSlot image={data.sketch} className="cs-paper-img" />
            </figure>
            <p className="cs-sketch-caption rv rv-body">{t(data.caption)}</p>
          </div>
          <svg className="cs-sketch-arrow" viewBox="-2 -4 194 42" aria-hidden="true">
            <path d="M 0 30 C 60 -10 120 -10 180 30" pathLength={1} />
            <path d="M 172 18 L 184 26 L 174 36" pathLength={1} />
          </svg>
          <div className="cs-sketch-right">
            <div className="cs-proto-phone">
              <div className="cs-proto-screen">
                {data.video ? (
                  <video ref={video} className="cs-img cs-proto-img" src={data.video} poster={data.phone.src ?? undefined}
                    muted loop playsInline preload="none" width={data.phone.width} height={data.phone.height} aria-label={t(data.phone.alt)} />
                ) : <ImageSlot image={data.phone} className="cs-proto-img" />}
              </div>
            </div>
            {data.link && (data.link.href
              ? <a className="cs-proto-link" href={data.link.href} target="_blank" rel="noopener noreferrer">{t(data.link.label)}&nbsp;&nbsp;→</a>
              : <span className="cs-proto-link" data-placeholder="" title={t('Prototype link to come')}>{t(data.link.label)}&nbsp;&nbsp;→</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
