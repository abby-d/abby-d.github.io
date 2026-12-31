/**
 * Marks placeholder links as inactive. Notes write a link to a page that can't
 * be shared as `[text](#)`, so readers can see where it was cross-linked:
 *
 *   <a href="#">text</a>
 *   → <a role="link" aria-disabled="true" class="inactive-link"
 *        title="This is a placeholder link.">text</a>
 *
 * Without an href, clicking does nothing and the page doesn't jump to the top.
 * Every other link is left alone, including links to a heading (#requirements).
 */
type Node = {
  tagName?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

export function rehypeInactiveLinks() {
  return (tree: Node) => {
    const visit = (node: Node) => {
      if (node.tagName === 'a' && node.properties?.href === '#') {
        const { href, ...rest } = node.properties
        node.properties = {
          ...rest,
          role: 'link',
          ariaDisabled: 'true',
          className: ['inactive-link'],
          title: 'This is a placeholder link.',
        }
      }
      node.children?.forEach(visit)
    }
    visit(tree)
  }
}
