/**
 * Clean near U Define (Figma 476:3012): the persona as a conference badge on a red lanyard,
 * between the intro line and a quote bubble. The straps draw (400ms), the badge drops from
 * y -60 and swings on its clip like a pendulum (8, -5, 3, -1, 0deg over 1200ms), then the bubble
 * pops in from its bottom left corner (scale .8 -> 1, 300ms bounce). Reduced motion: opacity only.
 */
import './PersonaBadge.css'
import { useT } from '../../../i18n/lang'
import type { BadgeSection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader, T } from '../CaseKit'

export default function PersonaBadge({ data, no, headingId, sectionId }: { data: BadgeSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const p = data.persona
  return (
    <section className="cs-section cs-badge" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} stage={data.stage} />
        <div className="cs-badge-row">
          <p className="cs-badge-intro rv rv-body">{t(data.intro)}</p>
          <div className="cs-badge-hang">
            <svg className="cs-badge-straps" viewBox="0 0 220 220" aria-hidden="true">
              <path d="M 0 0 L 80 220" pathLength={1} />
              <path d="M 220 0 L 140 220" pathLength={1} />
            </svg>
            <article className="cs-badge-card" aria-label={`${t(p.kicker)}: ${t(p.name)}`}>
              <span className="cs-badge-clip" aria-hidden="true" />
              <p className="cs-badge-band">{t(p.kicker)}</p>
              <div className="cs-badge-who">
                {p.photo && <ImageSlot image={p.photo} className="cs-badge-photo" />}
                <div>
                  <h3 className="cs-badge-name">{t(p.name)}</h3>
                  <p className="cs-badge-meta">{t(p.age)}<br />{t(p.role)}</p>
                </div>
              </div>
              <p className="cs-badge-desc">{t(p.desc)}</p>
            </article>
          </div>
          {data.quote && (
            <figure className="cs-badge-quote">
              <blockquote><T value={data.quote} as="p" /></blockquote>
              {data.quoteNote && <figcaption className="cs-ph-note"><T value={data.quoteNote} /></figcaption>}
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}
