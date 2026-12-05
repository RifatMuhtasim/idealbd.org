import type { TestResults } from '../../../shared/schemas'
import type { SkillResults } from '../../../shared/skills'
import type { TestSession } from '../state/types'

export const TEST_DURATION_MS = 120_000

/** Per-skill correct count, attempts and average response time. Skipped questions don't count. */
export function scoreSession(test: TestSession, finishedBy: TestResults['finishedBy'], now = Date.now()): TestResults {
  const sums: Record<string, { correct: number; attempts: number; totalMs: number }> = {}
  for (const a of test.answers) {
    const s = (sums[a.skill] ??= { correct: 0, attempts: 0, totalMs: 0 })
    s.attempts += 1
    s.totalMs += a.ms
    if (a.correct) s.correct += 1
  }
  const skills: SkillResults = {}
  for (const [skill, s] of Object.entries(sums)) {
    skills[skill as keyof SkillResults] = {
      correct: s.correct,
      attempts: s.attempts,
      avgMs: Math.round(s.totalMs / s.attempts),
    }
  }
  return {
    skills,
    questionsShown: Math.min(test.questionIds.length, test.answers.length + test.skipped + (finishedBy === 'timeout' ? 1 : 0)),
    answered: test.answers.length,
    durationMs: Math.max(0, Math.min(TEST_DURATION_MS, now - test.startedAt)),
    finishedBy,
  }
}
