import { Hono } from 'hono'
import { CLASS_IDS } from '../../shared/classes'
import {
  adminAuthRequestSchema,
  applicationIdSchema,
  applicationRequestSchema,
  documentKindSchema,
  type DocumentKind,
} from '../../shared/schemas'
import { nowIso, requireApplication, type ApplicationRow, type ApplicationStatus } from '../db'
import type { AppEnv } from '../env'
import { HttpError, jsonLimit, parseWith, readJson } from '../http'
import { issueAdminToken, requireAdminAuth, verifySharedPassword } from '../services/adminAuth'
import { clientIp, ipHash } from '../services/ip'
import { consume } from '../services/rateLimit'
import { nextReference } from '../services/reference'
import { verifyTurnstile } from '../services/turnstile'

export const applications = new Hono<AppEnv>()

const VALID_STATUSES: readonly ApplicationStatus[] = ['draft', 'tested', 'requested']

const DOC_COLUMNS: Record<DocumentKind, 'doc_nid_key' | 'doc_birth_certificate_key' | 'doc_transfer_certificate_key'> = {
  nid: 'doc_nid_key',
  birthCertificate: 'doc_birth_certificate_key',
  transferCertificate: 'doc_transfer_certificate_key',
}

const DOC_SLUGS: Record<DocumentKind, string> = {
  nid: 'nid-card',
  birthCertificate: 'birth-certificate',
  transferCertificate: 'transfer-certificate',
}

function extFromKey(key: string | null): string {
  if (!key) return 'bin'
  const match = key.match(/\.([a-z0-9]+)$/i)
  return match ? match[1].toLowerCase() : 'bin'
}

function mimeFromExt(ext: string): string {
  switch (ext) {
    case 'pdf':
      return 'application/pdf'
    case 'png':
      return 'image/png'
    case 'webp':
      return 'image/webp'
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg'
    default:
      return 'application/octet-stream'
  }
}

function safeJsonParse<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function safeFileSlug(value: string): string {
  const ascii = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return ascii || 'applicant'
}

function documentMeta(key: string | null) {
  if (!key) return null
  const ext = extFromKey(key)
  return { available: true as const, ext, mime: mimeFromExt(ext) }
}

/**
 * POST /api/applications: final submit. Idempotent: a repeated submit returns the same
 * reference number. Requires a valid Turnstile token.
 */
applications.post('/applications', jsonLimit, async (c) => {
  const body = await readJson(c, applicationRequestSchema)
  const db = c.env.ADMISSIONS_DB
  const log = c.get('log')
  const app = await requireApplication(db, body.applicationId)
  if (app.status === 'requested' && app.reference_no) return c.json({ referenceNo: app.reference_no })
  if (!app.photo_key) throw new HttpError(400, 'no_photo', 'Student photo is required')

  const human = await verifyTurnstile(c.env.TURNSTILE_SECRET_KEY, body.turnstileToken, clientIp(c), body.idempotencyKey)
  if (!human) throw new HttpError(403, 'turnstile_failed', 'The security check failed. Please try again.')

  const referenceNo = await nextReference(db)
  const f = body.form
  const now = nowIso()
  const res = await db
    .prepare(
      `UPDATE applications SET status = 'requested', reference_no = ?2, idempotency_key = ?3,
         date_of_birth = ?4, date_of_birth_text = ?17, gender = ?5, father_name = ?6, mother_name = ?7, applicant = ?8, guardian_relation = ?9,
         address_area = ?10, address_district = ?11, alt_phone = ?12, previous_school = ?13, notes = ?14,
         language = ?15, submitted_at = ?16, updated_at = ?16
       WHERE id = ?1 AND status != 'requested'`,
    )
    .bind(
      app.id,
      referenceNo,
      body.idempotencyKey,
      f.dateOfBirth.iso,
      f.gender,
      f.fatherName,
      f.motherName,
      f.applicant,
      f.applicant === 'other' ? (f.guardianRelation ?? null) : null,
      f.area,
      f.district,
      f.altPhone ?? null,
      f.previousSchool ?? null,
      f.notes ?? null,
      body.lang,
      now,
      f.dateOfBirth.text,
    )
    .run()

  if (!res.meta.changes) {
    // A parallel submit won the race: return its reference.
    const again = await requireApplication(db, app.id)
    if (again.reference_no) return c.json({ referenceNo: again.reference_no })
    throw new HttpError(409, 'conflict', 'The application could not be submitted')
  }
  log.info('application_submitted', { classId: app.class_id })
  return c.json({ referenceNo }, 201)
})

