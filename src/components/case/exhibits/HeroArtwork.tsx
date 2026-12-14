/**
 * 2 Hero artwork (Figma 464:2885): lamp + spotlight cone, the artwork in a gold frame with
 * audio guide hotspots, a magnifier and a caption.
 *
 * - Spotlight: cone opacity follows the artwork into view (CSS view() timeline; JS fallback).
 * - Audio guide: pins at % coordinates from data. Click / Enter opens a card (one at a time),
 *   Esc or a click outside closes, arrow keys move between pins, rings pulse once on view.
 *   Phones: the card opens as a bottom sheet.
 * - Magnifier: desktop pointer only, 170px lens at 2x following the cursor. Off on touch,
 *   with reduced motion, and while the artwork is still an image slot.
 */
import './HeroArtwork.css'
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { useT } from '../../../i18n/lang'
import spotlightCone from '../../../assets/cases/spotlight-cone.svg'
import { textOf, type HeroSection } from '../../../data/caseStudies'
import { ArrowToLens } from '../CaseArt'
import { GoldFrame, HandNote, ImageSlot, T } from '../CaseKit'
import { CASE_MOTION, finePointer, prefersReducedMotion } from '../motion'
import { useInViewOnce } from '../useCaseReveal'

const SHEET_QUERY = '(max-width: 767.98px)'
const subscribeSheet = (cb: () => void) => { const m = matchMedia(SHEET_QUERY); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) }
const isSheet = () => matchMedia(SHEET_QUERY).matches

export default function HeroArtwork({ hero, headingId, sectionId }: { hero: HeroSection; headingId: string; sectionId: string }) {
  const t = useT()
  const uid = useId()
  const [open, setOpen] = useState<number | null>(null)
  const [artRef, inView] = useInViewOnce<HTMLDivElement>()
  const pins = useRef<(HTMLButtonElement | null)[]>([])
  const coneRef = useRef<HTMLImageElement>(null)
  const lensRef = useRef<HTMLDivElement>(null)
  const n = hero.hotspots.length
  // phones: the card is a bottom sheet, rendered on <body> (the frame's filter / transform would
  // otherwise become the containing block of a position: fixed card)
  const sheet = useSyncExternalStore(subscribeSheet, isSheet, () => false)

  // Spotlight fallback where CSS scroll timelines are unavailable
  useEffect(() => {
    const cone = coneRef.current, art = artRef.current
    if (!cone || !art || CSS.supports('animation-timeline: view()')) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = art.getBoundingClientRect(), vh = window.innerHeight
      cone.style.opacity = String(Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6))))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll) }
  }, [artRef])

  // Esc / click outside closes the open card
  useEffect(() => {
    if (open === null) return
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { pins.current[open]?.focus(); setOpen(null) } }
    const onDown = (e: globalThis.PointerEvent) => {
      const target = e.target as Element
      if (!target.closest('.cs-guide-card') && !target.closest('.cs-pin')) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])

  const onPinKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (i + step + n) % n
    pins.current[next]?.focus()
    if (open !== null) setOpen(next)
  }

  // Magnifier
  const zoomable = !!hero.image.src
  const onMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const lens = lensRef.current
    if (!lens || !zoomable || e.pointerType !== 'mouse' || !finePointer() || prefersReducedMotion()) return
    if ((e.target as Element).closest('.cs-pin, .cs-guide-card')) { lens.hidden = true; return }
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    const { lensSize: s, lensZoom: z } = CASE_MOTION
    lens.hidden = false
    lens.style.transform = `translate(${x - s / 2}px, ${y - s / 2}px)`
    lens.style.backgroundSize = `${r.width * z}px ${r.height * z}px`
    lens.style.backgroundPosition = `${-(x * z - s / 2)}px ${-(y * z - s / 2)}px`
  }, [zoomable])
  const hideLens = () => { if (lensRef.current) lensRef.current.hidden = true }

  const card = open !== null && hero.hotspots[open]
  const guideCard = card && open !== null && (
            <div id={`${uid}-card`} className={`cs-guide-card${hero.hotspots[open].x > 60 ? ' is-left' : ''}`}
              style={{ left: `${hero.hotspots[open].x}%`, top: `${hero.hotspots[open].y}%` }} role="region" aria-live="polite"
              aria-label={`${t('Audio guide')} ${open + 1} / ${n}`}>
              <p className="cs-guide-kicker">{t('AUDIO GUIDE')}&nbsp;&nbsp;{open + 1} / {n}</p>
              <T value={card.title} as="strong" className="cs-guide-title" />
              <T value={card.text} as="p" className="cs-guide-text" />
              <button type="button" className="cs-guide-close" aria-label={t('Close')} onClick={() => { pins.current[open]?.focus(); setOpen(null) }}>×</button>
            </div>
  )
  return (
    <section className="cs-section cs-hero" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <h2 id={headingId} className="visually-hidden">{t(hero.caption.replace(/^Fig\.\s*\d+\s+/, ''))}</h2>
      <span className="cs-lamp" aria-hidden="true" />
      <img ref={coneRef} className="cs-cone" src={spotlightCone} alt="" aria-hidden="true" width={676} height={900} decoding="async" />
      <GoldFrame className="cs-hero-frame rv rv-media">
        {/* the frame takes the artwork's own shape (960 x 600 in Figma, the dashboard's ratio) */}
        <div ref={artRef} className={`cs-hero-art${inView ? ' is-pulsing' : ''}`} style={{ aspectRatio: `${hero.image.width} / ${hero.image.height}` }} onPointerMove={onMove} onPointerLeave={hideLens}>
          <ImageSlot image={hero.image} className="cs-hero-img" />
          {hero.hotspots.map((h, i) => (
            <button key={i} type="button" className="cs-pin" style={{ left: `${h.x}%`, top: `${h.y}%` }}
              ref={(el) => { pins.current[i] = el }}
              aria-expanded={open === i} aria-controls={`${uid}-card`}
              aria-label={`${t('Audio guide')} ${i + 1}: ${t(textOf(h.title))}`}
              onClick={() => setOpen(open === i ? null : i)} onKeyDown={(e) => onPinKey(e, i)}>
              <span className="cs-pin-ring" aria-hidden="true" />
              <span className="cs-pin-dot" aria-hidden="true">{i + 1}</span>
            </button>
          ))}
          {card && !sheet && guideCard}
          {zoomable && <div ref={lensRef} className="cs-lens" hidden aria-hidden="true" style={{ backgroundImage: `url(${hero.image.src})` }} />}
        </div>
      </GoldFrame>
      {card && sheet && createPortal(<div className="cs-sheet-host">{guideCard}</div>, document.body)}
      {hero.zoomNote && zoomable && (
        <HandNote className="cs-note--zoom" text={hero.zoomNote} arrow={<ArrowToLens className="cs-arrow cs-arrow--lens" />} />
      )}
      <p className="cs-caption rv rv-body">{t(hero.caption)}</p>
    </section>
  )
}
