/**
 * IMPACT Hire Hub 6 Learnings (Figma 475:2969): a handwritten letter on ruled paper.
 * The paper slides up 20px and rotates -3 -> -1deg (500ms out); each paragraph writes in top to
 * bottom (clip-path, 900ms in-out, one after the other); the signature draws last
 * (stroke-dashoffset, 600ms). Reduced motion: opacity only.
 */
import './Letter.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { LetterSection } from '../../../data/caseStudies'
import { SectionHeader } from '../CaseKit'

export default function Letter({ data, no, headingId, sectionId }: { data: LetterSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const n = data.paragraphs.length
  return (
    <section className="cs-section cs-letter" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <article className="cs-letter-paper" style={{ '--n': n } as CSSProperties}>
          <span className="cs-letter-margin" aria-hidden="true" />
          <h3 className="cs-letter-heading cs-letter-write" style={{ '--i': 0 } as CSSProperties}>{t(data.heading)}</h3>
          {data.paragraphs.map((p, i) => (
            <p key={i} className="cs-letter-p cs-letter-write" style={{ '--i': i + 1 } as CSSProperties}>{t(p)}</p>
          ))}
          <p className="cs-letter-sign">
            <span className="cs-letter-name">{t(data.signature)}</span>
            <svg className="cs-letter-sign-line" viewBox="-2 -9 144 26" aria-hidden="true"><path d="M 0 6 C 40 -8 80 16 140 0" pathLength={1} /></svg>
          </p>
        </article>
      </div>
    </section>
  )
}
