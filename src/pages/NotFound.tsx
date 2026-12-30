/**
 * Not found page (Figma "Not found / Desktop", 510:3098): shown for any unknown address,
 * including an unknown /projects/:projectId. An empty, faded spot on the wall and a plaque.
 * Sets its own document title and robots noindex, and restores both when you leave.
 */
import { useEffect } from 'react'
import '@fontsource/architects-daughter/400.css'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { useT } from '../i18n/lang'
import TransitionLink from '../transition/TransitionLink'
import { useCurtainSettled } from '../transition/pageTransition'
import { CASE_MOTION } from '../components/case/motion'
import { notFoundMotionVars } from '../components/notfound/motion'
import '../components/case/case.css'
import '../components/notfound/NotFound.css'

const TITLE = 'Room not found | Sakdidet'

export default function NotFound() {
  const t = useT()
  const entered = useCurtainSettled(CASE_MOTION.page.fallbackMs)

  useEffect(() => {
    window.scrollTo(0, 0)
    const previous = document.title
    document.title = TITLE
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.append(robots)
    return () => { document.title = previous; robots.remove() }
  }, [])

  return (
    <div className={`cs-page nf${entered ? ' is-entered' : ''}`} style={notFoundMotionVars()}>
      <SiteNav />
      <main className="nf-stage">
        <section className="cs-plaque nf-plaque" aria-labelledby="nf-title">
          <span className="cs-plaque-rule" aria-hidden="true" />
          <p className="cs-plaque-no">{t('ROOM 404')}</p>
          <h1 id="nf-title" className="nf-title">{t('This room is not on the map')}</h1>
          <p className="nf-text">{t('The work you are looking for may have moved to another wing, or it never hung here at all.')}</p>
          <div className="nf-actions">
            <TransitionLink to="/projects" className="nf-btn nf-btn--primary">{t('Back to the gallery')}</TransitionLink>
            <TransitionLink to="/" className="nf-btn">{t('Go home')}</TransitionLink>
          </div>
        </section>
        {/* shapes: design/figma-exports/not-found, recoloured with tokens */}
        <div className="nf-spot" aria-hidden="true">
          <span className="nf-patch" />
          <svg className="nf-outline"><rect x="1" y="1" style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }} /></svg>
          <svg className="nf-wire" viewBox="0 0 141.5 61.5" fill="none">
            <path d="M0.750014 60.75L70.75 0.75L140.75 60.75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="nf-nail" />
          <p className="nf-code">404</p>
          <div className="cs-note nf-note">
            <p className="cs-note-text rv-note">{t('someone borrowed this one')}</p>
            <svg className="cs-arrow nf-arrow" viewBox="0 0 41.619 37.7805" fill="none">
              <path className="ca-stroke-gold ca-draw" pathLength={1} d="M40.559 37.118C30.559 21.118 16.559 9.11803 0.559017 1.11803" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
