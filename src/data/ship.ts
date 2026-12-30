/**
 * Ship mode: what a visitor sees when content is still missing.
 *
 * Production hides every placeholder: a ph() value, an image slot without a real image, a
 * link without a URL. The item goes (a stat, a step's photo, a pin), or the whole section when
 * nothing real is left in it. Development keeps showing them, each with a "placeholder" badge,
 * so the gaps stay visible. VITE_SHOW_PLACEHOLDERS=true|false overrides the default either way
 * (for example to preview the shipped page on the dev server).
 *
 * Rules per section kind are in prune() below; the list of what is still missing lives in the
 * PR description / checklist, not here.
 */
import { isPh, SECTION_ID, type CaseStudy, type ImageRef, type Section, type Text } from './caseStudies'

const flag = import.meta.env.VITE_SHOW_PLACEHOLDERS as string | undefined
export const SHOW_PLACEHOLDERS: boolean = flag === 'true' ? true : flag === 'false' ? false : import.meta.env.DEV

const real = (i: ImageRef | undefined): i is ImageRef => !!i?.src
const ok = (t: Text | undefined): t is Text => t !== undefined && !isPh(t)
/** an optional text: kept if real, dropped if a placeholder */
const opt = (t: Text | undefined) => (ok(t) ? t : undefined)
/** a list keeps its real items; null when none are left */
const some = <T,>(items: T[]) => (items.length ? items : null)

function prune(s: Section): Section | null {
  switch (s.kind) {
    // text only, nothing that can be a placeholder
    case 'problemGoals': case 'overview': case 'indexCard': case 'brief': case 'letter': case 'recognition': case 'tags':
      return s
    case 'hero':
      return real(s.image) ? { ...s, hotspots: s.hotspots.filter((h) => ok(h.title) && ok(h.text)) } : null
    case 'triptych':
      return real(s.left) && real(s.center) && real(s.right) ? s : null
    case 'process': // the steps' text is real: a missing photo goes, the step stays
      return { ...s, steps: s.steps.map((st) => (real(st.image) ? st : { ...st, image: undefined })) }
    case 'beforeAfter':
      return real(s.before) && real(s.after) ? s : null
    case 'vitrines': {
      const vitrines = some(s.vitrines.filter((v) => real(v.image)))
      return vitrines && { ...s, vitrines }
    }
    case 'results': {
      const stats = s.stats.filter((st) => ok(st.value))
      const quotes = s.quotes.filter((q) => ok(q.text)).map((q) => ({ ...q, by: opt(q.by) }))
      return stats.length || quotes.length ? { ...s, stats, quotes, showPlaceholderQuotes: false } : null
    }
    case 'journey': { // a journey needs at least a start and an end
      const steps = s.steps.filter((st) => real(st.image))
      return steps.length >= 2 ? { ...s, steps } : null
    }
    case 'palettes': { // the intro talks about the palettes, so no real palette: no section
      const palettes = some(s.palettes.filter((p) => p.groups.every((g) => g.chips.every(ok))).map((p) => ({ ...p, note: opt(p.note) })))
      return palettes && { ...s, palettes }
    }
    case 'salon': {
      const screens = some(s.screens.filter((sc) => real(sc.image)))
      return screens && { ...s, screens }
    }
    case 'phoneVitrine': // the featured phone is placed by index: all phones or none
      return s.phones.every((p) => real(p.image)) ? s : null
    case 'archive':
      return real(s.aside?.image) ? s : { ...s, aside: undefined }
    case 'portraits': {
      const people = some(s.people.filter((p) => ok(p.name) && ok(p.desc) && real(p.image))
        .map((p) => ({ ...p, back: p.back?.filter((b) => ok(b.text)) })).map((p) => ({ ...p, back: p.back?.length ? p.back : undefined })))
      return people && { ...s, people }
    }
    case 'sketch':
      if (!real(s.sketch) || !real(s.phone)) return null
      return { ...s, link: s.link?.href ? s.link : undefined }
    case 'gauges': {
      const gauges = some(s.gauges.filter((g) => ok(g.value)))
      return gauges && { ...s, gauges }
    }
    case 'scrollFrame':
      return real(s.image) ? s : null
    case 'postcards': {
      const cards = some(s.cards.filter((c) => ok(c.title) && real(c.image)).map((c) => ({ ...c, back: opt(c.back) })))
      return cards && { ...s, cards, note: undefined }
    }
    case 'responsive': // the caption promises desktop and mobile
      return real(s.desktop) && real(s.mobile) ? s : null
    case 'shelf': {
      const phones = some(s.phones.filter((p) => real(p.image)))
      return phones && { ...s, phones }
    }
    case 'badge': { // the persona is real: a missing photo or quote goes, the badge stays
      const quote = opt(s.quote)
      return { ...s, persona: { ...s.persona, photo: real(s.persona.photo) ? s.persona.photo : undefined }, quote, quoteNote: quote ? opt(s.quoteNote) : undefined }
    }
    case 'hmw': { // only the questions and the pins carry content
      const questions = s.questions.filter(ok)
      const pins = s.pins.filter((p) => ok(p.name))
      return questions.length || pins.length ? { ...s, questions, pins, note: opt(s.note), pinsNote: opt(s.pinsNote) } : null
    }
    case 'layers': {
      const layers = s.layers.filter((l) => real(l.image))
      return real(s.flow) && layers.length ? { ...s, layers } : null
    }
    case 'certificate': {
      const questions = s.questions.filter(ok)
      return real(s.certificate) || questions.length ? { ...s, questions, note: questions.length ? opt(s.note) : undefined } : null
    }
  }
}

const cache = new Map<string, CaseStudy>()

/** The case study as shipped: placeholders removed (cached per case). */
export function shipCase(cs: CaseStudy): CaseStudy {
  const hit = cache.get(cs.id)
  if (hit) return hit
  const sections = cs.sections.map(prune).filter((s): s is Section => s !== null)
  const ids = new Set(sections.map((s) => SECTION_ID[s.kind]))
  const plan = cs.plaque?.floorPlan
  const shipped: CaseStudy = {
    ...cs,
    meta: { ...cs.meta, result: opt(cs.meta.result) },
    plaque: cs.plaque && {
      ...cs.plaque,
      floorPlan: plan && { ...plan, rooms: plan.rooms.map((r) => ({ ...r, closed: !ids.has(r.target) })) },
    },
    sections,
  }
  cache.set(cs.id, shipped)
  return shipped
}
