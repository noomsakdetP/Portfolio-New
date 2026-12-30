/**
 * Ticket progress (Figma 466:1469): an "ADMIT ONE" ticket fixed on the right edge with one hole
 * per section (2 to 8). A hole punches when its section passes 50% of the viewport; click a
 * hole to jump there. Hidden under 1024px (case.css).
 */
import { useEffect, useRef } from 'react'
import { useT } from '../../i18n/lang'
import { CASE_MOTION, prefersReducedMotion } from './motion'

export type TicketStop = { id: string; label: string }

export default function TicketProgress({ stops }: { stops: TicketStop[] }) {
  const t = useT()
  const holes = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * CASE_MOTION.ticket.sectionLine
      stops.forEach((s, i) => {
        const el = document.getElementById(s.id)
        const hole = holes.current[i]
        if (!el || !hole) return
        hole.classList.toggle('is-punched', el.getBoundingClientRect().top <= line)
      })
      // the last punched hole is the room you are in
      const current = holes.current.reduce((acc, h, i) => (h?.classList.contains('is-punched') ? i : acc), -1)
      holes.current.forEach((h, i) => h?.setAttribute('aria-current', i === current ? 'step' : 'false'))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [stops])

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <nav className="cs-ticket" aria-label={t('Sections')}>
      <span className="cs-ticket-admit" aria-hidden="true">ADMIT ONE</span>
      <span className="cs-ticket-perf" aria-hidden="true" />
      <ol className="cs-ticket-holes">
        {stops.map((s, i) => (
          <li key={s.id}>
            <button type="button" className="cs-ticket-hole" ref={(el) => { holes.current[i] = el }}
              aria-label={`${t('Go to')} ${t(s.label)}`} onClick={() => jump(s.id)} />
          </li>
        ))}
      </ol>
    </nav>
  )
}
