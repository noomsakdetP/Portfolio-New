/**
 * IMPACT Hire Hub 4 Key features (Figma 475:2969): postcards pinned to the wall, each with a
 * feature screen, a numbered stamp and the feature name over three address lines.
 * Cards drop on (y -30 -> 0 with the rotation settling, 500ms bounce, 100ms stagger); the
 * stamps thump in after (scale 1.4 -> 1, 200ms).
 * A card with a description flips (rotateY 180deg, 600ms in-out) to it: on hover with a mouse,
 * on Enter / Space (focus moves to the back's close button) or on tap. Esc, the close button
 * or a click on the back flips it again. Reduced motion: a cross fade.
 */
import './Postcards.css'
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import { textOf, type PostcardsSection } from '../../../data/caseStudies'
import { HandNote, ImageSlot, SectionHeader, T } from '../CaseKit'
import { finePointer } from '../motion'

type Card = PostcardsSection['cards'][number]

function Front({ card, i }: { card: Card; i: number }) {
  return (
    <>
      <span className="cs-pc-screen"><ImageSlot image={card.image} className="cs-pc-img" /></span>
      <span className="cs-pc-divider" aria-hidden="true" />
      <span className="cs-pc-side">
        <span className="cs-pc-stamp" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <span className="cs-pc-title"><T value={card.title} /></span>
        <span className="cs-pc-lines" aria-hidden="true"><span /><span /><span /></span>
      </span>
    </>
  )
}

function Postcard({ card, i }: { card: Card; i: number }) {
  const t = useT()
  const [flipped, setFlipped] = useState(false)
  const front = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const backId = useId()
  const name = t(textOf(card.title))

  // keyboard / tap: focus follows the face that is showing (once it is no longer inert)
  const flip = (to: boolean, moveFocus: boolean) => {
    setFlipped(to)
    if (moveFocus) requestAnimationFrame(() => (to ? close.current : front.current)?.focus())
  }
  useEffect(() => {
    if (!flipped) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      setFlipped(false)
      requestAnimationFrame(() => front.current?.focus())
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [flipped])

  const style = { '--i': i, '--r': `${i % 2 ? 1.2 : -1.2}deg` } as CSSProperties
  if (!card.back) {
    return <li className="cs-pc" style={style}><div className="cs-pc-flip"><div className="cs-pc-face cs-pc-front"><Front card={card} i={i} /></div></div></li>
  }
  return (
    <li className="cs-pc" style={style}
      onMouseEnter={() => finePointer() && setFlipped(true)}
      onMouseLeave={() => finePointer() && setFlipped(false)}>
      <div className={`cs-pc-flip${flipped ? ' is-flipped' : ''}`}>
        {/* a click on a hover-flipped card lands on the back, so the front only handles keys and taps */}
        <button ref={front} type="button" className="cs-pc-face cs-pc-front is-button" inert={flipped}
          aria-expanded={flipped} aria-controls={backId} aria-label={`${name}: ${t('show the description')}`}
          onClick={(e) => flip(true, e.detail === 0)}>
          <Front card={card} i={i} />
        </button>
        <div id={backId} className="cs-pc-face cs-pc-back" inert={!flipped} onClick={() => flip(false, false)}>
          <p className="cs-pc-back-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="cs-pc-back-title"><T value={card.title} /></h3>
          <T value={card.back} as="p" className="cs-pc-back-text" />
          <button ref={close} type="button" className="cs-pc-close" aria-label={`${t('Close')}: ${name}`}
            onClick={(e) => { e.stopPropagation(); flip(false, e.detail === 0) }}>×</button>
        </div>
      </div>
    </li>
  )
}

export default function Postcards({ data, no, headingId, sectionId }: { data: PostcardsSection; no: string; headingId: string; sectionId: string }) {
  return (
    <section className="cs-section cs-postcards" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        {data.note && <HandNote className="cs-note--postcards" text={data.note} />}
        <ul className="cs-pc-list">
          {data.cards.map((c, i) => <Postcard key={i} card={c} i={i} />)}
        </ul>
      </div>
    </section>
  )
}
