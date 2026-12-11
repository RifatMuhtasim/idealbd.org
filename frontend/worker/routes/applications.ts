import { Hono } from 'hono'
import { applicationRequestSchema } from '../../shared/schemas'
import { nowIso, requireApplication } from '../db'
import type { AppEnv } from '../env'
import { HttpError, jsonLimit, readJson } from '../http'
import { clientIp } from '../services/ip'
import { nextReference } from '../services/reference'
import { verifyTurnstile } from '../services/turnstile'

export const applications = new Hono<AppEnv>()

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
