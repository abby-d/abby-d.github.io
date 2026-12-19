/** Turns collection entries into ItemCard props and URLs. */
import { AUDIENCES, type Audience } from '../data/taxonomy.ts'
import type { CaseStudy, WritingSample } from './content.ts'

export const caseStudyHref = (entry: CaseStudy) => `/case-studies/${entry.id}/`
export const writingHref = (entry: WritingSample) => `/writing/${entry.id}/`

export function caseStudyCard(entry: CaseStudy) {
  const { title, summary, company, year, primary_ability, also_shows, project_type, featured, draft } = entry.data
  return {
    href: caseStudyHref(entry),
    title,
    summary,
    eyebrow: [company, year].filter(Boolean).join(' · '),
    tags: project_type,
    featured,
    draft,
    // On an ability page, "Also shows" means any other ability the case study
    // demonstrates, including its primary one when that isn't the page's.
    filters: { also_shows: [primary_ability, ...also_shows], project_type },
  }
}

/** Audiences in AUDIENCES order, so labels read the same however the front matter is ordered. */
export const sortAudiences = (audience: readonly Audience[]) =>
  [...audience].sort((a, b) => AUDIENCES.indexOf(a) - AUDIENCES.indexOf(b))

export function writingCard(entry: WritingSample) {
  const { title, summary, document_type, audience, year, featured, draft, pdf } = entry.data
  const eyebrow = [sortAudiences(audience).join(', '), year, pdf && 'PDF'].filter(Boolean).join(' · ')
  return {
    href: writingHref(entry),
    title,
    summary,
    eyebrow,
    tags: document_type,
    tagsLabel: 'Document type',
    featured,
    draft,
    filters: { document_type, audience },
  }
}

/** Every value used by the given items, per filter key. */
export function presentValues(cards: { filters: Record<string, string[]> }[]) {
  const present: Record<string, Set<string>> = {}
  for (const card of cards)
    for (const [key, values] of Object.entries(card.filters))
      for (const value of values) (present[key] ??= new Set()).add(value)
  return present
}
