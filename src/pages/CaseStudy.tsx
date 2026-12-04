/**
 * Case study template (Figma "Case Study v2", one frame per project): the intro plaque, then
 * the page's own sections in data order (each kind is an exhibit), then the next-room door.
 * Section headers are numbered in the order they appear (from 02, as in Figma); the hero, the
 * triptych, the phone vitrine, the scrolling frame and the phone shelf are unnumbered artworks.
 * Content: src/data/caseStudies.ts. Motion: src/components/case/motion.ts.
 *
 * Route /projects/:projectId renders this template for ids in CASE_STUDIES and the older
 * Overview page for the others until they are rebuilt.
 */
import { Suspense, useEffect, useRef, type ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import '@fontsource/architects-daughter/400.css'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { CASE_STUDIES, type CaseStudy, type Section } from '../data/caseStudies'
import { WORKS } from '../data/projects'
import { lazyTracked, useCurtainSettled } from '../transition/pageTransition'
import { IntroPlaque } from '../components/case/CaseKit'
import NextDoor from '../components/case/NextDoor'
import TicketProgress, { type TicketStop } from '../components/case/TicketProgress'
import { CASE_MOTION, caseMotionVars } from '../components/case/motion'
import { useRevealRoot } from '../components/case/useCaseReveal'
import Overview from './Overview'
import '../components/case/case.css'

// Exhibits load per page: a page only downloads the exhibits its data uses.
const HeroArtwork = lazyTracked(() => import('../components/case/exhibits/HeroArtwork'))
const Triptych = lazyTracked(() => import('../components/case/exhibits/Triptych'))
const ProblemGoals = lazyTracked(() => import('../components/case/exhibits/ProblemGoals'))
const ProcessBoard = lazyTracked(() => import('../components/case/exhibits/ProcessBoard'))
const BeforeAfter = lazyTracked(() => import('../components/case/exhibits/BeforeAfter'))
const Vitrines = lazyTracked(() => import('../components/case/exhibits/Vitrines'))
const GuestBook = lazyTracked(() => import('../components/case/exhibits/GuestBook'))
const OverviewQuote = lazyTracked(() => import('../components/case/exhibits/OverviewQuote'))
const Filmstrip = lazyTracked(() => import('../components/case/exhibits/Filmstrip'))
const Palettes = lazyTracked(() => import('../components/case/exhibits/Palettes'))
const SalonHang = lazyTracked(() => import('../components/case/exhibits/SalonHang'))
const AwardRosette = lazyTracked(() => import('../components/case/exhibits/AwardRosette'))
const PhoneVitrine = lazyTracked(() => import('../components/case/exhibits/PhoneVitrine'))
const IndexCard = lazyTracked(() => import('../components/case/exhibits/IndexCard'))
const ArchiveDrawer = lazyTracked(() => import('../components/case/exhibits/ArchiveDrawer'))
const Portraits = lazyTracked(() => import('../components/case/exhibits/Portraits'))
const SketchToPrototype = lazyTracked(() => import('../components/case/exhibits/SketchToPrototype'))
const Gauges = lazyTracked(() => import('../components/case/exhibits/Gauges'))
const ScrollFrame = lazyTracked(() => import('../components/case/exhibits/ScrollFrame'))
const Brief = lazyTracked(() => import('../components/case/exhibits/Brief'))
const Postcards = lazyTracked(() => import('../components/case/exhibits/Postcards'))
const ResponsivePair = lazyTracked(() => import('../components/case/exhibits/ResponsivePair'))
const Letter = lazyTracked(() => import('../components/case/exhibits/Letter'))
const PhoneShelf = lazyTracked(() => import('../components/case/exhibits/PhoneShelf'))
const FactTags = lazyTracked(() => import('../components/case/exhibits/FactTags'))
const PersonaBadge = lazyTracked(() => import('../components/case/exhibits/PersonaBadge'))
const HmwMatrix = lazyTracked(() => import('../components/case/exhibits/HmwMatrix'))
const ExplodedLayers = lazyTracked(() => import('../components/case/exhibits/ExplodedLayers'))
const TestCertificate = lazyTracked(() => import('../components/case/exhibits/TestCertificate'))

/** Anchor id per section kind (ticket holes jump here). */
const SECTION_ID: Record<Section['kind'], string> = {
  hero: 'hero', triptych: 'hero', problemGoals: 'problem', process: 'process', beforeAfter: 'before-after',
  vitrines: 'design-system', palettes: 'design-system', results: 'results', overview: 'overview',
  journey: 'journey', salon: 'ui-design', recognition: 'recognition',
  phoneVitrine: 'hero', indexCard: 'goal', archive: 'research', portraits: 'personas', sketch: 'prototype', gauges: 'usability',
  scrollFrame: 'hero', brief: 'overview', postcards: 'features', responsive: 'result', letter: 'learnings',
  shelf: 'hero', tags: 'empathize', badge: 'define', hmw: 'ideate', layers: 'prototype', certificate: 'test',
}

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

  const render = (s: Section, i: number): ReactNode => {
    const sectionId = SECTION_ID[s.kind]
    const key = `${s.kind}-${i}`
    if (s.kind === 'hero') return <HeroArtwork key={key} hero={s} sectionId={sectionId} headingId={stop(sectionId, 'Artwork')} />
    if (s.kind === 'triptych') return <Triptych key={key} data={s} sectionId={sectionId} headingId={stop(sectionId, 'Artwork')} />
    if (s.kind === 'phoneVitrine') return <PhoneVitrine key={key} data={s} sectionId={sectionId} headingId={stop(sectionId, 'Artwork')} />
    if (s.kind === 'scrollFrame') return <ScrollFrame key={key} data={s} sectionId={sectionId} headingId={stop(sectionId, 'Artwork')} />
    if (s.kind === 'shelf') return <PhoneShelf key={key} data={s} sectionId={sectionId} headingId={stop(sectionId, 'Artwork')} />
    const p = { no: nextNo(), sectionId, headingId: stop(sectionId, s.title) }
    switch (s.kind) {
      case 'problemGoals': return <ProblemGoals key={key} data={s} {...p} />
      case 'process': return <ProcessBoard key={key} data={s} {...p} />
      case 'beforeAfter': return <BeforeAfter key={key} data={s} {...p} />
      case 'vitrines': return <Vitrines key={key} data={s} {...p} />
      case 'results': return <GuestBook key={key} data={s} {...p} />
      case 'overview': return <OverviewQuote key={key} data={s} {...p} />
      case 'journey': return <Filmstrip key={key} data={s} {...p} />
      case 'palettes': return <Palettes key={key} data={s} {...p} />
      case 'salon': return <SalonHang key={key} data={s} {...p} />
      case 'recognition': return <AwardRosette key={key} data={s} {...p} />
      case 'indexCard': return <IndexCard key={key} data={s} {...p} />
      case 'archive': return <ArchiveDrawer key={key} data={s} {...p} />
      case 'portraits': return <Portraits key={key} data={s} {...p} />
      case 'sketch': return <SketchToPrototype key={key} data={s} {...p} />
      case 'gauges': return <Gauges key={key} data={s} {...p} />
      case 'brief': return <Brief key={key} data={s} {...p} />
      case 'postcards': return <Postcards key={key} data={s} {...p} />
      case 'responsive': return <ResponsivePair key={key} data={s} {...p} />
      case 'letter': return <Letter key={key} data={s} {...p} />
      case 'tags': return <FactTags key={key} data={s} {...p} />
      case 'badge': return <PersonaBadge key={key} data={s} {...p} />
      case 'hmw': return <HmwMatrix key={key} data={s} {...p} />
      case 'layers': return <ExplodedLayers key={key} data={s} {...p} />
      case 'certificate': return <TestCertificate key={key} data={s} {...p} />
    }
  }

  return (
    <div ref={root} className={`cs-page cs-page--${cs.id}${entered ? ' is-entered' : ''}`} style={caseMotionVars()}>
      <SiteNav />
      <main>
        <IntroPlaque cs={cs} no={no} entered={entered} />
        <Suspense fallback={null}>
          {cs.sections.map(render)}
        </Suspense>
        <NextDoor currentId={cs.id} door={cs.door} headingId={stop('next', 'Next project')} />
      </main>
      <TicketProgress stops={stops} />
      <SiteFooter />
    </div>
  )
}
