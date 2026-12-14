/**
 * Wedding 2 Triptych (Figma 473:2883, "chapel room"): three screens in gold frames, the centre
 * one larger, behind a velvet rope on brass stanchions.
 * Centre: opacity + scale .98 -> 1, 600ms out. Side panels swing open from rotateY 70deg to 0
 * (hinged on the inner edge, perspective 1200px), 700ms out, delay 200ms, right panel +120ms.
 * The rope draws left to right (800ms) after the panels. Click a panel: lightbox.
 * Mobile: centre only, the sides become a 2 up row that fades in.
 */
import './Triptych.css'
import { useState } from 'react'
import { useT } from '../../../i18n/lang'
import type { TriptychSection } from '../../../data/caseStudies'
import { ImageSlot } from '../CaseKit'
import Lightbox from '../Lightbox'

export default function Triptych({ data, headingId, sectionId }: { data: TriptychSection; headingId: string; sectionId: string }) {
  const t = useT()
  const [open, setOpen] = useState<number | null>(null)
  const images = [data.left, data.center, data.right]
  const panels = [
    { key: 'left', image: data.left, i: 0 },
    { key: 'center', image: data.center, i: 1 },
    { key: 'right', image: data.right, i: 2 },
  ]
  return (
    <section className="cs-section cs-trip" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <h2 id={headingId} className="visually-hidden">{t(data.caption.replace(/^Fig\.\s*\d+\s+/, ''))}</h2>
      <ul className="cs-trip-stage">
        {panels.map((p) => (
          <li key={p.key} className={`cs-trip-item cs-trip-item--${p.key}`}>
            <button type="button" className={`cs-trip-panel cs-gold cs-trip-panel--${p.key}`} onClick={() => setOpen(p.i)}
              aria-label={`${t(p.image.alt)}, ${t('open larger')}`}>
              <ImageSlot image={p.image} className="cs-trip-img" />
            </button>
          </li>
        ))}
      </ul>
      <p className="cs-caption cs-trip-caption rv rv-body">{t(data.caption)}</p>
      <div className="cs-rope" aria-hidden="true">
        <span className="cs-stanchion" /><span className="cs-stanchion" /><span className="cs-stanchion" />
        <svg className="cs-rope-svg" viewBox="0 -2 1120 34" preserveAspectRatio="none">
          <path d="M 0 0 C 186.67 40 373.33 40 560 0 C 746.67 40 933.33 40 1120 0" pathLength={1} />
        </svg>
      </div>
      {open !== null && (
        <Lightbox images={images} index={open} onIndex={setOpen} onClose={() => setOpen(null)} label={t('Artwork')} />
      )}
    </section>
  )
}
