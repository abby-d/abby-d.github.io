import type { Role } from '@terrazzo/portfolio'

/**
 * The wording comes from the Career page note in my Obsidian vault. Make edits
 * there first, then copy them here; this file doesn't sync on its own.
 */

/** Newest first. Roles at the same company are grouped on the Career page. */
export const ROLES: Role[] = [
  {
    company: 'NUWAVE Communications',
    title: 'Knowledge Management Director',
    start: '2026',
    summary:
      'Wrote product documentation and release notes while leading knowledge strategy for documentation and learning and development. Built AI agents that increased documentation throughput by about 60%, with human review for accuracy.',
    items: [
      'Designed the agents to research features, analyze their impact on audiences and existing content, and draft and validate documentation.',
      'Redesigned the documentation style guide and content strategy to work for both human writers and AI agents.',
      'Wrote content governance standards to keep AI responses accurate, which led to fewer incorrect responses and more complete ones.',
      'Grew the team to 5 people, including an instructional designer, and mentored writers through a peer-review model.',
    ],
  },
  {
    company: 'NUWAVE Communications',
    title: 'Content Strategy Director',
    start: '2023',
    end: '2026',
    summary:
      "Refined the company's content strategy and grew the team from 1 to 3 people while continuing to write technical documentation.",
    items: [
      'Led two knowledge base migrations (about 2,900 internal and 400 external articles) and redesigned the hierarchy, taxonomy, labels, and navigation for each. SMEs reported fewer tickets after the external redesign, particularly from partners.',
      'Wrote integration guides, feature overviews, how-to articles, and release notes with engineering and product teams.',
      'Redesigned the release content process with development teams and SMEs, which reduced missed content needs and incomplete release notes.',
      'Automated content tasking in Jira so new development tickets create linked documentation tasks, and writers can plan content early, often before development starts.',
      'Reworked the New Product Introduction process across 11 teams, based on interviews with each one. Teams reported knowing more about product status and their responsibilities.',
    ],
  },
  {
    company: 'NUWAVE Communications',
    title: 'Senior Content Strategist',
    start: '2023',
    end: '2023',
    summary:
      "As the company's sole technical writer, developed its documentation processes and standards from scratch.",
    items: [
      'Wrote integration procedures that let partners and customers self-serve without SME walkthroughs.',
      'Proposed a company-wide content strategy and got COO approval to implement it.',
      "Created the company's first documentation style guide, templates, and reusable content standards so SMEs and future writers could contribute consistently.",
      'Audited 2,900+ outdated articles, aligned them to the new standards, and validated updates with SMEs.',
    ],
  },
  {
    company: 'C.H. Robinson',
    title: 'Senior Technical Writer',
    start: '2019',
    end: '2023',
    summary:
      'Set help content and UI microcopy standards across six external software products.',
    items: [
      'Co-wrote the leadership case for a centralized CMS (Contentful) and helped lead its rollout to 200+ authors.',
      'Designed the Contentful content models and migrated 4,000+ help pages from ServiceNow.',
      'Created tone of voice guidelines and a library of reusable UI messages, used by 200+ product owners, SMEs, and engineers.',
      'Ran usability and A/B tests with the UX team and used the results to improve help content and UI microcopy.',
    ],
  },
  {
    company: 'C.H. Robinson',
    title: 'Technical Writer',
    start: '2016',
    end: '2019',
    summary:
      'Edited and published help articles and release notes, and streamlined publishing for a team of 15.',
    items: [
      'Introduced docs-as-code and trained writers on Git and GitHub, including branching, pull requests, and reviews.',
      'Set HTML and CSS standards for help articles that met WCAG guidelines and improved readability for 10,000 internal users.',
      'Reviewed and edited content from writers and SMEs, and coached SMEs on clarity, concision, and grammar.',
    ],
  },
  {
    company: 'Freelance',
    title: 'Sign Language Interpreter',
    start: '2012',
    end: '2019',
    summary:
      'Interpreted between English and ASL in real time for multiple agencies, adapting for each audience and context.',
  },
]

export type Education = { degree: string; school: string; year: string }

export const EDUCATION: Education[] = [
  {
    degree: 'M.S., Technical Communication & Rhetoric',
    school: 'Metropolitan State University',
    year: '2018',
  },
  {
    degree: 'B.A., English (Writing Emphasis)',
    school: 'Augustana College',
    year: '2012',
  },
  {
    degree: 'B.A., Sign Language Interpreting',
    school: 'Augustana College',
    year: '2012',
  },
]
