/**
 * Lightbox (Wedding: triptych panels, salon hang carousel). A modal dialog on <body>:
 * focus moves to Close, Tab stays inside, Esc closes and returns focus to the opener,
 * arrow keys step through a carousel. Page scroll is locked while open
 * (html has scrollbar-gutter: stable, so nothing shifts).
 */
import './Lightbox.css'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useT } from '../../i18n/lang'
import type { ImageRef } from '../../data/caseStudies'
import { ImageSlot } from './CaseKit'

/** Parse rgb()/rgba()/color(srgb ...) into 0..255 channels + alpha. */
function parseColor(c: string): [number, number, number, number] | null {
  const n = c.match(/-?[\d.]+/g)?.map(Number)
  if (!n || n.length < 3) return null
  const srgb = c.startsWith('color(')
  const [r, g, b] = srgb ? n.slice(0, 3).map((v) => v * 255) : n.slice(0, 3)
  return [r, g, b, n[3] ?? 1]
}

/** The opaque colour a translucent `top` shows over `under` (falls back to `top`). */
function renderedOver(top: string, under: string): string {
  const a = parseColor(top), b = parseColor(under)
  if (!a) return top
  const base = b && b[3] > 0 ? b : [255, 255, 255, 1]
  const mix = (i: number) => Math.round(a[i] * a[3] + base[i] * (1 - a[3]))
  return `rgb(${mix(0)}, ${mix(1)}, ${mix(2)})`
}

export default function Lightbox({ images, index, onIndex, onClose, label }: {
  images: ImageRef[]; index: number; onIndex: (i: number) => void; onClose: () => void; label: string
}) {
  const t = useT()
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const n = images.length
  const image = images[index]

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    const prevBg = html.style.background
    html.style.overflow = 'hidden'
    // the scrollbar gutter (scrollbar-gutter: stable) sits outside the fixed backdrop:
    // paint <html> with the backdrop's rendered colour so the strip matches
    const backdrop = dialog.current?.parentElement
    if (backdrop) {
      // what the backdrop sits on: the case page's wall colour, else the canvas (html, then body)
      const under = [document.querySelector('.cs-page'), html, document.body]
        .map((el) => (el ? getComputedStyle(el).backgroundColor : ''))
        .find((c) => (parseColor(c)?.[3] ?? 0) > 0) ?? 'rgb(255, 255, 255)'
      html.style.background = renderedOver(getComputedStyle(backdrop).backgroundColor, under)
    }
    closeBtn.current?.focus()
    return () => { html.style.overflow = prevOverflow; html.style.background = prevBg; opener?.focus() }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return }
      if (n > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        e.preventDefault()
        onIndex((index + (e.key === 'ArrowRight' ? 1 : n - 1)) % n)
        return
      }
      if (e.key === 'Tab' && dialog.current) { // keep focus inside the dialog
        const f = Array.from(dialog.current.querySelectorAll<HTMLElement>('button'))
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [index, n, onClose, onIndex])

  return createPortal(
    <div className="cs-sheet-host cs-lightbox" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div ref={dialog} className="cs-lightbox-dialog" role="dialog" aria-modal="true" aria-label={label}>
        <figure className="cs-lightbox-figure">
          {/* tall screens scroll inside the frame */}
          <div key={index} className="cs-lightbox-frame"><ImageSlot image={image} className="cs-lightbox-img" /></div>
          <figcaption className="cs-lightbox-caption">
            {n > 1 && <span className="cs-lightbox-count">{index + 1} / {n}</span>}
            {t(image.alt)}
          </figcaption>
        </figure>
        <button ref={closeBtn} type="button" className="cs-lightbox-close" aria-label={t('Close')} onClick={onClose}>×</button>
        {n > 1 && (
          <>
            <button type="button" className="cs-lightbox-nav cs-lightbox-nav--prev" aria-label={t('Previous image')} onClick={() => onIndex((index + n - 1) % n)}>‹</button>
            <button type="button" className="cs-lightbox-nav cs-lightbox-nav--next" aria-label={t('Next image')} onClick={() => onIndex((index + 1) % n)}>›</button>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
