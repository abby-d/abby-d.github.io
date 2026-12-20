import type { APIRoute } from 'astro'
import notices from '../../THIRD_PARTY_NOTICES.md?raw'

/** Serves THIRD_PARTY_NOTICES.md as plain text, so the license notices ship with the site. */
export const GET: APIRoute = () =>
  new Response(notices, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
