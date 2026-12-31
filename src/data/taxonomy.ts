/**
 * The fixed lists that content properties may use. The schemas in
 * src/content.config.ts and the filters on list pages both read these, so a
 * change here is the only change needed.
 */

export const ABILITIES = [
  'Project management',
  'Information architecture',
  'Content strategy',
  'Process improvement',
] as const

export const PROJECT_TYPES = [
  'Migration',
  'Audit',
  'Standards',
  'Tooling',
  'Process',
  'Localization',
  'AI',
] as const

export const DOCUMENT_TYPES = [
  'How-to',
  'Overview',
  'Integration guide',
  'API reference',
  'Release notes',
  'UX microcopy',
  'Style guide',
  'Template',
  'Training',
] as const

export const AUDIENCES = [
  'End users',
  'Customer admins',
  'Partners',
  'Partner tier A',
  'Partner tier B',
  'Partner tier C',
  'Internal staff',
  'Developers',
  'Writers',
  'SMEs',
] as const

export type Ability = (typeof ABILITIES)[number]
export type ProjectType = (typeof PROJECT_TYPES)[number]
export type DocumentType = (typeof DOCUMENT_TYPES)[number]
export type Audience = (typeof AUDIENCES)[number]
