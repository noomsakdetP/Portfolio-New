/**
 * IMPACT Hire Hub 4 Key features (Figma 475:2969): postcards pinned to the wall, each with a
 * feature screen, a numbered stamp and the feature name over three address lines.
 * Cards drop on (y -30 -> 0 with the rotation settling, 500ms bounce, 100ms stagger); the
 * stamps thump in after (scale 1.4 -> 1, 200ms). The annotated flip to a short description
 * is not built yet: there are no descriptions (the feature names themselves are placeholders),
 * so the cards stay static rather than flip to empty backs.
 */
import './Postcards.css'
import type { CSSProperties } from 'react'
import type { PostcardsSection } from '../../../data/caseStudies'
import { HandNote, ImageSlot, SectionHeader, T } from '../CaseKit'

export default function Postcards({ data, no, headingId, sectionId }: { data: PostcardsSection; no: string; headingId: string; sectionId: string }) {
  return (
    <section className="cs-section cs-postcards" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        {data.note && <HandNote className="cs-note--postcards" text={data.note} />}
        <ul className="cs-pc-list">
          {data.cards.map((c, i) => (
            <li key={i} className="cs-pc" style={{ '--i': i, '--r': `${i % 2 ? 1.2 : -1.2}deg` } as CSSProperties}>
              <div className="cs-pc-screen"><ImageSlot image={c.image} className="cs-pc-img" /></div>
              <span className="cs-pc-divider" aria-hidden="true" />
              <div className="cs-pc-side">
                <span className="cs-pc-stamp" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="cs-pc-title"><T value={c.title} /></h3>
                <span className="cs-pc-lines" aria-hidden="true"><span /><span /><span /></span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
