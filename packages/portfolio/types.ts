export type Link = { label: string; href: string; external?: boolean }

export type Identity = {
  eyebrow: string
  name: string
  statement: string
  primary: Link
  secondary: Link
  location?: Link
  meta?: { label: string; value: string }[]
  /** Image path under public/. Leave empty to show no portrait. */
  portrait?: string
}

export type Featured = {
  name: string
  description: string
  tags: string[]
  caption: string
  href: string
  external?: boolean
}

export type RoleSection = { title: string; items: string[] }

export type Role = {
  company: string
  companyUrl?: string
  title: string
  /** `YYYY` or `YYYY-MM`; the timeline shows the year. */
  start: string
  /** `YYYY` or `YYYY-MM`. Leave out for a current role. */
  end?: string
  type?: string
  summary?: string
  /** Bullets right under the summary. */
  items?: string[]
  sections?: RoleSection[]
  skills?: string[]
  /** Start collapsed instead of open. */
  collapsed?: boolean
}

export type Highlight = {
  title: string
  context: string
  problem: string
  approach: string
  result: string
  stack: string[]
}