/**
 * POST /api/applications/auth: verify shared admin password and issue a short-lived signed token.
 */
applications.post('/applications/auth', jsonLimit, async (c) => {
  if (!c.env.APPLICATIONS_ADMIN_PASSWORD) {
    throw new HttpError(503, 'unavailable', 'Application management access is not configured')
  }
  const hashedIp = await ipHash(c)
  const allowed = await consume(c.env.ADMISSIONS_DB, `admin_auth:${hashedIp}`, 15, 900)
  if (!allowed) {
    throw new HttpError(429, 'rate_limited', 'Too many login attempts. Please wait a few minutes and try again.')
  }

  const body = await readJson(c, adminAuthRequestSchema)
  const valid = await verifySharedPassword(body.password, c.env.APPLICATIONS_ADMIN_PASSWORD)
  if (!valid) {
    throw new HttpError(401, 'unauthorized', 'Incorrect password. Please try again.')
  }

  const session = await issueAdminToken(c.env)
  c.get('log').info('admin_auth_success')
  return c.json(session)
})

/**
 * GET /api/applications/auth/verify: confirms the caller's Bearer token is still valid.
 */
applications.get('/applications/auth/verify', requireAdminAuth, (c) => {
  return c.json({ ok: true as const, expiresAt: c.get('adminExp') ?? 0 })
})

/**
 * GET /api/applications: paginated, searchable, filterable list of applications (latest first).
 */
