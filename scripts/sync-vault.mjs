/**
 * Copies finished notes from the Obsidian vault into src/content/. The vault
 * is the source: edit notes there, never the repo copy. Runs before
 * `npm run dev` and `npm run build`, and on its own with `npm run sync`.
 *
 *   npm run sync                 copy, update, and remove synced files
 *   npm run sync -- --dry-run    print what would happen, change nothing
 *   npm run sync -- --force      also overwrite or remove files edited in the
 *                                repo, and overwrite files sync didn't write
 *
 * Which notes: `writing/*.md` and `case-studies/*.md` in the vault whose
 * properties include `repo: true`. Names starting with `_` and names ending in
 * ` - original` are never synced. `TO DO/`, `resources/`, `_templates/` and
 * `.obsidian/` are never read. A trailing ` - shareable` is dropped from the
 * file name, and links to the old name are rewritten.
 *
 * The copy has Obsidian comments (`%%…%%`) and the `repo` and `company`
 * properties removed.
 * A note that still has `==highlight==` marks, or an unclosed `%%`, is blocked.
 * Local images the note links to, and a writing sample's `pdf`, are copied too.
 *
 * `.vault-sync.json` (git-ignored) records a hash of each file as written, so
 * the script never overwrites or removes a file that was edited in the repo
 * or that it didn't write (unless `--force`, which still never removes a file
 * it didn't write).
 *
 * The vault is `~/Obsidian/Abby portfolio`, or `VAULT_DIR`. When it doesn't
 * exist (as in the GitHub Actions deploy), the script prints one line and
 * exits successfully. Only real errors, like an unreadable file, exit with 1.
 * Uses only Node built-ins plus github-slugger, which the site already uses.
 */
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmdirSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { slug } from 'github-slugger'

const args = new Set(process.argv.slice(2))
const DRY = args.has('--dry-run')
const FORCE = args.has('--force')
for (const arg of args)
  if (arg !== '--dry-run' && arg !== '--force') fail(`unknown option ${arg} (use --dry-run or --force)`)

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT = join(ROOT, 'src', 'content')
const RECORD = join(ROOT, '.vault-sync.json')
const VAULT = resolve(
  (process.env.VAULT_DIR || join(homedir(), 'Obsidian', 'Abby portfolio')).replace(/^~(?=$|\/)/, homedir()),
)
/** Vault folders that hold publishable notes; the repo uses the same names. */
const FOLDERS = ['writing', 'case-studies']
const PDF_FOLDER = 'writing/files'
/** Properties that stay in the vault; removed from the repo copy. */
const VAULT_ONLY = ['repo', 'company']

const toPosix = (p) => p.split(sep).join('/')
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')
const lower = (s) => s.toLowerCase()
const noteName = (file) => file.replace(/\.md$/i, '')

function fail(message) {
  console.error(`vault-sync: error: ${message}`)
  process.exit(1)
}

// ---------------------------------------------------------------- output

const counts = { copied: 0, unchanged: 0, skipped: 0, blocked: 0, removed: 0, kept: 0, warning: 0 }
const verb = (word) => (DRY && ['copied', 'removed'].includes(word) ? `would ${word === 'copied' ? 'copy' : 'remove'}` : word)
function report(status, text) {
  counts[status]++
  if (status !== 'unchanged') console.log(`  ${verb(status).padEnd(13)} ${text}`)
}

// ---------------------------------------------------------------- Markdown helpers

/** Splits a note into its front matter (without the `---` lines) and body. */
function splitNote(text) {
  const m = text.match(/^---\r?\n([\s\S]*?\r?\n)?---[ \t]*(?:\r?\n|$)/)
  if (!m) return { head: '', fm: '', body: text }
  return { head: m[0], fm: m[1] ?? '', body: text.slice(m[0].length) }
}

