/**
 * 6 Design System (Figma 466:1262): components shown as exhibits in glass vitrines on plinths.
 * Static snapshots only for now (one WebP per vitrine, lazy). Hover (desktop): the glass glint
 * slides across and the vitrine lifts 4px. Storybook link opens in a new tab.
 * Not yet: the "Try it live" iframe (story ids are kept in data for it).
 */
import './Vitrines.css'
import { useT } from '../../../i18n/lang'
import type { VitrinesSection } from '../../../data/caseStudies'
import { GlassGlint } from '../CaseArt'
import { ImageSlot, SectionHeader } from '../CaseKit'

export default function Vitrines({ data, no, headingId, sectionId }: { data: VitrinesSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-ds" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
        <ul className="cs-vitrines">
          {data.vitrines.map((v, i) => (
            <li key={v.title} className="cs-vitrine rv rv-media">
              <div className="cs-vitrine-case">
                <ImageSlot image={v.image} className="cs-vitrine-img" />
                <span className="cs-vitrine-glass" aria-hidden="true" />
                <GlassGlint className="cs-vitrine-glint" />
              </div>
              <div className="cs-vitrine-plinth">
                <p className="cs-vitrine-no">{t('NO.')} {String(i + 1).padStart(2, '0')}</p>
                <h3 className="cs-vitrine-title">{t(v.title)}</h3>
              </div>
            </li>
          ))}
        </ul>
        {data.link && (
          <p className="cs-ds-link rv rv-body">
            <a href={data.link.href} target="_blank" rel="noopener noreferrer">{t(data.link.label)}&nbsp;&nbsp;→</a>
            <span className="cs-ds-link-url">{data.link.display}</span>
          </p>
        )}
      </div>
    </section>
  )
}
