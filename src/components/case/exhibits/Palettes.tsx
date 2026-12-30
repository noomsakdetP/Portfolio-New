/**
 * Wedding 5 Design System (Figma 473:2883): palette cards and a type specimen. Figma draws three
 * cards; only the chosen palette still exists, so the data has one, with its shades in groups.
 * Cards fade up (100ms stagger); each card's colour chips fill left to right (scaleX 0 -> 1,
 * 300ms, 60ms stagger). The chosen card then lifts 20px to rest above the others (400ms out) and its rosette spins in
 * (rotate -30deg -> 0 + scale 0 -> 1, 500ms bounce). The "Aa" specimen fades in last.
 * Chip colours are page-local (allowed by the brief).
 */
import './Palettes.css'
import type { CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import { textOf, type PalettesSection } from '../../../data/caseStudies'
import { SectionHeader, T } from '../CaseKit'
import { CASE_MOTION } from '../motion'

export default function Palettes({ data, no, headingId, sectionId }: { data: PalettesSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const m = CASE_MOTION.wedding.palettes
  const cardMs = CASE_MOTION.duration.base
  // timeline: cards, then chips, then the chosen lift + rosette, then the specimen
  const chipsAt = (i: number) => i * m.cardStagger + cardMs / 2
  const maxChips = Math.max(...data.palettes.map((p) => p.groups.reduce((n, g) => n + g.chips.length, 0)))
  const liftAt = chipsAt(data.palettes.length - 1) + (maxChips - 1) * m.chipStagger + m.chipMs
  const rosetteAt = liftAt + m.liftMs / 2
  const specimenAt = rosetteAt + m.rosetteMs
  return (
    <section className="cs-section cs-palettes" id={sectionId} aria-labelledby={headingId} data-reveal=""
      style={{ '--lift-at': `${liftAt}ms`, '--rosette-at': `${rosetteAt}ms`, '--specimen-at': `${specimenAt}ms` } as CSSProperties}>
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede cs-palettes-intro rv rv-body">{t(data.intro)}</p>
        <div className="cs-palettes-row">
          <ul className="cs-palette-list">
            {data.palettes.map((p, i) => (
              <li key={p.name} className={`cs-palette${p.chosen ? ' is-chosen' : ''}`}
                style={{ '--card-at': `${i * m.cardStagger}ms` } as CSSProperties}>
                <h3 className="cs-palette-name">{t(p.name)}{p.chosen && <span className="visually-hidden">, {t('chosen')}</span>}</h3>
                {p.groups.map((g, gi) => {
                  const before = p.groups.slice(0, gi).reduce((n, x) => n + x.chips.length, 0) // chips fill one after another across groups
                  return (
                    <div key={g.label} className="cs-chip-group">
                      <p className="cs-chip-label">{t(g.label)}</p>
                      <ul className="cs-chips" aria-label={`${t(g.label)} ${t('colours')}`}>
                        {g.chips.map((c, j) => (
                          <li key={j} className="cs-chip-swatch"
                            style={{ '--chip': textOf(c), '--chip-at': `${chipsAt(i) + (before + j) * m.chipStagger}ms` } as CSSProperties}>
                            <T value={c} className="visually-hidden" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
                {p.note && <T value={p.note} as="p" className="cs-palette-note" />}
                {p.chosen && (
                  <span className="cs-rosette" aria-hidden="true">
                    <span className="cs-rosette-tail cs-rosette-tail--l" />
                    <span className="cs-rosette-tail cs-rosette-tail--r" />
                    <span className="cs-rosette-disc"><span className="cs-rosette-inner">{t('CHOSEN')}</span></span>
                  </span>
                )}
              </li>
            ))}
          </ul>
          {data.specimen && (
            <div className="cs-specimen">
              <p className="cs-specimen-glyph" aria-hidden="true">{data.specimen.glyph}</p>
              <p className="cs-specimen-name">{t(data.specimen.name)}</p>
              <p className="cs-specimen-desc">{t(data.specimen.desc)}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
