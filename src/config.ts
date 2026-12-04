/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Placeholders for now; replace them before publishing.
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Abby Dong',
  description:
    'Technical writing & knowledge management portfolio: writing samples and case studies in project management, information architecture, content strategy, and process improvement.',
  /** Default author in structured data. */
  author: 'Abby Dong',
  jobTitle: 'Technical Writer',
  /** Letter in the header badge. */
  monogram: 'A',
  /** Letters on generated share images. */
  ogMonogram: 'AD',
  lang: 'en',
  /** Footer copyright line, after the © sign. */
  copyright: 'Abby Dong',
  /** Image under public/, shown on the 404 page and the home intro. Leave empty ('') to hide it. */
  portrait: '',
}

export const LINKS = {
  email: 'mailto:abby.dong.km@icloud.com',
  linkedin: 'https://www.linkedin.com/in/abby-dong',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [{ label: 'LinkedIn', href: LINKS.linkedin }]

/** Header links. Filled from the home entry points in step 4. */
export const NAV: { label: string; href: string }[] = []

/** Titles and descriptions for pages that aren't content entries. */
export const PAGES = {} as Record<string, { title: string; description: string }>
