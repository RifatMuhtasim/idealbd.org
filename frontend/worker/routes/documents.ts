import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { applicationIdSchema, documentKindSchema, type DocumentKind } from '../../shared/schemas'
import { nowIso, requireApplication, type ApplicationRow } from '../db'
import type { AppEnv } from '../env'
import { HttpError, jsonError, parseWith } from '../http'
import { sniffImage } from './photo'

const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024
/** Uploads per application across all three documents (replacing counts too). */
const MAX_UPLOADS = 30

/** Fixed column per kind: the only values ever interpolated into SQL. */
const COLUMNS = {
  nid: 'doc_nid_key',
  birthCertificate: 'doc_birth_certificate_key',
  transferCertificate: 'doc_transfer_certificate_key',
} as const satisfies Record<DocumentKind, keyof ApplicationRow>

const FILE_NAMES: Record<DocumentKind, string> = {
  nid: 'nid-card',
  birthCertificate: 'birth-certificate',
  transferCertificate: 'transfer-certificate',
}

/** JPEG, PNG, WebP or PDF, from magic bytes (the browser-sent type is not trusted). */
function sniffDocument(b: Uint8Array): { mime: string; ext: string } | null {
  if (b.length >= 5 && String.fromCharCode(...b.subarray(0, 5)) === '%PDF-') return { mime: 'application/pdf', ext: 'pdf' }
  return sniffImage(b)
}

function assertEditable(app: ApplicationRow) {
  if (app.status === 'requested') throw new HttpError(409, 'conflict', 'The documents can no longer be changed')
}

export const documents = new Hono<AppEnv>()

/**
 * POST /api/document (multipart: applicationId, kind, file). Optional supporting documents.
 * Stored privately in R2; there is deliberately no public URL for them.
 */
documents.post(
  '/document',
  bodyLimit({
    maxSize: MAX_DOCUMENT_BYTES + 64 * 1024,
    onError: (c) => jsonError(c, 413, 'payload_too_large', 'The file must be 5 MB or smaller'),
  }),
  async (c) => {
    let form: FormData
    try {
      form = await c.req.formData()
    } catch {
      throw new HttpError(400, 'bad_request', 'Expected multipart form data')
    }
    const id = parseWith(applicationIdSchema, form.get('applicationId'), 'applicationId')
    const kind = parseWith(documentKindSchema, form.get('kind'), 'kind')
    const file = form.get('file')
    if (!(file instanceof File)) throw new HttpError(400, 'bad_request', 'Missing file')
    if (file.size > MAX_DOCUMENT_BYTES) throw new HttpError(413, 'payload_too_large', 'The file must be 5 MB or smaller')

    const bytes = new Uint8Array(await file.arrayBuffer())
    const type = sniffDocument(bytes)
    if (!type) throw new HttpError(415, 'unsupported_media', 'The file must be a photo (JPEG, PNG, WebP) or a PDF')

    const db = c.env.ADMISSIONS_DB
    const app = await requireApplication(db, id)
    assertEditable(app)
    if (app.doc_uploads >= MAX_UPLOADS) throw new HttpError(429, 'rate_limited', 'Too many uploads')

    const column = COLUMNS[kind]
    const key = `documents/${id}-${FILE_NAMES[kind]}.${type.ext}`
    const old = app[column]
    if (old && old !== key) await c.env.ADMISSION_MEDIA.delete(old)
    await c.env.ADMISSION_MEDIA.put(key, bytes, { httpMetadata: { contentType: type.mime } })
    await db
      .prepare(`UPDATE applications SET ${column} = ?2, doc_uploads = doc_uploads + 1, updated_at = ?3 WHERE id = ?1`)
      .bind(id, key, nowIso())
      .run()
    c.get('log').info('document_uploaded', { kind, bytes: bytes.length, type: type.ext })
    return c.json({ kind, name: `${FILE_NAMES[kind]}.${type.ext}` })
  },
)

/** DELETE /api/document/:id/:kind removes one document until the application is submitted. */
documents.delete('/document/:id/:kind', async (c) => {
  const id = parseWith(applicationIdSchema, c.req.param('id'), 'id')
  const kind = parseWith(documentKindSchema, c.req.param('kind'), 'kind')
  const db = c.env.ADMISSIONS_DB
  const app = await requireApplication(db, id)
  assertEditable(app)
  const column = COLUMNS[kind]
  const old = app[column]
  if (old) await c.env.ADMISSION_MEDIA.delete(old)
  await db.prepare(`UPDATE applications SET ${column} = NULL, updated_at = ?2 WHERE id = ?1`).bind(id, nowIso()).run()
  return c.json({ ok: true as const })
})
