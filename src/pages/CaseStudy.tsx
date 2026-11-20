/**
 * Case study template (Figma "Case Study v2", one frame per project). Sections, in order:
 * 1 Intro plaque, 2 Hero artwork, 3 Problem & Goals, 4 Process, 5 Before / After,
 * 6 Design System, 7 Results, 8 Next project. A section without data is skipped; section
 * headers are numbered in the order they appear (from 02, as in Figma).
 * Content: src/data/caseStudies.ts. Motion: src/components/case/motion.ts.
 *
 * Route /projects/:projectId renders this template for ids in CASE_STUDIES and the older
 * Overview page for the others until they are rebuilt.
 */
import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import '@fontsource/architects-daughter/400.css'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { CASE_STUDIES, type CaseStudy } from '../data/caseStudies'
import { WORKS } from '../data/projects'
import { useCurtainSettled } from '../transition/pageTransition'
import { IntroPlaque } from '../components/case/CaseKit'
import HeroArtwork from '../components/case/exhibits/HeroArtwork'
import ProblemGoals from '../components/case/exhibits/ProblemGoals'
import ProcessBoard from '../components/case/exhibits/ProcessBoard'
import BeforeAfter from '../components/case/exhibits/BeforeAfter'
import Vitrines from '../components/case/exhibits/Vitrines'
import GuestBook from '../components/case/exhibits/GuestBook'
import NextDoor from '../components/case/NextDoor'
import TicketProgress, { type TicketStop } from '../components/case/TicketProgress'
import { CASE_MOTION, caseMotionVars } from '../components/case/motion'
import { useRevealRoot } from '../components/case/useCaseReveal'
import Overview from './Overview'
import '../components/case/case.css'

export default function CaseStudyRoute() {
  const { projectId = '' } = useParams<{ projectId: string }>()
  const cs = CASE_STUDIES[projectId]
  return cs ? <CaseStudyPage key={cs.id} cs={cs} /> : <Overview />
}

function CaseStudyPage({ cs }: { cs: CaseStudy }) {
  const root = useRef<HTMLDivElement>(null)
  const entered = useCurtainSettled(CASE_MOTION.page.fallbackMs)
  useRevealRoot(root, cs.id)
  useEffect(() => { window.scrollTo(0, 0) }, [cs.id])

  const no = WORKS.find((w) => w.caseStudyId === cs.id)?.no ?? ''
  let n = 1
  const nextNo = () => String(++n).padStart(2, '0')
  const stops: TicketStop[] = []
  const stop = (id: string, label: string) => { stops.push({ id, label }); return `${id}-title` }

  return (
    <div ref={root} className={`cs-page${entered ? ' is-entered' : ''}`} style={caseMotionVars()}>
      <SiteNav />
      <main>
        <IntroPlaque cs={cs} no={no} />
        {cs.hero && <HeroArtwork hero={cs.hero} headingId={stop('hero', 'Artwork')} />}
        {cs.problemGoals && <ProblemGoals data={cs.problemGoals} no={nextNo()} headingId={stop('problem', 'Problem & Goals')} />}
        {cs.process && <ProcessBoard data={cs.process} no={nextNo()} headingId={stop('process', 'Process')} />}
        {cs.beforeAfter && <BeforeAfter data={cs.beforeAfter} no={nextNo()} headingId={stop('before-after', 'Before / After')} />}
        {cs.designSystem && <Vitrines data={cs.designSystem} no={nextNo()} headingId={stop('design-system', 'Design System')} />}
        {cs.results && <GuestBook data={cs.results} no={nextNo()} headingId={stop('results', 'Results')} />}
        <NextDoor currentId={cs.id} headingId={stop('next', 'Next project')} />
      </main>
      <TicketProgress stops={stops} />
      <SiteFooter />
    </div>
  )
}
