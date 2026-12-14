/**
 * Turns Obsidian callouts into boxes the site can style:
 *
 *   > [!info] Optional title, with *inline Markdown*
 *   > Content
 *
 *   → <div class="callout" data-callout="info">
 *       <div class="callout-title"><svg …/><span class="callout-title-inner">…</span></div>
 *       <div class="callout-content">…</div>
 *     </div>
 *
 * `[!type]+` and `[!type]-` fold: they become <details> (open for `+`) with a
 * <summary> title. `faq` always folds and starts closed without a marker.
 * Callouts can be nested. A type without a style still gets a plain box with
 * its title; the [!type] text never shows.
 */
import { icons, type IconName } from '../../packages/ui/icons.ts'

type Node = {
  type: string
  value?: string
  children?: Node[]
  data?: object
}

/** Known types: icon and the title used when the note gives none. */
const TYPES: Record<string, { icon: IconName; title: string; folds?: boolean }> = {
  info: { icon: 'info', title: 'Info' },
  warning: { icon: 'triangle-alert', title: 'Warning' },
  error: { icon: 'octagon-x', title: 'Error' },
  tip: { icon: 'tip', title: 'Tip' },
  'employees-only': { icon: 'info', title: 'Employees only' },
  faq: { icon: 'circle-help', title: 'FAQ', folds: true },
}

const MARKER = /^\[!([\w-]+)\]([+-]?)[ \t]*/

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const svg = (name: IconName, className: string): Node => ({
  type: 'html',
  value: `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`,
})

/** A node that mdast-util-to-hast turns into the given element. */
const element = (tagName: string, className: string, children: Node[]): Node => ({
  type: 'callout-part',
  data: { hName: tagName, hProperties: { className: [className] } },
  children,
})

/** Splits a paragraph's inline nodes at the end of its first line. */
function splitFirstLine(inline: Node[]): [Node[], Node[]] {
  for (let i = 0; i < inline.length; i++) {
    const node = inline[i]
    if (node.type === 'break') return [inline.slice(0, i), inline.slice(i + 1)]
    if (node.type === 'text' && node.value?.includes('\n')) {
      const at = node.value.indexOf('\n')
      const before = node.value.slice(0, at)
      const after = node.value.slice(at + 1)
      return [
        [...inline.slice(0, i), ...(before ? [{ ...node, value: before }] : [])],
        [...(after ? [{ ...node, value: after }] : []), ...inline.slice(i + 1)],
      ]
    }
  }
  return [inline, []]
}

const isBlank = (inline: Node[]) =>
  inline.every((node) => node.type === 'text' && !node.value?.trim())

function toCallout(quote: Node) {
  const first = quote.children?.[0]
  const lead = first?.type === 'paragraph' ? first.children?.[0] : undefined
  const match = lead?.type === 'text' ? MARKER.exec(lead.value ?? '') : null
  if (!first || !lead || !match) return

  const type = match[1].toLowerCase()
  const known = TYPES[type]
  const variant = type.startsWith('variant-')
  const folds = match[2] !== '' || Boolean(known?.folds)
  const open = match[2] === '+'

  lead.value = lead.value!.slice(match[0].length)
  const [titleInline, restInline] = splitFirstLine(first.children!)
  const title = isBlank(titleInline)
    ? [
        {
          type: 'text',
          value: known?.title ?? capitalize((variant ? type.slice('variant-'.length) : type).replace(/-/g, ' ')),
        },
      ]
    : titleInline

  const titleParts: Node[] = []
  if (variant) titleParts.push({ type: 'html', value: '<span class="callout-label">Conditional content | Audience</span>' })
  else if (known) titleParts.push(svg(known.icon, 'callout-icon'))
  titleParts.push(element('span', 'callout-title-inner', title))
  if (folds) titleParts.push(svg('chevron-down', 'callout-fold'))

  const content = [
    ...(isBlank(restInline) ? [] : [{ type: 'paragraph', children: restInline }]),
    ...quote.children!.slice(1),
  ]

  quote.data = {
    hName: folds ? 'details' : 'div',
    hProperties: { className: ['callout'], dataCallout: type, ...(folds && open ? { open: true } : {}) },
  }
  quote.children = [
    element(folds ? 'summary' : 'div', 'callout-title', titleParts),
    ...(content.length ? [element('div', 'callout-content', content)] : []),
  ]
}

export function remarkCallouts() {
  return (tree: Node) => {
    // Children first, so a nested callout is converted before the one around it.
    const visit = (node: Node) => {
      node.children?.forEach(visit)
      if (node.type === 'blockquote') toCallout(node)
    }
    visit(tree)
  }
}
