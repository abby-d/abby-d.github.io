/** Share images for every page, rendered at build time: /og/{path}.png */
import type { APIRoute, GetStaticPaths } from 'astro'
import { renderOgPng, type OgImage } from '@terrazzo/seo'
import { PAGES, SITE } from '../../config.ts'

export const getStaticPaths = (async () => {
  const page = (path: string, title: string, description: string): OgImage => ({
    path,
    title,
    description,
    eyebrow: SITE.title,
  })

  const images: OgImage[] = [
    page('home', SITE.title, SITE.description),
    ...Object.entries(PAGES).map(([path, { title, description }]) =>
      page(path, title, description),
    ),
    page('404', 'Page not found', 'This page does not exist.'),
  ]

  return images.map((image) => ({
    params: { path: image.path },
    props: { image },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ props, site }) => {
  const png = await renderOgPng(props.image as OgImage, {
    monogram: SITE.ogMonogram,
    host: site?.host ?? '',
  })
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  })
}