/** The raw value of a top-level property, quotes removed, or ''. */
function property(fm, key) {
  const m = fm.match(new RegExp(`^${key}:[ \\t]*(.*?)[ \\t]*$`, 'm'))
  return m ? m[1].replace(/^(["'])(.*)\1$/, '$2').trim() : ''
}

/** Removes a top-level property and any indented lines that belong to it. */
function removeProperty(head, key) {
  const lines = head.split(/(?<=\n)/)
  const out = []
  for (let i = 0; i < lines.length; i++) {
    if (new RegExp(`^${key}:`).test(lines[i])) {
      while (i + 1 < lines.length && /^([ \t]+\S|[ \t]*-[ \t])/.test(lines[i + 1])) i++
      continue
    }
    out.push(lines[i])
  }
  return out.join('')
}

/**
 * Splits a note body into code (fenced blocks and inline code spans) and
 * text, so comments, highlights and links are only handled outside code.
 * Joining the pieces gives back the body exactly.
 */
function tokenize(body) {
  const tokens = []
  let text = ''
  let fence = null
  let code = ''
  for (const line of body.split(/(?<=\n)/)) {
    if (!fence) {
      const open = line.match(/^[ \t]*(`{3,}|~{3,})/)
      if (open) {
        if (text) tokens.push(...inlineCode(text))
        text = ''
        fence = open[1]
        code = line
      } else text += line
      continue
    }
    code += line
    const close = line.match(/^[ \t]*(`{3,}|~{3,})[ \t]*\r?\n?$/)
    if (close && close[1][0] === fence[0] && close[1].length >= fence.length) {
      tokens.push({ code: true, s: code })
      fence = null
    }
  }
  if (fence) tokens.push({ code: true, s: code })
  if (text) tokens.push(...inlineCode(text))
  return tokens
}

/** Splits text into inline code spans and the rest. Spans don't cross blank lines. */
function inlineCode(text) {
  const tokens = []
  const re = /(`+)((?:(?!\n[ \t]*\n)[\s\S])*?[^`])\1(?!`)/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index > last) tokens.push({ code: false, s: text.slice(last, m.index) })
    tokens.push({ code: true, s: m[0] })
    last = m.index + m[0].length
  }
  if (last < text.length) tokens.push({ code: false, s: text.slice(last) })
  return tokens
}

/**
 * Removes `%%…%%` comments outside code. A comment that fills its lines takes
 * the lines with it. Returns null when a `%%` is never closed, since Obsidian
 * would hide the rest of the note.
 */
function stripComments(body) {
  const MARK = '\u0000'
  let out = ''
  let inComment = false
  for (const token of tokenize(body)) {
    if (token.code) {
      if (!inComment) out += token.s
      continue
    }
    const parts = token.s.split('%%')
    parts.forEach((part, i) => {
      if (i > 0) {
        inComment = !inComment
        if (inComment) out += MARK
      }
      if (!inComment) out += part
    })
  }
  if (inComment) return null
  return out.replace(new RegExp(`^[ \\t]*${MARK}[ \\t${MARK}]*\\r?\\n`, 'gm'), '').replaceAll(MARK, '')
}

/** True if the text has an Obsidian `==highlight==` outside code. */
function hasHighlight(fm, body) {
  const re = /==(?=\S)[^\n]*?\S==/
  return re.test(fm) || tokenize(body).some((t) => !t.code && re.test(t.s))
}

/** ` - shareable` at the end of a note name, any case. */
const SHAREABLE = /[ \t]+-[ \t]+shareable$/i

/** Rewrites `[[X - shareable…]]` wikilinks in properties to `[[X…]]`. */
function fixWikilinks(head) {
  return head.replace(/\[\[([^\]|#]*?)[ \t]+-[ \t]+shareable((?:[#|][^\]]*)?)\]\]/gi, '[[$1$2]]')
}

/** Markdown link or image destinations in text: `](dest)` or `](<dest>)`. */
const DEST = /(\]\(\s*)(<[^>\n]*>|[^)\s]+)/g

/** Rewrites body links to `X - shareable.md` (plain, `%20` or `<…>`) to `X.md`. */
function fixBodyLinks(body) {
  return tokenize(body)
    .map((t) =>
      t.code
        ? t.s
        : t.s.replace(DEST, (all, lead, dest) => {
            const angled = dest.startsWith('<')
            const inner = angled ? dest.slice(1, -1) : dest
            const [path, ...rest] = inner.split('#')
            const fixed = path.replace(/(?:%20|[ \t])+-(?:%20|[ \t])+shareable(\.md)$/i, '$1')
            if (fixed === path) return all
            const out = [fixed, ...rest].join('#')
            return lead + (angled ? `<${out}>` : out)
          }),
    )
    .join('')
}

/** Destinations of Markdown links (`image` true: only `![…](…)`) outside code. */
function linkTargets(body, image) {
  const re = image ? /!\[[^\]\n]*\](\s*)\(\s*(<[^>\n]*>|[^)\s]+)/g : /\]\((\s*)(<[^>\n]*>|[^)\s]+)/g
  const out = []
  for (const t of tokenize(body)) {
    if (t.code) continue
    for (const m of t.s.matchAll(re)) {
      let dest = m[2].startsWith('<') ? m[2].slice(1, -1) : m[2]
      if (/^[a-z][\w+.-]*:/i.test(dest) || dest.startsWith('/') || dest.startsWith('#')) continue
      dest = dest.split('#')[0].split('?')[0]
      try {
        dest = decodeURI(dest)
      } catch {
        // Leave a badly encoded path as written.
      }
      if (dest) out.push(dest)
    }
  }
  return out
}

// ---------------------------------------------------------------- files

function readBytes(path) {
  try {
    return readFileSync(path)
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw new Error(`can't read ${path}: ${error.message}`)
  }
}

/** The name of an entry in dir that matches name in any case, or null. */
function actualName(dir, name) {
  if (!existsSync(dir)) return null
  return readdirSync(dir).find((entry) => lower(entry) === lower(name)) ?? null
}

/** Removes empty folders above a removed file, up to the collection folder. */
function removeEmptyDirs(dir) {
  while (FOLDERS.some((f) => dir.startsWith(join(CONTENT, f) + sep))) {
    if (readdirSync(dir).length > 0) return
    rmdirSync(dir)
    dir = dirname(dir)
  }
}

function loadRecord() {
  const bytes = readBytes(RECORD)
  if (!bytes) return { version: 1, files: {} }
  try {
    const record = JSON.parse(bytes.toString('utf8'))
    return { version: 1, files: record.files ?? {} }
  } catch (error) {
    throw new Error(`${RECORD} isn't valid JSON (${error.message}); fix or delete it`)
  }
}

// ---------------------------------------------------------------- main

function main() {
  if (!existsSync(VAULT) || !statSync(VAULT).isDirectory()) {
    console.log(`vault-sync: no vault at ${VAULT}, skipped`)
    return
  }
  console.log(`vault-sync: ${VAULT}${DRY ? ' (dry run)' : ''}`)

  const record = loadRecord()
  const recordKey = new Map(Object.keys(record.files).map((k) => [lower(k), k]))
  const recorded = (rel) => record.files[recordKey.get(lower(rel))]

  // 1. Find the notes to sync.
  const candidates = []
  let notRepo = 0
  for (const folder of FOLDERS) {
    const dir = join(VAULT, folder)
    if (!existsSync(dir)) continue
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isFile() || !/\.md$/i.test(entry.name) || entry.name.startsWith('_')) continue
      const source = `${folder}/${entry.name}`
      const text = readBytes(join(dir, entry.name)).toString('utf8')
      const { fm } = splitNote(text)
      if (!/^repo:[ \t]*["']?true["']?[ \t]*$/im.test(fm)) {
        notRepo++
        continue
      }
      if (/[ \t]+-[ \t]+original$/i.test(noteName(entry.name))) {
        report('warning', `${source}: ends in "- original", not synced even with repo: true`)
        continue
      }
      const target = `${folder}/${noteName(entry.name).replace(SHAREABLE, '')}.md`
      candidates.push({ source, target, text })
    }
  }

  // Two notes that would write the same file: sync neither.
  const byTarget = Map.groupBy(candidates, (n) => lower(n.target))
  const held = new Set() // vault notes whose earlier copies stay as they are
  const notes = []
  for (const group of byTarget.values()) {
    if (group.length === 1) notes.push(group[0])
    else {
      for (const n of group) held.add(n.source)
      report('skipped', `${group.map((n) => n.source).join(' and ')}: both would be ${group[0].target}`)
    }
  }

  // 2. Clean each note and collect the files it uses.
  /** rel path in src/content → { bytes, sources, kind } */
  const desired = new Map()
  const want = (rel, bytes, source, kind) => {
    const key = lower(rel)
    if (desired.has(key)) desired.get(key).sources.push(source)
    else desired.set(key, { rel, bytes, sources: [source], kind })
  }

  for (const note of notes) {
    const { head, body } = splitNote(note.text)
    const cleanBody = stripComments(body)
    let reason = null
    if (cleanBody === null) reason = 'unclosed %% comment'
    else if (hasHighlight(splitNote(note.text).fm, cleanBody)) reason = 'has ==highlights=='
    if (reason) {
      report('blocked', `${note.source}: ${reason}`)
      held.add(note.source)
      for (const [rel, file] of Object.entries(record.files))
        if (file.kind === 'note' && file.sources.includes(note.source) && existsSync(join(CONTENT, rel)))
          report('kept', `${rel}: earlier copy kept, may be out of date`)
      continue
    }

    const text = fixWikilinks(VAULT_ONLY.reduce(removeProperty, head)) + fixBodyLinks(cleanBody)
    note.clean = text
    want(note.target, Buffer.from(text, 'utf8'), note.source, 'note')

    // Images, relative to the note, kept at the same relative path.
    const noteDir = dirname(join(VAULT, note.source))
    for (const link of new Set(linkTargets(cleanBody, true))) {
      const abs = resolve(noteDir, link)
      const rel = toPosix(relative(VAULT, abs))
      if (rel.startsWith('..') || !FOLDERS.includes(rel.split('/')[0]) || /\.md$/i.test(rel)) {
        report('warning', `${note.source}: image "${link}" is outside writing/ and case-studies/, not copied`)
        continue
      }
      const bytes = readBytes(abs)
      if (!bytes) report('warning', `${note.source}: image "${link}" not found in the vault`)
      else want(rel, bytes, note.source, 'asset')
    }

    // A writing sample's PDF, from writing/files/.
    if (note.source.startsWith('writing/')) {
      const raw = property(splitNote(text).fm, 'pdf')
      const name = raw.replace(/^\[\[/, '').replace(/\]\]$/, '').split('|')[0].split('/').pop().trim()
      if (name) {
        const bytes = readBytes(join(VAULT, PDF_FOLDER, name))
        if (!bytes) report('warning', `${note.source}: pdf "${name}" not found in the vault's ${PDF_FOLDER}/`)
        else want(`${PDF_FOLDER}/${name}`, bytes, note.source, 'asset')
      }
    }
  }

  // 3. Write. Files sync didn't write, or that were edited in the repo, are left alone.
  const next = {} // the new record
  const keep = (rel) => {
    const key = recordKey.get(lower(rel))
    if (key) next[key] = record.files[key]
  }
  let pdfCopied = false

  for (const { rel, bytes, sources, kind } of desired.values()) {
    const path = join(CONTENT, rel)
    const onDisk = actualName(dirname(path), rel.split('/').pop())
    const current = onDisk ? readBytes(join(dirname(path), onDisk)) : null
    const newHash = hash(bytes)
    const rec = recorded(rel)
    // A blocked note still uses the files its earlier copy links to.
    for (const s of rec?.sources ?? []) if (held.has(s) && !sources.includes(s)) sources.push(s)
    const entry = { hash: newHash, kind, sources }

    if (current && hash(current) === newHash && onDisk === rel.split('/').pop()) {
      if (rec || FORCE) {
        next[rel] = entry
        report('unchanged', rel)
      } else report('skipped', `${rel}: exists but sync didn't write it (--force to take it over)`)
      continue
    }
    if (current && !rec && !FORCE) {
      report('skipped', `${rel}: exists but sync didn't write it (--force to overwrite)`)
      continue
    }
    if (current && rec && rec.hash !== hash(current) && !FORCE) {
      report('skipped', `${rel}: edited in the repo since the last sync (--force to overwrite)`)
      keep(rel)
      continue
    }
    if (!DRY) {
      mkdirSync(dirname(path), { recursive: true })
      if (onDisk && onDisk !== rel.split('/').pop()) renameSync(join(dirname(path), onDisk), path)
      writeFileSync(path, bytes)
    }
    next[rel] = entry
    report('copied', kind === 'note' ? `${rel}  (from ${sources[0]})` : rel)
    if (rel.startsWith(`${PDF_FOLDER}/`)) pdfCopied = true
  }

  // 4. Remove what sync wrote earlier that no synced note uses now.
  for (const [rel, file] of Object.entries(record.files)) {
    if (desired.has(lower(rel))) continue
    if (file.sources.some((s) => held.has(s))) {
      next[rel] = file
      continue
    }
    const path = join(CONTENT, rel)
    const current = readBytes(path)
    if (!current) continue
    if (hash(current) !== file.hash && !FORCE) {
      report('skipped', `${rel}: no longer synced but edited in the repo, not removed (--force to remove)`)
      next[rel] = file
      continue
    }
    if (!DRY) {
      unlinkSync(path)
      removeEmptyDirs(dirname(path))
    }
    report('removed', rel)
  }

  // 5. Warn about links from synced notes to notes that won't be in the repo,
  //    since those stop `astro check` and the build.
  const repoNotes = new Set()
  for (const folder of FOLDERS) {
    const dir = join(CONTENT, folder)
    if (existsSync(dir))
      for (const f of readdirSync(dir)) if (/\.md$/i.test(f) && !f.startsWith('_')) repoNotes.add(`${folder}/${f}`)
  }
  if (DRY) {
    // Nothing was written, so simulate this run's removals and copies.
    for (const rel of Object.keys(record.files)) if (!next[rel] && /\.md$/i.test(rel)) repoNotes.delete(rel)
    for (const { rel, kind } of desired.values()) if (kind === 'note') repoNotes.add(rel)
  }
  const repoSlugs = new Set([...repoNotes].map((rel) => slug(noteName(rel.split('/').pop()))))
  for (const note of notes) {
    if (!note.clean) continue
    const { fm, body } = splitNote(note.clean)
    for (const m of fm.matchAll(/^(?!pdf:).*$/gm))
      for (const [, inner] of m[0].matchAll(/\[\[([^\]]+)\]\]/g)) {
        const name = inner.split('|')[0].split('#')[0].split('/').pop().trim()
        if (name && !repoSlugs.has(slug(name)))
          report('warning', `${note.target}: property links to "${name}", which isn't in the repo`)
      }
    for (const link of new Set(linkTargets(body, false))) {
      if (!/\.md$/i.test(link)) continue
      const rel = toPosix(relative(CONTENT, resolve(dirname(join(CONTENT, note.target)), link)))
      if (!repoNotes.has(rel)) report('warning', `${note.target}: body links to "${link}", which isn't in the repo`)
    }
  }

  if (!DRY) {
    const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)))
    writeFileSync(`${RECORD}.tmp`, `${JSON.stringify({ version: 1, files: sorted }, null, 2)}\n`)
    renameSync(`${RECORD}.tmp`, RECORD)
  }

  if (pdfCopied) console.log('  reminder      run npm run check:pdfs before committing a PDF')
  const c = counts
  const w = DRY ? 'would be ' : ''
  console.log(
    `vault-sync: ${c.copied} ${w}copied, ${c.unchanged} unchanged, ${c.blocked} blocked, ` +
      `${c.skipped} skipped, ${c.removed} ${w}removed, ${c.warning} warnings ` +
      `(${notRepo} notes without repo: true)`,
  )
}

try {
  main()
} catch (error) {
  fail(error.message)
}
