/**
 * Site-wide settings: who you are, where to find you, and page copy.
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Abby Dong',
  description:
    'Technical writing & knowledge management portfolio: writing samples and case studies in project management, information architecture, content strategy, and process improvement.',
  /** Default author in structured data. */
  author: 'Abby Dong',
  jobTitle: 'Senior Technical Writer',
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

/**
 * Résumé link in the header. Hidden while `href` is empty, which is on purpose:
 * the Career page is the web résumé. To show the link, use a file under public/
 * (e.g. '/resume.pdf') or a full URL.
 */
export const RESUME = { label: 'Résumé', href: '' }

/** Notice below the header on every page. Leave `text` empty ('') to hide the banner. */
export const BANNER = {
  label: 'Under construction',
  text: "I'm redesigning my site, polishing old samples, and adding new ones. Check back often for new work.",
}

/** Small label above the title on each ability page. */
export const ABILITY_PAGE_LABEL = 'Case studies'

/** Pages that aren't entry points or content entries. The header nav adds these after the entry points. */
export const PAGES = {
  career: {
    title: 'Career',
    href: '/career/',
    description: 'Roles, teams, and the work I did in each.',
  },
}
