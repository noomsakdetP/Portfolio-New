/**
 * 5 Before / After (Figma 465:1350): compare slider. The After image is clipped from the handle
 * (clip-path inset). Drag the handle (pointer + touch) or click anywhere on the image. Keyboard:
 * the handle is role="slider", arrows move 5%, Home / End jump to the ends. Starts at 50%; on
 * first view it eases from 30% to 50% to hint that it moves (not with reduced motion).
 */
import './BeforeAfter.css'
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { useT } from '../../../i18n/lang'
import type { BeforeAfterSection } from '../../../data/caseStudies'
import { ArrowToHandle, KnobArrows } from '../CaseArt'
import { HandNote, ImageSlot, SectionHeader } from '../CaseKit'
import { CASE_MOTION, prefersReducedMotion } from '../motion'
import { useInViewOnce } from '../useCaseReveal'

const clamp = (v: number) => Math.min(100, Math.max(0, v))
const easeOut = (t: number) => 1 - (1 - t) ** 3

export default function BeforeAfter({ data, no, headingId, sectionId }: { data: BeforeAfterSection; no: string; headingId: string; sectionId: string }) {
  const t = useT()
  const { hintFrom, start, step } = CASE_MOTION.compare
  const [pos, setPos] = useState<number>(() => (prefersReducedMotion() ? start : hintFrom))
  const [boxRef, inView] = useInViewOnce<HTMLDivElement>()
  const touched = useRef(false)
  const dragging = useRef(false)

  // first view: ease 30% -> 50% (skipped if the visitor already moved it)
  useEffect(() => {
    if (!inView || touched.current || prefersReducedMotion()) return
    const t0 = performance.now(), dur = CASE_MOTION.duration.slow
    let raf = requestAnimationFrame(function tick(now) {
      if (touched.current) return
      const k = Math.min(1, (now - t0) / dur)
      setPos(hintFrom + (start - hintFrom) * easeOut(k))
      if (k < 1) raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [inView, hintFrom, start])

  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setPos(clamp(((e.clientX - r.left) / r.width) * 100))
  }
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    touched.current = true
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    fromPointer(e)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => { if (dragging.current) fromPointer(e) }
  const onUp = () => { dragging.current = false }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key
    const next = k === 'ArrowRight' || k === 'ArrowUp' ? pos + step : k === 'ArrowLeft' || k === 'ArrowDown' ? pos - step
      : k === 'Home' ? 0 : k === 'End' ? 100 : null
    if (next === null) return
    e.preventDefault()
    touched.current = true
    setPos(clamp(next))
  }

  const p = Math.round(pos)
  return (
    <section className="cs-section cs-compare" id={sectionId} aria-labelledby={headingId} data-reveal="">
      <div className="cs-wrap">
        <SectionHeader no={no} title={data.title} id={headingId} />
      </div>
      <div ref={boxRef} className="cs-compare-box rv rv-media" style={{ '--pos': `${pos}%` } as CSSProperties}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <ImageSlot image={data.before} className="cs-compare-img" />
        <div className="cs-compare-after">
          <ImageSlot image={data.after} className="cs-compare-img" />
        </div>
        <span className="cs-chip cs-chip--before" aria-hidden="true">{t('BEFORE')}</span>
        <span className="cs-chip cs-chip--after" aria-hidden="true">{t('AFTER')}</span>
        <span className="cs-compare-line" aria-hidden="true" />
        <div className="cs-compare-handle" role="slider" tabIndex={0}
          aria-label={t('Compare before and after')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p}
          aria-valuetext={`${p}% ${t('before')}, ${100 - p}% ${t('after')}`} onKeyDown={onKey}>
          <KnobArrows className="cs-knob-arrows" />
        </div>
      </div>
      <div className="cs-wrap cs-compare-foot">
        <p className="cs-caption-left rv rv-body">{t(data.caption)}</p>
        {data.note && <HandNote className="cs-note--drag" text={data.note} arrow={<ArrowToHandle className="cs-arrow cs-arrow--handle" />} />}
      </div>
    </section>
  )
}
