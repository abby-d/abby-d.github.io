/**
 * Rewrites Markdown links between content notes to site URLs, so links that
 * Obsidian writes (with wikilinks turned off) work on the site too:
 *
 *   [the migration](<../case-studies/Docs platform migration.md>)
 *   → /case-studies/docs-platform-migration/
 *
 *   [steps](placeholder-api-quickstart.md#Before%20you%20start)
 *   → /writing/placeholder-api-quickstart/#before-you-start
 *
 * A link to a .md file that doesn't exist, or that isn't in a collection
 * folder, stops the build with the file and link in the message.
 */
import { existsSync } from 'node:fs'
import { basename, dirname, relative, resolve } from 'node:path'
import { slug } from 'github-slugger'
import { noteSlug } from '../lib/slug.ts'

/** Content folder → URL prefix for its entries. */
const ROUTES: Record<string, string> = {
  'src/content/case-studies': '/case-studies/',
  'src/content/writing': '/writing/',
}

type Node = { type: string; url?: string; children?: Node[] }
type File = { path?: string; history?: string[] }

function rewrite(url: string, from: string): string {
  if (/^[a-z][a-z\d+.-]*:/i.test(url) || url.startsWith('/') || url.startsWith('#'))
    return url
  const [rawPath, rawHash] = url.split('#', 2)
  if (!/\.md$/i.test(rawPath)) return url

  const target = resolve(dirname(from), decodeURI(rawPath))
  const folder = relative(process.cwd(), dirname(target)).split('\\').join('/')
  const prefix = ROUTES[folder]
  const where = `${relative(process.cwd(), from)}: link "${url}"`
  if (!prefix) throw new Error(`${where} points outside the case-studies and writing folders`)
  if (!existsSync(target)) throw new Error(`${where} points to a note that doesn't exist`)

  const hash = rawHash ? `#${slug(decodeURIComponent(rawHash))}` : ''
  return `${prefix}${noteSlug(basename(target))}/${hash}`
}

export function remarkMdLinks() {
  return (tree: Node, file: File) => {
    const from = file.path ?? file.history?.[0]
    if (!from) return
    const visit = (node: Node) => {
      if ((node.type === 'link' || node.type === 'definition') && node.url)
        node.url = rewrite(node.url, from)
      node.children?.forEach(visit)
    }
    visit(tree)
  }
}
