/**
 * Clean near U Empathize (Figma 476:3012): fact tags hanging on strings from a gold rail.
 * The rail draws (scaleX, 600ms), the strings drop (scaleY, 300ms, alternating 60 / 100px),
 * then each tag swings in from 12deg and settles (900ms damped, 100ms stagger). After that the
 * tags sway gently (+-1.5deg, 3s loop, offset per tag). Reduced motion: static, opacity only.
 * Under 768px: a two column grid, no rail or strings.
 */
import './FactTags.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { TagsSection } from '../../../data/caseStudies'
import { SectionHeader } from '../CaseKit'

export default function FactTags({ data, no, headingId, sectionId }: { data: TagsSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-tags" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} stage={data.stage} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
        <div className="cs-tags-stage">
          <span className="cs-tags-rail" aria-hidden="true" />
          <ol className="cs-tags-list">
            {data.tags.map((tag, i) => (
              <li key={tag} className={`cs-tag${i % 2 ? ' is-long' : ''}`} style={{ '--i': i, '--r': `${i % 2 ? 2 : -2}deg` } as CSSProperties}>
                <span className="cs-tag-string" aria-hidden="true" />
                <span className="cs-tag-card">
                  <span className="cs-tag-eyelet" aria-hidden="true" />
                  <span className="cs-tag-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cs-tag-text">{t(tag)}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
