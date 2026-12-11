import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { applicationIdSchema } from '../../shared/schemas'
import { nowIso, requireApplication } from '../db'
import type { AppEnv } from '../env'
import { HttpError, jsonError, parseWith } from '../http'

const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const MAX_UPLOADS = 10

type ImageType = { mime: string; ext: 'jpg' | 'png' | 'webp' }

/** Detects the real image type from magic bytes (the browser-sent type is not trusted). */
export function sniffImage(b: Uint8Array): ImageType | null {
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg' }
  if (b.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((v, i) => b[i] === v)) {
    return { mime: 'image/png', ext: 'png' }
  }
  const ascii = (from: number, to: number) => String.fromCharCode(...b.subarray(from, to))
  if (b.length >= 12 && ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return { mime: 'image/webp', ext: 'webp' }
  return null
}

export const photo = new Hono<AppEnv>()

/** POST /api/photo (multipart: applicationId, photo). JPEG/PNG/WebP up to 5 MB. */
photo.post(
  '/photo',
  bodyLimit({
    maxSize: MAX_PHOTO_BYTES + 64 * 1024,
    onError: (c) => jsonError(c, 413, 'payload_too_large', 'Photo must be 5 MB or smaller'),
  }),
  async (c) => {
    let form: FormData
    try {
      form = await c.req.formData()
    } catch {
      throw new HttpError(400, 'bad_request', 'Expected multipart form data')
    }
    const id = parseWith(applicationIdSchema, form.get('applicationId'), 'applicationId')
    const file = form.get('photo')
    if (!(file instanceof File)) throw new HttpError(400, 'bad_request', 'Missing photo')
    if (file.size > MAX_PHOTO_BYTES) throw new HttpError(413, 'payload_too_large', 'Photo must be 5 MB or smaller')

    const bytes = new Uint8Array(await file.arrayBuffer())
    const type = sniffImage(bytes)
    if (!type) throw new HttpError(415, 'unsupported_media', 'Photo must be a JPEG, PNG or WebP image')

    const db = c.env.ADMISSIONS_DB
    const app = await requireApplication(db, id)
    if (app.status === 'requested') throw new HttpError(409, 'conflict', 'The photo can no longer be changed')
    if (app.photo_uploads >= MAX_UPLOADS) throw new HttpError(429, 'rate_limited', 'Too many photo uploads')

    const key = `photos/${id}.${type.ext}`
    if (app.photo_key && app.photo_key !== key) await c.env.ADMISSION_MEDIA.delete(app.photo_key)
    await c.env.ADMISSION_MEDIA.put(key, bytes, { httpMetadata: { contentType: type.mime } })
    await db
      .prepare('UPDATE applications SET photo_key = ?2, photo_uploads = photo_uploads + 1, updated_at = ?3 WHERE id = ?1')
      .bind(id, key, nowIso())
      .run()
    c.get('log').info('photo_uploaded', { bytes: bytes.length, type: type.ext })
    return c.json({ photoUrl: `/api/media/${key}` })
  },
)

/** DELETE /api/photo/:id removes the photo until the application is submitted. */
photo.delete('/photo/:id', async (c) => {
  const id = parseWith(applicationIdSchema, c.req.param('id'), 'id')
  const db = c.env.ADMISSIONS_DB
  const app = await requireApplication(db, id)
  if (app.status === 'requested') throw new HttpError(409, 'conflict', 'The photo can no longer be changed')
  if (app.photo_key) await c.env.ADMISSION_MEDIA.delete(app.photo_key)
  await db.prepare('UPDATE applications SET photo_key = NULL, updated_at = ?2 WHERE id = ?1').bind(id, nowIso()).run()
  return c.json({ ok: true as const })
})
