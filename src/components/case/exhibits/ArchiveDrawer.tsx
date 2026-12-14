/**
 * Flexible Benefits 4 Research (Figma 474:2926): the research cuts as index cards standing in an
 * archive drawer, with the information architecture flow beside it.
 * The drawer slides out (y 40 -> 0, 500ms out), then the cards pop up from inside it
 * (y 80 -> 0, 400ms bounce, 120ms stagger). Hover or focus a card: it rises 40px (250ms out)
 * and the others dim to 80%. Mobile: a simple stack.
 */
import './ArchiveDrawer.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { ArchiveSection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader } from '../CaseKit'

export default function ArchiveDrawer({ data, no, headingId, sectionId }: { data: ArchiveSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-archive" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede cs-archive-intro rv rv-body">{t(data.intro)}</p>
        <div className="cs-archive-row">
          <div className="cs-drawer">
            <span className="cs-drawer-box" aria-hidden="true" />
            <span className="cs-drawer-inner" aria-hidden="true" />
            <ol className="cs-dcards">
              {data.cards.map((c, i) => (
                <li key={c.title} className={`cs-dcard cs-dcard--${i + 1}`} tabIndex={0} style={{ '--i': i } as CSSProperties}>
                  <span className="cs-dcard-tab" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="cs-dcard-title">{t(c.title)}</h3>
                  <p className="cs-dcard-text">{t(c.text)}</p>
                </li>
              ))}
            </ol>
            <span className="cs-drawer-front" aria-hidden="true"><span className="cs-drawer-handle" /></span>
          </div>
          {data.aside && (
            <figure className="cs-archive-aside rv rv-media">
              <div className="cs-archive-sheet"><ImageSlot image={data.aside.image} className="cs-archive-img" /></div>
              <figcaption className="cs-archive-caption">{t(data.aside.caption)}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}
