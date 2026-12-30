/**
 * Wedding 6 UI Design (Figma 473:2883): a salon hang, screens of different sizes, each on its
 * own picture wire. The wires draw first (300ms), then each screen drops from y -24 to 0 on its
 * wire with a small swing (rotate 2deg -> 0, 600ms bounce), 120ms stagger.
 * Hover (desktop): tilt 1.5deg + lift, 250ms. Click: lightbox carousel through every screen.
 * Mobile: the screens stack in one column, no wires; small screens (under a third of the
 * stage width) pair up two to a row.
 */
import './SalonHang.css'
import { useState, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { SalonSection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader } from '../CaseKit'
import { CASE_MOTION } from '../motion'
import Lightbox from '../Lightbox'

const WIRE_H = 40 // Figma: each wire rises 40px above its screen

export default function SalonHang({ data, no, headingId, sectionId }: { data: SalonSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const [open, setOpen] = useState<number | null>(null)
  const { w: W, h: H } = data.stage
  const m = CASE_MOTION.wedding.salon
  const pct = (v: number, of: number) => `${(v / of) * 100}%`
  return (
    <section className="cs-section cs-salon" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede cs-salon-intro rv rv-body">{t(data.intro)}</p>
        <ul className="cs-salon-stage" style={{ aspectRatio: `${W} / ${H}` }}>
          {data.screens.map((s, i) => (
            <li key={i} className={`cs-salon-item${s.w * 3 < W ? ' is-small' : ''}`}
              style={{
                left: pct(s.x, W), top: pct(s.y - WIRE_H, H), width: pct(s.w, W), height: pct(s.h + WIRE_H, H),
                '--wire-h': pct(WIRE_H, s.h + WIRE_H), '--drop-at': `${m.wireMs + i * m.stagger}ms`,
                '--ar': `${s.w} / ${s.h}`,
              } as CSSProperties}>
              <svg className="cs-salon-wire" viewBox={`0 0 ${s.w} ${WIRE_H}`} preserveAspectRatio="none" aria-hidden="true">
                <path d={`M0 ${WIRE_H} L${s.w / 2} 0 L${s.w} ${WIRE_H}`} pathLength={1} />
              </svg>
              <span className="cs-salon-hook" aria-hidden="true" />
              <button type="button" className="cs-salon-screen" onClick={() => setOpen(i)} aria-label={`${t(s.image.alt)}, ${t('open larger')}`}>
                <ImageSlot image={s.image} className="cs-salon-img" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && (
        <Lightbox images={data.screens.map((s) => s.image)} index={open} onIndex={setOpen} onClose={() => setOpen(null)} label={t(data.title)} />
      )}
    </section>
  )
}
