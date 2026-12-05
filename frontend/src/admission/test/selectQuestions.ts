import type { ClassId } from '../../../shared/classes'
import type { Skill } from '../../../shared/skills'
import { QUESTION_BANK } from './questionBank'
import { optionsFor, type Question } from './types'

/** Questions per session (the spec allows 8–10; the 2-minute timer may end it sooner). */
export const QUESTIONS_PER_SESSION = 10

function shuffle<T>(items: readonly T[]): T[] {
  const a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Picks a random, skill-balanced set: round-robin across skills so every skill in the
 * class bank is represented before any skill gets a second question.
 */
export function selectQuestions(classId: ClassId, count = QUESTIONS_PER_SESSION): Question[] {
  const bySkill = new Map<Skill, Question[]>()
  for (const item of shuffle(QUESTION_BANK[classId])) {
    const list = bySkill.get(item.skill) ?? []
    list.push(item)
    bySkill.set(item.skill, list)
  }
  const queues = shuffle([...bySkill.values()])
  const picked: Question[] = []
  // Avoid two questions about the same reading passage in one session.
  const passages = new Set<string>()
  while (picked.length < count && queues.some((qs) => qs.length > 0)) {
    for (const qs of queues) {
      if (picked.length >= count) break
      let next = qs.shift()
      while (next?.passage && passages.has(next.passage.en)) next = qs.shift()
      if (!next) continue
      if (next.passage) passages.add(next.passage.en)
      picked.push(next)
    }
  }
  return shuffle(picked)
}

/** Builds a new session: question ids plus a fixed shuffled option order for each. */
export function createTestSession(classId: ClassId): { questionIds: string[]; optionOrder: Record<string, string[]> } {
  const questions = selectQuestions(classId)
  const optionOrder: Record<string, string[]> = {}
  for (const item of questions) {
    optionOrder[item.id] = shuffle(optionsFor(item, 'en').map((o) => o.id))
  }
  return { questionIds: questions.map((item) => item.id), optionOrder }
}
