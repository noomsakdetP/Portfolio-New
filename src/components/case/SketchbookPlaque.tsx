/**
 * Intro plaque style 'sketchbook' (IMPACT Hire Hub, Figma 475:2969): a spiral sketchbook spread.
 * Left page: number, title, summary and a red handwritten note with a squiggle under it.
 * Right page: the meta handwritten, one line per row.
 * On page enter the book rises with the other plaques, the right page opens on its spiral hinge
 * (rotateY -90 -> 0deg, 700ms out), then the meta writes in line by line (clip-path, 300ms each,
 * 120ms stagger). The squiggle draws (500ms) after the note. Reduced motion: opacity only.
 * Loaded on its own (lazyTracked) so other pages do not carry its styles. The chunk can arrive
 * after the page has entered, so the book opens one frame after it has mounted (.is-open).
 */
import './SketchbookPlaque.css'
import { useEffect, useState, type CSSProperties } from 'react'
import { useT } from '../../i18n/lang'
import type { CaseStudy, Text } from '../../data/caseStudies'
import { T } from './CaseKit'

const RINGS = 12

export default function SketchbookPlaque({ cs, no, entered }: { cs: CaseStudy; no: string; entered: boolean }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!entered) return
    // two frames: the closed state is painted first, so the transitions run
    let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => setOpen(true)) })
    return () => cancelAnimationFrame(id)
  }, [entered])
  const rows: [string, Text | undefined][] = [['YEAR', cs.meta.year], ['ROLE', cs.meta.role], ['TOOLS', cs.meta.tools], [cs.meta.resultLabel ?? 'RESULT', cs.meta.result]]
  const meta = rows.filter((row): row is [string, Text] => row[1] !== undefined) // ship mode drops a placeholder result
  const note = cs.plaque?.note
  return (
    <div className={`cs-book${open ? ' is-open' : ''}`}>
      <span className="cs-book-cover" aria-hidden="true" />
      <div className="cs-book-page cs-book-page--left">
        <p className="cs-plaque-no">{t('NO.')} {no}</p>
        <h1 id="cs-title" className="cs-book-title">{t(cs.title)}</h1>
        <T value={cs.summary} as="p" className="cs-book-summary" />
        {note && (
          <p className="cs-book-note">
            <span className="cs-book-note-text">{t(note)}</span>
            <svg className="cs-book-squiggle" viewBox="0 -8 240 22" aria-hidden="true">
              <path d="M 0 2.89 C 30 -7.11 50 12.89 80 2.89 C 110 -7.11 130 12.89 160 2.89 C 190 -7.11 210 12.89 240 2.89" pathLength={1} />
            </svg>
          </p>
        )}
      </div>
      <div className="cs-book-page cs-book-page--right">
        <dl className="cs-book-meta">
          {meta.map(([label, value], i) => (
            <div key={label} className="cs-book-meta-item" style={{ '--i': i } as CSSProperties}>
              <dt>{t(label)}</dt>
              <dd><T value={value} /></dd>
            </div>
          ))}
        </dl>
      </div>
      <span className="cs-book-spiral" aria-hidden="true">
        {Array.from({ length: RINGS }, (_, i) => <span key={i} className="cs-book-ring" />)}
      </span>
    </div>
  )
}
