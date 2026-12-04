/** Rehype plugins for blog Markdown. Register them in astro.config.ts. */

type HastNode = {
  type?: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

function collectText(node: HastNode | undefined): string {
  if (!node) return ''
  if (node.type === 'text') return node.value ?? ''
  return node.children?.map(collectText).join('') ?? ''
}

function classList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String)
  if (typeof value === 'string') return value.split(/\s+/)
  return []
}

function languageOf(node: HastNode | undefined): string {
  if (!node?.properties) return ''
  const fromData =
    node.properties.dataLanguage ?? node.properties['data-language']
  if (typeof fromData === 'string') return fromData
  return (
    classList(node.properties.className).find(
      (name) => name === 'mermaid' || name.startsWith('language-'),
    ) ?? ''
  )
    .replace(/^language-/, '')
    .trim()
}

function isMermaidPre(node: HastNode): boolean {
  if (node.tagName !== 'pre') return false
  if (languageOf(node) === 'mermaid') return true
  return (
    languageOf(node.children?.find((c) => c.tagName === 'code')) === 'mermaid'
  )
}

/**
 * Every diagram needs `accTitle:` and `accDescr:` lines, which Mermaid turns
 * into the SVG's <title> and <desc> for screen readers.
 */
function requireDescription(source: string, file: string): void {
  const missing = ['accTitle', 'accDescr'].filter(
    (key) => !new RegExp(`^\\s*${key}\\s*[:{]`, 'm').test(source),
  )
  if (missing.length === 0) return
  const firstLine = source.split('\n').find((line) => line.trim()) ?? ''
  throw new Error(
    `${file}: Mermaid diagram "${firstLine.trim()}" is missing ${missing.join(' and ')}. ` +
      'Add lines like `accTitle: Short name` and `accDescr: One or two sentences on what the diagram shows.`',
  )
}

function toMermaidFigures(node: HastNode, file: string): void {
  if (isMermaidPre(node)) {
    const source = collectText(node).replace(/^\n+|\n+$/g, '')
    requireDescription(source, file)
    node.tagName = 'figure'
    node.properties = { className: ['mermaid-figure'] }
    node.children = [
      {
        type: 'element',
        tagName: 'pre',
        properties: { className: ['mermaid'], dataSource: source },
        children: [],
      },
    ]
    return
  }
  node.children?.forEach((child) => toMermaidFigures(child, file))
}

/**
 * Turns ```mermaid code blocks into `<figure class="mermaid-figure">` with the
 * source in `data-source`, for Mermaid.astro to render in the browser.
 * Exclude `mermaid` from syntax highlighting so the source arrives as text.
 */
export function rehypeMermaidPre() {
  return (tree: HastNode, file: { path?: string }) =>
    toMermaidFigures(
      tree,
      file.path ? file.path.replace(`${process.cwd()}/`, '') : 'Markdown file',
    )
}

function openExternalInNewTab(node: HastNode): void {
  const href = node.properties?.href
  if (
    node.tagName === 'a' &&
    typeof href === 'string' &&
    /^https?:\/\//i.test(href)
  ) {
    const rel = node.properties!.rel
    const existing = Array.isArray(rel)
      ? rel.map(String)
      : typeof rel === 'string'
        ? rel.split(/\s+/)
        : []
    node.properties!.target = '_blank'
    node.properties!.rel = [...new Set([...existing, 'noopener', 'noreferrer'])]
  }
  node.children?.forEach(openExternalInNewTab)
}

/** Opens absolute http(s) links in a new tab; site-relative links stay put. */
export function rehypeLinksNewTab() {
  return (tree: HastNode) => openExternalInNewTab(tree)
}
