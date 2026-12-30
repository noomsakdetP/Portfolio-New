/**
 * IMPACT Hire Hub 5 Result (Figma 475:2969): the landing page on a desktop screen with its
 * stand, and on a phone beside it. The desktop fades up (500ms out); the phone slides in from
 * x 60 (500ms out, 200ms later). (The optional synced scroll is left out.)
 */
import './ResponsivePair.css'
import { useT } from '../../../i18n/lang'
import type { ResponsiveSection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader } from '../CaseKit'

export default function ResponsivePair({ data, no, headingId, sectionId }: { data: ResponsiveSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-pair" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <figure className="cs-pair-stage">
          <div className="cs-pair-desktop">
            <div className="cs-pair-monitor"><div className="cs-pair-screen"><ImageSlot image={data.desktop} className="cs-pair-img" /></div></div>
            <span className="cs-pair-stand" aria-hidden="true" />
          </div>
          <div className="cs-pair-mobile">
            <div className="cs-pair-phone"><div className="cs-pair-screen"><ImageSlot image={data.mobile} className="cs-pair-img" /></div></div>
          </div>
          <figcaption className="cs-pair-caption rv rv-body">{t(data.caption)}</figcaption>
        </figure>
      </div>
    </section>
  )
}
