import type { IconName } from '@terrazzo/ui'
import type { Ability } from './taxonomy.ts'

/** The intro at the top of the home page. */
export const INTRO = {
  eyebrow: 'Senior technical writer | Information architect',
  statement:
    "I've spent 10+ years writing and structuring technical content for logistics and telecom software, for customers, partners, and internal teams. I build strategies, standards, structures, and processes that keep documentation and microcopy accurate as products and teams change.",
}

export type EntryPoint = {
  label: string
  href: string
  icon: IconName
  /** One line for the home tile and the page header. */
  description: string
  /** Set for the four ability pages; leave out for Writing. */
  ability?: Ability
}

/**
 * The five sections, in order. This array sets the order of the home tiles
 * and the header nav. The first entry gets the large tile on the home page.
 */
export const ENTRY_POINTS: EntryPoint[] = [
  {
    label: 'Writing',
    href: '/writing/',
    icon: 'text',
    description:
      'Writing samples: how-tos, overviews, style guides, release notes, and more.',
  },
  {
    label: 'Project management',
    href: '/project-management/',
    icon: 'briefcase',
    description: 'Planning and running documentation projects with many teams.',
    ability: 'Project management',
  },
  {
    label: 'Information architecture',
    href: '/information-architecture/',
    icon: 'network',
    description: 'Structuring content so readers can find what they need.',
    ability: 'Information architecture',
  },
  {
    label: 'Content strategy',
    href: '/content-strategy/',
    icon: 'layers',
    description: 'Deciding what content to create, keep, reuse, and retire.',
    ability: 'Content strategy',
  },
  {
    label: 'Process improvement',
    href: '/process-improvement/',
    icon: 'chart',
    description: 'Making documentation and other business processes faster and more consistent to support organizational goals.',
    ability: 'Process improvement',
  },
]

/** The page for one ability. */
export const abilityPage = (ability: Ability) =>
  ENTRY_POINTS.find((entry) => entry.ability === ability)!
