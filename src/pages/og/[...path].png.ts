/** Share images for every page, rendered at build time: /og/{path}.png */
import type { APIRoute, GetStaticPaths } from 'astro'
import { renderOgPng, type OgImage } from '@terrazzo/seo'
import { PAGES, SITE } from '../../config.ts'
import { ENTRY_POINTS } from '../../data/home.ts'
import { getCaseStudies, getWritingSamples } from '../../lib/content.ts'

const path = (href: string) => href.replace(/^\/|\/$/g, '')

export const getStaticPaths = (async () => {
  const images: OgImage[] = [
    { path: 'home', title: SITE.title, description: SITE.description, eyebrow: SITE.jobTitle },
    ...ENTRY_POINTS.map((entry) => ({
      path: path(entry.href),
      title: entry.label,
      description: entry.description,
      eyebrow: SITE.title,
    })),
    ...Object.values(PAGES).map((page) => ({
      path: path(page.href),
      title: page.title,
      description: page.description,
      eyebrow: SITE.title,
    })),
    { path: '404', title: 'Page not found', description: 'This page does not exist.', eyebrow: SITE.title },
  ]
  for (const entry of await getCaseStudies())
    images.push({
      path: `case-studies/${entry.id}`,
      title: entry.data.title,
      description: entry.data.summary,
      eyebrow: `Case study · ${entry.data.primary_ability}`,
    })
  for (const entry of await getWritingSamples())
    images.push({
      path: `writing/${entry.id}`,
      title: entry.data.title,
      description: entry.data.summary,
      eyebrow: `Writing sample · ${entry.data.document_type[0]}`,
    })

  return images.map((image) => ({ params: { path: image.path }, props: { image } }))
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ props, site }) => {
  const png = await renderOgPng(props.image as OgImage, {
    monogram: SITE.ogMonogram,
    host: site?.host ?? '',
  })
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
