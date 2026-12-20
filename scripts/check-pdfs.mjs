/**
 * Lists the metadata in every PDF sample so you can confirm it holds no work
 * details: author, company, title, software, and file paths. Run it with
 * `npm run check:pdfs` before committing a PDF. Uses only Node built-ins.
 *
 * It reads the document info (Title, Author, Subject, Keywords, Creator,
 * Producer), the XMP metadata block, and any text that looks like a file path
 * or an email address, including inside compressed streams.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { inflateSync } from 'node:zlib'

const DIR = 'src/content/writing/files'
const INFO_KEYS = ['Title', 'Author', 'Subject', 'Keywords', 'Creator', 'Producer', 'Company', 'SourceModified']
const SUSPICIOUS = [
  /\/Users\/[^\s)<>]+/g, // macOS paths
  /[A-Z]:\\[^\s)<>]+/g, // Windows paths
  /\\\\[\w.-]+\\[^\s)<>]+/g, // network shares
  /file:\/\/[^\s)<>"]+/g,
  /[\w.+-]+@[\w-]+\.[\w.]+/g, // email addresses
]

/** Raw bytes plus every Flate-compressed stream, inflated, as one string. */
function readAllText(bytes) {
  const raw = bytes.toString('latin1')
  const parts = [raw]
  const streams = /stream\r?\n/g
  let match
  while ((match = streams.exec(raw))) {
    const start = match.index + match[0].length
    const end = raw.indexOf('endstream', start)
    if (end < 0) break
    try {
      parts.push(inflateSync(bytes.subarray(start, end)).toString('latin1'))
    } catch {
      // Not a Flate stream (images, fonts); skip it.
    }
  }
  return parts.join('\n')
}

/** Decodes a PDF literal "(…)" or hex "<FEFF…>" string. */
function decode(value) {
  if (value.startsWith('<')) {
    const hex = value.slice(1, -1).replace(/\s/g, '')
    const buf = Buffer.from(hex, 'hex')
    return buf[0] === 0xfe && buf[1] === 0xff
      ? buf.subarray(2).swap16().toString('utf16le')
      : buf.toString('latin1')
  }
  return value.slice(1, -1).replace(/\\([()\\])/g, '$1')
}

// Git doesn't keep empty folders, so DIR is missing when there are no PDFs.
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.toLowerCase().endsWith('.pdf')) : []
if (files.length === 0) console.log(`No PDFs in ${DIR}/`)

for (const file of files) {
  const text = readAllText(readFileSync(join(DIR, file)))
  console.log(`\n${join(DIR, file)}`)
  for (const key of INFO_KEYS) {
    const re = new RegExp(`/${key}\\s*(\\((?:\\\\.|[^\\\\)])*\\)|<[0-9A-Fa-f\\s]*>)`, 'g')
    const values = [...new Set([...text.matchAll(re)].map((m) => decode(m[1])))]
    if (values.length) console.log(`  ${key}: ${values.join(' | ')}`)
  }
  const xmp = [...text.matchAll(/<(dc:creator|dc:title|xmp:CreatorTool|pdf:Producer|photoshop:AuthorsPosition|xmpMM:DocumentID)[^>]*>([\s\S]*?)<\/\1>/g)]
  for (const [, tag, body] of xmp)
    console.log(`  XMP ${tag}: ${body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`)
  const flagged = new Set(SUSPICIOUS.flatMap((re) => text.match(re) ?? []))
  if (flagged.size) console.log(`  ⚠ paths or emails: ${[...flagged].join(' | ')}`)
  else console.log('  No file paths or email addresses found.')
}
