import { Hono } from 'hono'
import { resultsRequestSchema } from '../../shared/schemas'
import { nowIso, requireApplication } from '../db'
import type { AppEnv } from '../env'
import { jsonLimit, readJson } from '../http'

export const results = new Hono<AppEnv>()

/** POST /api/results: store the per-skill activity results (status → tested). */
results.post('/results', jsonLimit, async (c) => {
  const body = await readJson(c, resultsRequestSchema)
  const db = c.env.ADMISSIONS_DB
  const app = await requireApplication(db, body.applicationId)
  if (app.status === 'requested') return c.json({ ok: true as const })
  await db
    .prepare(`UPDATE applications SET test_results = ?2, status = 'tested', updated_at = ?3 WHERE id = ?1`)
    .bind(app.id, JSON.stringify(body.results), nowIso())
    .run()
  c.get('log').info('results_saved', { answered: body.results.answered, finishedBy: body.results.finishedBy })
  return c.json({ ok: true as const })
})
