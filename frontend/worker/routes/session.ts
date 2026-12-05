import { Hono } from 'hono'
import { sessionRequestSchema } from '../../shared/schemas'
import { nowIso } from '../db'
import type { AppEnv } from '../env'
import { HttpError, jsonLimit, readJson } from '../http'
import { ipHash } from '../services/ip'
import { consume } from '../services/rateLimit'

export const SESSIONS_PER_HOUR = 20

export const session = new Hono<AppEnv>()

/** POST /api/session: create a draft (or update the caller's own draft) and return its id. */
session.post('/session', jsonLimit, async (c) => {
  const body = await readJson(c, sessionRequestSchema)
  const db = c.env.ADMISSIONS_DB
  const now = nowIso()

  if (body.applicationId) {
    const res = await db
      .prepare(
        `UPDATE applications SET student_name = ?2, class_id = ?3, phone = ?4, language = ?5, updated_at = ?6
         WHERE id = ?1 AND status = 'draft'`,
      )
      .bind(body.applicationId, body.studentName, body.classId, body.phone, body.lang, now)
      .run()
    if (res.meta.changes > 0) return c.json({ applicationId: body.applicationId })
  }

  const ip = await ipHash(c)
  if (!(await consume(db, `session:${ip}`, SESSIONS_PER_HOUR, 3600))) {
    throw new HttpError(429, 'rate_limited', 'Too many new applications from this network. Please try again later.')
  }

  const id = crypto.randomUUID()
  await db
    .prepare(
      `INSERT INTO applications (id, created_at, updated_at, status, student_name, class_id, phone, language, user_agent, ip_hash)
       VALUES (?1, ?2, ?2, 'draft', ?3, ?4, ?5, ?6, ?7, ?8)`,
    )
    .bind(id, now, body.studentName, body.classId, body.phone, body.lang, (c.req.header('user-agent') ?? '').slice(0, 300), ip)
    .run()
  c.get('log').info('session_created', { classId: body.classId, lang: body.lang })
  return c.json({ applicationId: id }, 201)
})
