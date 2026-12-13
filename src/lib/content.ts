/** Shared queries for the two collections. Pages call these instead of getCollection. */
import { getCollection, type CollectionEntry } from 'astro:content'
import type { Ability } from '../data/taxonomy.ts'

export type CaseStudy = CollectionEntry<'case_studies'>
export type WritingSample = CollectionEntry<'writing'>

/** Drafts show in the dev server only, never in a build. */
const isListed = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !data.draft

/** Featured first, then newest year (case studies only), then title. */
const byFeaturedThenTitle = (a: CaseStudy | WritingSample, b: CaseStudy | WritingSample) =>
  Number(b.data.featured) - Number(a.data.featured) ||
  (a.collection === 'case_studies' && b.collection === 'case_studies' ? b.data.year - a.data.year : 0) ||
  a.data.title.localeCompare(b.data.title)

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return (await getCollection('case_studies', isListed)).sort(byFeaturedThenTitle)
}

export async function getWritingSamples(): Promise<WritingSample[]> {
  return (await getCollection('writing', isListed)).sort(byFeaturedThenTitle)
}

/**
 * Case studies for one ability page: those whose primary_ability matches
 * come first, then those that list it in also_shows.
 */
export async function getCaseStudiesFor(ability: Ability) {
  const all = await getCaseStudies()
  return {
    primary: all.filter((c) => c.data.primary_ability === ability),
    alsoShows: all.filter((c) => c.data.also_shows.includes(ability)),
  }
}

/**
 * Writing samples linked to a case study, from either side: its own `related`
 * list, plus samples whose `related_case_study` points back to it. Drafts are
 * left out of builds, so a link to a draft never shows on the live site.
 */
export async function getRelatedWriting(study: CaseStudy): Promise<WritingSample[]> {
  const samples = await getWritingSamples()
  const ids = new Set(study.data.related.map((ref) => ref.id))
  return samples.filter(
    (s) => ids.has(s.id) || s.data.related_case_study?.id === study.id,
  )
}

/** Case studies linked to a writing sample, from either side. */
export async function getRelatedCaseStudies(sample: WritingSample): Promise<CaseStudy[]> {
  const studies = await getCaseStudies()
  return studies.filter(
    (c) =>
      c.id === sample.data.related_case_study?.id ||
      c.data.related.some((ref) => ref.id === sample.id),
  )
}

/**
 * Every PDF in the files folder, as served URLs. Vite copies each one into the
 * build with a hashed name, keyed here by its source path.
 */
const PDF_URLS = import.meta.glob<string>('/src/content/writing/files/*.pdf', {
  query: '?url',
  import: 'default',
  eager: true,
})

/** The served URL for a sample's `pdf` property, e.g. "style-guide.pdf". */
export function pdfUrl(fileName: string): string {
  const url = PDF_URLS[`/src/content/writing/files/${fileName}`]
  if (!url) throw new Error(`PDF not found: src/content/writing/files/${fileName}`)
  return url
}
