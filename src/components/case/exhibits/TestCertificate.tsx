/**
 * Clean near U Test (Figma 476:3012): the final trigger questions as speech bubbles, and the
 * course certificate in a gold frame. Bubbles pop in from their left edge (scale .9 -> 1, 300ms
 * bounce, 150ms stagger); the certificate fades and scales up from .96 (600ms), then one gold
 * shine sweeps across it (900ms). Reduced motion: opacity only, no shine.
 */
import './TestCertificate.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import type { CertificateSection } from '../../../data/caseStudies'
import { GoldFrame, ImageSlot, SectionHeader, T } from '../CaseKit'

export default function TestCertificate({ data, no, headingId, sectionId }: { data: CertificateSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-test" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} stage={data.stage} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
        <div className="cs-test-row">
          {data.questions.length > 0 && <div className="cs-test-qs">
            <ul className="cs-test-list">
              {data.questions.map((q, i) => (
                <li key={i} className="cs-test-q" style={{ '--i': i } as CSSProperties}><T value={q} as="p" /></li>
              ))}
            </ul>
            {data.note && <T value={data.note} as="p" className="cs-ph-note" />}
          </div>}
          <figure className="cs-test-cert">
            <GoldFrame className="cs-test-frame">
              <span className="cs-test-paper">
                <ImageSlot image={data.certificate} className="cs-test-img" />
                <span className="cs-test-shine" aria-hidden="true" />
              </span>
            </GoldFrame>
            <figcaption className="cs-caption cs-test-caption">{t(data.caption)}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
