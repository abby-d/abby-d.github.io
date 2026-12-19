import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineCollection, reference } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'
import { ABILITIES, AUDIENCES, DOCUMENT_TYPES, PROJECT_TYPES } from './data/taxonomy.ts'
import { noteSlug, wikilinkToFileName, wikilinkToId } from './lib/slug.ts'

/** Folder for PDF samples, inside the Obsidian vault. */
export const PDF_DIR = 'src/content/writing/files'

/** Entry IDs of the notes in one collection folder, read fresh on each check. */
const noteIds = (folder: string) =>
  new Set(
    readdirSync(`src/content/${folder}`)
      .filter((file) => /^[^_].*\.md$/i.test(file))
      .map(noteSlug),
  )

/**
 * A link property: a `[[Note name]]` wikilink or entry ID → a reference.
 * Astro's reference() only logs a warning for a missing entry and the build
 * still passes, so the refine() here makes a typo a schema error that stops
 * `astro check`, `astro dev` and `astro build`.
 */
const link = (collection: 'case_studies' | 'writing', folder: string) =>
  z.preprocess(
    wikilinkToId,
    z
      .string()
      .refine((id) => noteIds(folder).has(id), {
        error: (issue) =>
          `no note with the ID "${issue.input}" in src/content/${folder}/ (check the spelling of the link)`,
      })
      .pipe(reference(collection)),
  )

/**
 * Obsidian saves an empty property as `null` (or ''); treat that as left out,
 * so a note made from a template builds before every optional field is filled.
 */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === null || v === '' ? undefined : v), schema.optional())

/** Files starting with `_` are skipped, so notes like `_scratch.md` stay out. */
const notes = (folder: string) =>
  glob({ pattern: '[^_]*.md', base: `./src/content/${folder}` })

const case_studies = defineCollection({
  loader: notes('case-studies'),
  schema: z
    .object({
      title: z.string(),
      summary: z.string().max(240),
      company: optional(z.string()),
      year: z.number().int().min(1990).max(2100),
      featured: z.boolean().default(false),
      /** Drafts show in the dev server only. */
      draft: z.boolean().default(false),
      primary_ability: z.enum(ABILITIES),
      also_shows: z.preprocess((v) => v ?? [], z.array(z.enum(ABILITIES))),
      project_type: z.array(z.enum(PROJECT_TYPES)).min(1),
      /** Writing samples, as `[[Note name]]` wikilinks or entry IDs. */
      related: z.preprocess(
        (v) => v ?? [],
        z.array(link('writing', 'writing')),
      ),
    })
    .refine((d) => !d.also_shows.includes(d.primary_ability), {
      message: 'also_shows should not repeat primary_ability',
      path: ['also_shows'],
    }),
})

const writing = defineCollection({
  loader: notes('writing'),
  schema: z
    .object({
      title: z.string(),
      summary: z.string().max(240),
      featured: z.boolean().default(false),
      /** Drafts show in the dev server only. */
      draft: z.boolean().default(false),
      document_type: z.array(z.enum(DOCUMENT_TYPES)).min(1),
      audience: z.array(z.enum(AUDIENCES)).min(1),
      year: optional(z.number().int().min(1990).max(2100)),
      /** Required once the sample is published (see the refine() below). */
      problem_solved: optional(z.string()),
      /** Obsidian saves an empty list as `[]` or null, and a blank item as null. */
      constraints: optional(
        z.preprocess(
          (v) => (Array.isArray(v) ? v.filter((item) => item !== null && item !== '') : v),
          z.array(z.string()),
        ),
      ),
      what_to_notice: optional(z.string()),
      /** A case study, as a `[[Note name]]` wikilink or entry ID. */
      related_case_study: optional(link('case_studies', 'case-studies')),
      /** A PDF in src/content/writing/files/, as `file.pdf` or `[[file.pdf]]`. */
      pdf: optional(
        z.preprocess(
          wikilinkToFileName,
          z
            .string()
            .regex(/\.pdf$/i, 'pdf must name a .pdf file')
            .refine((name) => existsSync(resolve(PDF_DIR, name)), {
              message: `pdf file not found in ${PDF_DIR}/`,
            }),
        ),
      ),
    })
    .refine((d) => d.draft || Boolean(d.problem_solved), {
      message: 'problem_solved is required when draft is false (add it, or set draft: true)',
      path: ['problem_solved'],
    }),
})

export const collections = { case_studies, writing }
