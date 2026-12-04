/** Turns collection entries into ItemCard props and URLs. */
import type { CaseStudy, WritingSample } from './content.ts'

export const caseStudyHref = (entry: CaseStudy) => `/case-studies/${entry.id}/`
export const writingHref = (entry: WritingSample) => `/writing/${entry.id}/`

export function caseStudyCard(entry: CaseStudy) {
  const { title, summary, company, year, primary_ability, also_shows, project_type, featured, draft } = entry.data
  return {
    href: caseStudyHref(entry),
    title,
    summary,
    eyebrow: `${company} · ${year}`,
    tags: project_type,
    featured,
    draft,
    // On an ability page, "Also shows" means any other ability the case study
    // demonstrates, including its primary one when that isn't the page's.
    filters: { also_shows: [primary_ability, ...also_shows], project_type },
  }
}

export function writingCard(entry: WritingSample) {
  const { title, summary, genre, audience, featured, draft, pdf } = entry.data
  return {
    href: writingHref(entry),
    title,
    summary,
    eyebrow: pdf ? `${audience} · PDF` : audience,
    tags: genre,
    featured,
    draft,
    filters: { genre, audience: [audience] },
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
