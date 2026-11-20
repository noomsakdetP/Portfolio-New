/**
 * Reveal triggers for the case study pages (Motion rules: IntersectionObserver,
 * threshold 0.25, plays once per page view). Elements with [data-reveal] get .is-in;
 * case.css animates their .rv children from there.
 */
import { useEffect, useRef, useState, type RefObject } from 'react'
import { CASE_MOTION } from './motion'

/** Observe every [data-reveal] inside the root once; re-scan when `key` changes (new page). */
export function useRevealRoot(root: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    // 25% of the element, or of the viewport when the element is taller than the screen
    // (a plain 0.25 threshold would never fire for very tall sections on phones)
    const share = CASE_MOTION.trigger.threshold
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const need = Math.min(e.boundingClientRect.height, window.innerHeight) * share
        if (!e.isIntersecting || e.intersectionRect.height < need) continue
        e.target.classList.add('is-in')
        io.unobserve(e.target)
      }
    }, { threshold: [0, 0.05, 0.1, 0.15, share, 0.5] })
    el.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [root, key])
}

/** True once the element has been 25% in view (exhibits: pulse, count up, slider hint). */
export function useInViewOnce<T extends Element>(threshold: number = CASE_MOTION.trigger.threshold) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, inView])
  return [ref, inView] as const
}
