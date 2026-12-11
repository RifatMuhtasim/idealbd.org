import { Hono } from 'hono'
import { firstNameOf } from '../../shared/roadmapTemplate'
import { roadmapRequestSchema, roadmapSchema, roadmapSourceSchema } from '../../shared/schemas'
import { nowIso, requireApplication, storedClassId, storedResults } from '../db'
import type { AppEnv } from '../env'
import { jsonLimit, readJson } from '../http'
import { resolveRoadmap } from '../services/roadmapFallback'

export const MAX_ROADMAP_ATTEMPTS = 3

export const roadmap = new Hono<AppEnv>()

/**
 * POST /api/roadmap: AI roadmap tailored to the stored results, in the requested language.
 * Class, name and results come from D1 (not the request body). Falls back to the class-specific
 * template on error, timeout (20 s) or after 3 AI attempts, so a roadmap is always returned.
 */
roadmap.post('/roadmap', jsonLimit, async (c) => {
  const { applicationId, lang } = await readJson(c, roadmapRequestSchema)
  const db = c.env.ADMISSIONS_DB
  const log = c.get('log')
  const app = await requireApplication(db, applicationId)

  if (app.roadmap && app.roadmap_lang === lang) {
    let raw: unknown = null
    try {
      raw = JSON.parse(app.roadmap)
    } catch {
      // Unreadable stored value: regenerate below.
    }
    const stored = roadmapSchema.safeParse(raw)
    if (stored.success) {
      const parsedSource = roadmapSourceSchema.safeParse(app.roadmap_source)
      const source = parsedSource.success ? parsedSource.data : 'template'
      return c.json({ roadmap: stored.data, source, lang })
    }
  }

  const classId = storedClassId(app.class_id)
  const results = storedResults(app.test_results)
  const firstName = firstNameOf(app.student_name)

  const { roadmap: data, source } = await resolveRoadmap({
    env: c.env,
    log,
    classId,
    firstName,
    results,
    lang,
    allowAI: app.roadmap_attempts < MAX_ROADMAP_ATTEMPTS,
    onAttemptStart: async () => {
      await db.prepare('UPDATE applications SET roadmap_attempts = roadmap_attempts + 1 WHERE id = ?1').bind(app.id).run()
    },
  })

  await db
    .prepare('UPDATE applications SET roadmap = ?2, roadmap_lang = ?3, roadmap_source = ?4, updated_at = ?5 WHERE id = ?1')
    .bind(app.id, JSON.stringify(data), lang, source, nowIso())
    .run()
  return c.json({ roadmap: data, source, lang })
})
