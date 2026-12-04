import { slug } from 'github-slugger'

/**
 * A note name → its entry ID. Astro's glob loader runs each file name through
 * github-slugger's `slug()`, so "Release content process.md" gets the ID
 * `release-content-process`. Using the same function here keeps the two in step.
 */
export function noteSlug(name: string): string {
  return slug(name.replace(/\.md$/i, ''))
}

/**
 * Turns a property value written as an Obsidian wikilink into the target's
 * entry ID. Accepts `[[Note]]`, `[[folder/Note]]`, `[[Note|Label]]`,
 * `[[Note#Heading]]` and plain `Note` or `note-id`. Anything that isn't a
 * string passes through unchanged so the schema reports it.
 */
export function wikilinkToId(value: unknown): unknown {
  if (typeof value !== 'string') return value
  const inner = value.trim().replace(/^\[\[/, '').replace(/\]\]$/, '')
  const target = inner.split('|')[0].split('#')[0].split('/').pop() ?? ''
  return noteSlug(target.trim())
}

/** Like wikilinkToId, but keeps the file name (for `[[file.pdf]]` properties). */
export function wikilinkToFileName(value: unknown): unknown {
  if (typeof value !== 'string') return value
  const inner = value.trim().replace(/^\[\[/, '').replace(/\]\]$/, '')
  return (inner.split('|')[0].split('/').pop() ?? '').trim()
}
