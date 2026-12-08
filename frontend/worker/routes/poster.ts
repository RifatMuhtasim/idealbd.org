import { Hono } from 'hono'
import { applicationIdSchema, posterRequestSchema, type PosterResponse } from '../../shared/schemas'
import { isProfessionId, pickProfession, PROFESSIONS } from '../config/professions'
import { nowIso, requireApplication, storedBi, storedResults, type ApplicationRow } from '../db'
import type { AppEnv } from '../env'
import { HttpError, jsonLimit, parseWith, readJson } from '../http'
import type { PosterJob } from '../jobs/poster'
import { consume } from '../services/rateLimit'

export const MAX_POSTER_ATTEMPTS = 3
/**
 * A job still "pending" after this long is reported as failed so the parent can retry.
 * Must outlast the OpenAI edit timeout (EDIT_TIMEOUT_MS, 4.5 min) plus queue and upload time.
 */
export const STALE_AFTER_MS = 5.5 * 60_000

export function posterPayload(app: ApplicationRow): PosterResponse {
  const profession = isProfessionId(app.profession)
    ? { id: app.profession, label: PROFESSIONS[app.profession].label }
    : null
  return {
    status: app.poster_status,
    profession,
    reason: storedBi(app.profession_reason),
    attemptsLeft: Math.max(0, MAX_POSTER_ATTEMPTS - app.poster_attempts),
    imageUrl: app.poster_status === 'ready' && app.poster_key ? `/api/media/${app.poster_key}?v=${app.poster_attempts}` : null,
  }
}

async function markFailed(db: D1Database, app: ApplicationRow, code: string): Promise<ApplicationRow> {
  await db
    .prepare(
      `UPDATE applications SET poster_status = 'failed', poster_error = ?2, updated_at = ?3
       WHERE id = ?1 AND poster_attempts = ?4 AND poster_status = 'pending'`,
    )
    .bind(app.id, code, nowIso(), app.poster_attempts)
    .run()
  return requireApplication(db, app.id)
}

async function expireStale(db: D1Database, app: ApplicationRow): Promise<ApplicationRow> {
  if (app.poster_status === 'pending' && app.poster_started_at && Date.now() - app.poster_started_at > STALE_AFTER_MS) {
    return markFailed(db, app, 'timeout')
  }
  return app
}

export const poster = new Hono<AppEnv>()

/**
 * POST /api/poster: picks the profession (once, from the top skills), marks the poster pending,
 * queues the image job and returns immediately. Max 3 attempts per application.
 */
poster.post('/poster', jsonLimit, async (c) => {
  const { applicationId } = await readJson(c, posterRequestSchema)
  const db = c.env.ADMISSIONS_DB
  const log = c.get('log')
  let app = await requireApplication(db, applicationId)
  if (!app.photo_key) throw new HttpError(409, 'no_photo', 'There is no photo for this application')

  app = await expireStale(db, app)
  if (app.poster_status === 'pending' || app.poster_status === 'ready') return c.json(posterPayload(app))
  if (app.poster_attempts >= MAX_POSTER_ATTEMPTS) {
    throw new HttpError(429, 'attempts_exceeded', 'No more poster attempts for this application')
  }

  let profession = app.profession
  let reason = app.profession_reason
  if (!isProfessionId(profession)) {
    const pick = pickProfession(storedResults(app.test_results))
    profession = pick.id
    reason = JSON.stringify(pick.reason)
  }

  if (!c.env.OPENAI_API_KEY) {
    log.warn('poster_not_configured')
    await db
      .prepare(
        `UPDATE applications SET poster_status = 'failed', poster_error = 'not_configured', profession = ?2,
         profession_reason = ?3, updated_at = ?4 WHERE id = ?1`,
      )
      .bind(app.id, profession, reason, nowIso())
      .run()
    return c.json(posterPayload(await requireApplication(db, app.id)))
  }

  const dailyLimit = Number(c.env.POSTER_DAILY_LIMIT) || 300
  if (!(await consume(db, 'poster-day', dailyLimit, 86_400))) {
    throw new HttpError(429, 'rate_limited', 'The poster studio is busy today. Please try again tomorrow.')
  }

  const attempt = app.poster_attempts + 1
  const claimed = await db
    .prepare(
      `UPDATE applications SET poster_status = 'pending', poster_attempts = ?2, poster_started_at = ?3, poster_error = NULL,
       profession = ?4, profession_reason = ?5, updated_at = ?6
       WHERE id = ?1 AND poster_attempts = ?7 AND poster_status IN ('none', 'failed')`,
    )
    .bind(app.id, attempt, Date.now(), profession, reason, nowIso(), app.poster_attempts)
    .run()
  // Another request (double tap) started it first: report that one.
  if (!claimed.meta.changes) return c.json(posterPayload(await requireApplication(db, app.id)))

  try {
    const job: PosterJob = { applicationId: app.id, attempt }
    await c.env.POSTER_QUEUE.send(job)
  } catch {
    const failed = await markFailed(db, await requireApplication(db, app.id), 'queue_error')
    log.error('poster_queue_failed', { attempt })
    return c.json(posterPayload(failed))
  }
  log.info('poster_queued', { attempt, profession })
  return c.json(posterPayload(await requireApplication(db, app.id)), 202)
})

/** GET /api/poster/:id: current status; the image URL once it is ready. Polled every 3 s. */
poster.get('/poster/:id', async (c) => {
  const id = parseWith(applicationIdSchema, c.req.param('id'), 'id')
  const db = c.env.ADMISSIONS_DB
  const app = await expireStale(db, await requireApplication(db, id))
  return c.json(posterPayload(app))
})
