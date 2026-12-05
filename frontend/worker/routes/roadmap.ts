import { Hono } from 'hono'
import { buildTemplateRoadmap, firstNameOf } from '../../shared/roadmapTemplate'
import { roadmapRequestSchema, roadmapSchema, type Roadmap, type RoadmapSource } from '../../shared/schemas'
import { summarizeSkills } from '../../shared/skills'
import { CLASS_PROMPT } from '../config/classes'
import { nowIso, requireApplication, storedClassId, storedResults } from '../db'
import type { AppEnv } from '../env'
import { jsonLimit, readJson } from '../http'
import { errorCode } from '../log'
import { generateRoadmapAI } from '../services/openai'

export const MAX_ROADMAP_ATTEMPTS = 3
const AI_TIMEOUT_MS = 20_000

const SKILL_WORDS = {
  math: 'numbers and maths',
  language: 'language and reading',
  logic: 'logic and puzzles',
  memory: 'memory',
  science: 'science and nature',
  generalKnowledge: 'general knowledge',
  colorsShapes: 'colours and shapes',
} as const

export const roadmap = new Hono<AppEnv>()

/**
 * POST /api/roadmap: AI roadmap tailored to the stored results, in the requested language.
 * Class, name and results come from D1 (not the request body). Falls back to the class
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
      return c.json({ roadmap: stored.data, source: (app.roadmap_source ?? 'template') as RoadmapSource, lang })
    }
  }

  const classId = storedClassId(app.class_id)
  const results = storedResults(app.test_results)
  const firstName = firstNameOf(app.student_name)
  const templateInput = { classId, firstName, results, lang }

  let data: Roadmap | null = null
  let source: RoadmapSource = 'template'
  if (c.env.OPENAI_API_KEY && app.roadmap_attempts < MAX_ROADMAP_ATTEMPTS) {
    await db.prepare('UPDATE applications SET roadmap_attempts = roadmap_attempts + 1 WHERE id = ?1').bind(app.id).run()
    const { strong, grow } = summarizeSkills(results)
    const started = Date.now()
    try {
      data = await generateRoadmapAI(
        c.env,
        {
          lang,
          classLabel: CLASS_PROMPT[classId].label,
          age: CLASS_PROMPT[classId].age,
          level: CLASS_PROMPT[classId].level,
          firstName,
          strengths: strong.map((s) => SKILL_WORDS[s]),
          growthAreas: grow.map((s) => SKILL_WORDS[s]),
          results,
        },
        AbortSignal.timeout(AI_TIMEOUT_MS),
      )
      source = 'ai'
      log.info('roadmap_ai_ok', { ms: Date.now() - started, classId })
    } catch (err) {
      log.warn('roadmap_ai_failed', { code: errorCode(err), ms: Date.now() - started })
    }
  }
  data ??= buildTemplateRoadmap(templateInput)

  await db
    .prepare('UPDATE applications SET roadmap = ?2, roadmap_lang = ?3, roadmap_source = ?4, updated_at = ?5 WHERE id = ?1')
    .bind(app.id, JSON.stringify(data), lang, source, nowIso())
    .run()
  return c.json({ roadmap: data, source, lang })
})
