/**
 * Flexible Benefits 5 Personas (Figma 474:2926): oval portraits in gold frames with brass name
 * plates. Frames fade + scale .9 -> 1 (500ms bounce, 120ms stagger); each plate slides up 10px
 * after its frame. Click a portrait (or Enter / Space): the card flips (rotateY 180deg, 600ms
 * in-out) to its back with goals, pains and habits; focus moves to the back's close button.
 * Esc, the close button or a click on the back flips it again and returns focus.
 * A person without back notes is a static portrait (no button, no empty back).
 */
import './Portraits.css'
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { useT } from '../../../i18n/lang'
import { textOf, type PortraitsSection } from '../../../data/caseStudies'
import { ImageSlot, SectionHeader, T } from '../CaseKit'

type Person = PortraitsSection['people'][number]

function Face({ person }: { person: Person }) {
  return (
    <>
      <span className="cs-oval">
        <span className="cs-oval-mat"><ImageSlot image={person.image} className="cs-oval-img" /></span>
      </span>
      <span className="cs-plate"><T value={person.name} /></span>
    </>
  )
}

function StaticPortrait({ person, i }: { person: Person; i: number }) {
  return (
    <li className="cs-portrait" style={{ '--i': i } as CSSProperties}>
      <div className="cs-flip is-static"><div className="cs-flip-face cs-flip-front"><Face person={person} /></div></div>
      <T value={person.desc} as="p" className="cs-portrait-desc" />
    </li>
  )
}

function Portrait({ person, i }: { person: Person; i: number }) {
  const t = useT()
  const [flipped, setFlipped] = useState(false)
  const front = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const backId = useId()
  const name = t(textOf(person.name))

  const flip = (to: boolean) => {
    setFlipped(to)
    // focus the face that is now showing, once it is no longer inert
    requestAnimationFrame(() => (to ? close.current : front.current)?.focus())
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

  return (
    <li className="cs-portrait" style={{ '--i': i } as CSSProperties}>
      <div className={`cs-flip${flipped ? ' is-flipped' : ''}`}>
        <button ref={front} type="button" className="cs-flip-face cs-flip-front" inert={flipped}
          aria-expanded={flipped} aria-controls={backId} aria-label={`${name}: ${t('show goals, pains and habits')}`}
          onClick={() => flip(true)}>
          <Face person={person} />
        </button>
        <div id={backId} className="cs-flip-face cs-flip-back" inert={!flipped} onClick={() => flip(false)}>
          <p className="cs-flip-name"><T value={person.name} /></p>
          <dl className="cs-flip-notes">
            {(person.back ?? []).map((b) => (
              <div key={b.label}><dt>{t(b.label)}</dt><dd><T value={b.text} /></dd></div>
            ))}
          </dl>
          <button ref={close} type="button" className="cs-flip-close" aria-label={`${t('Close')}: ${name}`}
            onClick={(e) => { e.stopPropagation(); flip(false) }}>×</button>
        </div>
      </div>
      <T value={person.desc} as="p" className="cs-portrait-desc" />
    </li>
  )
}

export default function Portraits({ data, no, headingId, sectionId }: { data: PortraitsSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  return (
    <section className="cs-section cs-personas" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
        <p className="cs-lede rv rv-body">{t(data.intro)}</p>
        <ul className="cs-portraits">
          {data.people.map((p, i) => p.back?.length
            ? <Portrait key={i} person={p} i={i} />
            : <StaticPortrait key={i} person={p} i={i} />)}
        </ul>
      </div>
    </section>
  )
}
