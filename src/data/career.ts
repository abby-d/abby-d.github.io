import type { Role } from '@terrazzo/portfolio'

/**
 * PLACEHOLDER roles. Every company and detail below is fictional.
 * Newest first. Roles at the same company are grouped on the Career page.
 */
export const ROLES: Role[] = [
  {
    company: 'Example Company A (fictional)',
    title: 'Senior Technical Writer',
    start: '2023-01',
    type: 'Full-time',
    summary: 'Placeholder summary of the role.',
    sections: [
      {
        title: 'Placeholder area',
        items: ['Placeholder accomplishment.', 'Placeholder accomplishment.'],
      },
    ],
    skills: ['Placeholder skill', 'Placeholder skill'],
  },
  {
    company: 'Example Company A (fictional)',
    title: 'Technical Writer',
    start: '2021-03',
    end: '2022-12',
    type: 'Full-time',
    summary: 'Placeholder summary of an earlier role at the same company.',
  },
  {
    company: 'Example Company B (fictional)',
    title: 'Content Specialist',
    start: '2018-06',
    end: '2021-02',
    type: 'Full-time',
    summary: 'Placeholder summary of the role.',
    collapsed: true,
  },
]
