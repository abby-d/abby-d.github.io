/**
 * Italic text in square brackets, e.g. `*[Product 2]*`, `_[Product 2]_` or
 * `*\[Product 2\]*`. An italic link, `*[text](url)*`, doesn't match.
 */
const PLACEHOLDER_TEXT = /[*_]\\?\[[^\]\n]+\](?!\()/
const PLACEHOLDER_IMAGE = 'placeholder-proprietary-image.png'

/** Whether a note's Markdown body has placeholder text or the placeholder image. */
export function usesPlaceholders(body = ''): boolean {
  return PLACEHOLDER_TEXT.test(body) || body.includes(PLACEHOLDER_IMAGE)
}
