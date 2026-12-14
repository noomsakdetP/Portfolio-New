/**
 * Clean near U 2 Hero (Figma 476:3012): four phones standing on a wooden shelf, each at its tilt.
 * The shelf slides in from x -40 (400ms out); the phones drop onto it one by one (y -40 -> 0,
 * 500ms bounce, 90ms stagger) and settle at their tilt. Hover: a phone straightens to 0deg and
 * lifts 6px (250ms). Under 900px: a swipe row (scroll snap, focusable, arrow keys scroll).
 */
import './PhoneShelf.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { ShelfSection } from '../../../data/caseStudies'
import { ImageSlot } from '../CaseKit'

export default function PhoneShelf({ data, headingId, sectionId }: { data: ShelfSection; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-shelf" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <h2 id={headingId} className="visually-hidden">{t(data.label)}</h2>
      <div className="cs-shelf-stage">
        <ul className="cs-shelf-phones" tabIndex={0} aria-label={t(data.label)}>
          {data.phones.map((p, i) => (
            <li key={p.image.slot} className={`cs-shelf-item${i === 0 || i === data.phones.length - 1 ? ' is-wide' : ''}`}
              style={{ '--i': i, '--tilt': `${p.tilt}deg` } as CSSProperties}>
              <figure className="cs-shelf-phone"><div className="cs-shelf-screen"><ImageSlot image={p.image} className="cs-shelf-img" /></div></figure>
            </li>
          ))}
        </ul>
        <span className="cs-shelf-board" aria-hidden="true" />
      </div>
      <p className="cs-caption cs-shelf-caption rv rv-body">{t(data.caption)}</p>
    </section>
  )
}
