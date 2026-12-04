/**
 * Clean near U Prototype (Figma 476:3012): the IA flow beside three layers (mockup, wireframe,
 * UI design) that start stacked and fan out to (0,0), (150,60), (300,120) as the section scrolls
 * through the viewport. Hover or focus brings a layer to the front and lifts it 8px.
 * Progress comes from a rAF-throttled scroll listener (--p, 0 -> 1). Reduced motion: fanned out.
 */
import './ExplodedLayers.css'
import { useEffect, useRef, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { LayersSection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader } from '../CaseKit'
import { prefersReducedMotion } from '../motion'

export default function ExplodedLayers({ data, no, headingId, sectionId }: { data: LayersSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const stack = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = stack.current
    if (!el) return
    if (prefersReducedMotion()) { el.style.setProperty('--p', '1'); return }
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the stack's top enters the bottom of the viewport, 1 once its middle reaches 45% of it
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.55 + r.height / 2)))
      el.style.setProperty('--p', p.toFixed(3))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [])
  return (
    <section className="cs-section cs-layers" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} stage={data.stage} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
        <div className="cs-layers-row">
          <figure className="cs-layers-flow rv rv-media">
            <ImageSlot image={data.flow} className="cs-layers-flow-img" />
            <figcaption className="cs-layers-label">{t('IA flow')}</figcaption>
          </figure>
          <div ref={stack} className="cs-layers-stack">
            {data.layers.map((l, i) => (
              <figure key={l.label} className="cs-layer" tabIndex={0} aria-label={`${String(i + 1).padStart(2, '0')} ${t(l.label)}`} style={{ '--i': i } as CSSProperties}>
                <span className="cs-layer-screen"><ImageSlot image={l.image} className="cs-layer-img" /></span>
                <figcaption className="cs-layers-label" aria-hidden="true"><span className="cs-layer-no">{String(i + 1).padStart(2, '0')}</span>{t(l.label)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
