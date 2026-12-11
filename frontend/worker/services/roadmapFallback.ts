import type { ClassId } from '../../shared/classes'
import type { Lang } from '../../shared/i18n'
import { buildTemplateRoadmap } from '../../shared/roadmapTemplate'
import { roadmapSchema, type Roadmap, type RoadmapSource } from '../../shared/schemas'
import { summarizeSkills, type SkillResults } from '../../shared/skills'
import { CLASS_PROMPT } from '../config/classes'
import { errorCode, type Logger } from '../log'
import { generateRoadmapAI, type RoadmapPromptInput } from './openai'

export const AI_TIMEOUT_MS = 20_000

const SKILL_WORDS = {
  math: 'numbers and maths',
  language: 'language and reading',
  logic: 'logic and puzzles',
  memory: 'memory',
  science: 'science and nature',
  generalKnowledge: 'general knowledge',
  colorsShapes: 'colours and shapes',
} as const

export type ResolveRoadmapInput = {
  env: Env
  log: Logger
  classId: ClassId
  firstName: string
  results: SkillResults
  lang: Lang
  allowAI: boolean
  onAttemptStart?: () => Promise<void>
  aiGenerator?: (env: Env, input: RoadmapPromptInput, signal: AbortSignal) => Promise<Roadmap>
}

export type ResolveRoadmapResult = {
  roadmap: Roadmap
  source: RoadmapSource
}

/**
 * Generates a personalized AI roadmap when available and valid; automatically falls back
 * to the student's class-specific predefined roadmap on any AI error, timeout, or invalid output.
 */
export async function resolveRoadmap({
  env,
  log,
  classId,
  firstName,
  results,
  lang,
  allowAI,
  onAttemptStart,
  aiGenerator = generateRoadmapAI,
}: ResolveRoadmapInput): Promise<ResolveRoadmapResult> {
  if (env.OPENAI_API_KEY && allowAI) {
    await onAttemptStart?.()
    const { strong, grow } = summarizeSkills(results)
    const started = Date.now()
    try {
      const candidate = await aiGenerator(
        env,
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
      const validated = roadmapSchema.safeParse(candidate)
      if (validated.success) {
        log.info('roadmap_ai_ok', { ms: Date.now() - started, classId })
        return { roadmap: validated.data, source: 'ai' }
      }
      log.warn('roadmap_ai_invalid', { code: 'schema_mismatch', ms: Date.now() - started, classId })
    } catch (err) {
      log.warn('roadmap_ai_failed', { code: errorCode(err), ms: Date.now() - started, classId })
    }
  }

  return {
    roadmap: buildTemplateRoadmap({ classId, firstName, results, lang }),
    source: 'template',
  }
}

