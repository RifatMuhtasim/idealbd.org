import { Hono } from 'hono'
import type { AppEnv } from '../env'
import { HttpError } from '../http'

const KIND_RE = /^(photos|posters)$/
const FILE_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/

export const media = new Hono<AppEnv>()

/**
 * GET /api/media/:kind/:file streams a photo or poster from the private R2 bucket.
 * The unguessable application id in the file name is what grants access.
 * Same-origin, so the browser can draw it on a canvas and export it.
 */
media.get('/media/:kind/:file', async (c) => {
  const kind = c.req.param('kind')
  const file = c.req.param('file')
  if (!KIND_RE.test(kind) || !FILE_RE.test(file)) throw new HttpError(404, 'not_found', 'Not found')
  const object = await c.env.ADMISSION_MEDIA.get(`${kind}/${file}`)
  if (!object) throw new HttpError(404, 'not_found', 'Not found')
  return new Response(object.body, {
    headers: {
      'Content-Type': object.httpMetadata?.contentType ?? 'application/octet-stream',
      'Content-Length': String(object.size),
      'Cache-Control': 'private, max-age=3600',
      ETag: object.httpEtag,
      'Content-Security-Policy': "default-src 'none'",
      'Cross-Origin-Resource-Policy': 'same-origin',
    },
  })
})