applications.get('/applications', requireAdminAuth, async (c) => {
  const qRaw = (c.req.query('q') ?? '').trim().slice(0, 80)
  const classIdRaw = (c.req.query('classId') ?? '').trim()
  const statusRaw = (c.req.query('status') ?? '').trim()
  const pageRaw = Number.parseInt(c.req.query('page') ?? '1', 10)
  const pageSizeRaw = Number.parseInt(c.req.query('pageSize') ?? '20', 10)

  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? pageRaw : 1
  const pageSize = Number.isFinite(pageSizeRaw) ? Math.min(Math.max(pageSizeRaw, 1), 100) : 20

  const where: string[] = []
  const params: (string | number)[] = []

  if (classIdRaw && classIdRaw !== 'all') {
    if (!(CLASS_IDS as readonly string[]).includes(classIdRaw)) {
      throw new HttpError(400, 'bad_request', 'Invalid classId filter')
    }
    params.push(classIdRaw)
    where.push(`class_id = ?${params.length}`)
  }

  if (statusRaw && statusRaw !== 'all') {
    if (!(VALID_STATUSES as readonly string[]).includes(statusRaw)) {
      throw new HttpError(400, 'bad_request', 'Invalid status filter')
    }
    params.push(statusRaw)
    where.push(`status = ?${params.length}`)
  }

  if (qRaw) {
    const escaped = qRaw.replace(/[\\%_]/g, '\\$&')
    const like = `%${escaped}%`
    params.push(like)
    const p = `?${params.length}`
    where.push(
      `(student_name LIKE ${p} ESCAPE '\\' OR reference_no LIKE ${p} ESCAPE '\\' OR phone LIKE ${p} ESCAPE '\\' OR father_name LIKE ${p} ESCAPE '\\' OR mother_name LIKE ${p} ESCAPE '\\')`,
    )
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : ''
  const db = c.env.ADMISSIONS_DB

  const countRow = await db
    .prepare(`SELECT COUNT(*) AS total FROM applications ${whereSql}`)
    .bind(...params)
    .first<{ total: number }>()
  const total = Number(countRow?.total ?? 0)
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(page, totalPages)
  const offset = (safePage - 1) * pageSize

  const limitParam = `?${params.length + 1}`
  const offsetParam = `?${params.length + 2}`
  const rowsResult = await db
    .prepare(
      `SELECT id, reference_no, status, student_name, class_id, phone, father_name, mother_name,
              address_area, address_district, photo_key, doc_nid_key, doc_birth_certificate_key,
              doc_transfer_certificate_key, submitted_at, created_at
         FROM applications
         ${whereSql}
         ORDER BY COALESCE(submitted_at, created_at) DESC, created_at DESC
         LIMIT ${limitParam} OFFSET ${offsetParam}`,
    )
    .bind(...params, pageSize, offset)
    .all<ApplicationRow>()

  const items = (rowsResult.results ?? []).map((row) => ({
    id: row.id,
    referenceNo: row.reference_no,
    status: row.status,
    studentName: row.student_name,
    classId: row.class_id,
    phone: row.phone,
    fatherName: row.father_name,
    motherName: row.mother_name,
    addressArea: row.address_area,
    addressDistrict: row.address_district,
    hasPhoto: Boolean(row.photo_key),
    documentCount:
      Number(Boolean(row.doc_nid_key)) +
      Number(Boolean(row.doc_birth_certificate_key)) +
      Number(Boolean(row.doc_transfer_certificate_key)),
    submittedAt: row.submitted_at,
    createdAt: row.created_at,
  }))

  return c.json({
    items,
    total,
    page: safePage,
    pageSize,
    totalPages,
  })
})

/**
 * GET /api/applications/:id: complete profile for one application.
 */
applications.get('/applications/:id', requireAdminAuth, async (c) => {
  const id = parseWith(applicationIdSchema, c.req.param('id'), 'id')
  const row = await requireApplication(c.env.ADMISSIONS_DB, id)

  return c.json({
    id: row.id,
    referenceNo: row.reference_no,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    submittedAt: row.submitted_at,
    language: row.language,
    studentName: row.student_name,
    classId: row.class_id,
    dateOfBirth: row.date_of_birth,
    dateOfBirthText: row.date_of_birth_text,
    gender: row.gender,
    phone: row.phone,
    altPhone: row.alt_phone,
    fatherName: row.father_name,
    motherName: row.mother_name,
    applicant: row.applicant,
    guardianRelation: row.guardian_relation,
    addressArea: row.address_area,
    addressDistrict: row.address_district,
    previousSchool: row.previous_school,
    notes: row.notes,
    hasPhoto: Boolean(row.photo_key),
    photoExt: row.photo_key ? extFromKey(row.photo_key) : null,
    documents: {
      nid: documentMeta(row.doc_nid_key),
      birthCertificate: documentMeta(row.doc_birth_certificate_key),
      transferCertificate: documentMeta(row.doc_transfer_certificate_key),
    },
    testResults: safeJsonParse(row.test_results),
    roadmap: safeJsonParse(row.roadmap),
    roadmapLang: row.roadmap_lang,
    roadmapSource: row.roadmap_source,
    profession: row.profession,
    professionReason: safeJsonParse<{ en?: string; bn?: string }>(row.profession_reason),
  })
})

/**
 * GET /api/applications/:id/photo: stream or download student photograph from private R2.
 */
applications.get('/applications/:id/photo', requireAdminAuth, async (c) => {
  const id = parseWith(applicationIdSchema, c.req.param('id'), 'id')
  const row = await requireApplication(c.env.ADMISSIONS_DB, id)
  if (!row.photo_key) throw new HttpError(404, 'not_found', 'Student photograph not found')

  const object = await c.env.ADMISSION_MEDIA.get(row.photo_key)
  if (!object) throw new HttpError(404, 'not_found', 'Student photograph file is missing from storage')

  const ext = extFromKey(row.photo_key)
  const contentType = object.httpMetadata?.contentType ?? mimeFromExt(ext)
  const download = c.req.query('download') === '1'
  const baseName = safeFileSlug(row.reference_no || row.student_name)
  const filename = `${baseName}-photo.${ext}`

  return new Response(object.body, {
    headers: {
      'Content-Type': contentType,
      'Content-Length': String(object.size),
      'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
      'Content-Security-Policy': "default-src 'none'",
      'X-Content-Type-Options': 'nosniff',
    },
  })
})

/**
 * GET /api/applications/:id/documents/:kind: stream or download an uploaded document from private R2.
 */
applications.get('/applications/:id/documents/:kind', requireAdminAuth, async (c) => {
  const id = parseWith(applicationIdSchema, c.req.param('id'), 'id')
  const kind = parseWith(documentKindSchema, c.req.param('kind'), 'kind')
  const row = await requireApplication(c.env.ADMISSIONS_DB, id)

  const key = row[DOC_COLUMNS[kind]]
  if (!key) throw new HttpError(404, 'not_found', 'Document not found')

  const object = await c.env.ADMISSION_MEDIA.get(key)
  if (!object) throw new HttpError(404, 'not_found', 'Document file is missing from storage')

  const ext = extFromKey(key)
  const contentType = object.httpMetadata?.contentType ?? mimeFromExt(ext)
  const download = c.req.query('download') === '1'
  const baseName = safeFileSlug(row.reference_no || row.student_name)
  const filename = `${baseName}-${DOC_SLUGS[kind]}.${ext}`

  return new Response(object.body, {
    headers: {
      'Content-Type': contentType,
      'Content-Length': String(object.size),
      'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
      'Content-Security-Policy': "default-src 'none'",
      'X-Content-Type-Options': 'nosniff',
    },
  })
})
