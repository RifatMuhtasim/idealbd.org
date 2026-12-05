import type { ClassId } from '../../../shared/classes'
import type { Bi, Lang } from '../../../shared/i18n'
import type { Skill } from '../../../shared/skills'

/** One answer button: a big emoji, a short text, a number, or emoji + text. */
export type Option = {
  id: string
  emoji?: string
  text?: Bi
  /** Rendered with Bangla digits in Bangla. */
  num?: number
}

export type Question = {
  id: string
  skill: Skill
  prompt: Bi
  /** Big picture/expression above the answers. ASCII digits become Bangla digits in Bangla. */
  visual?: string | Bi
  /** Short reading passage shown above the question. */
  passage?: Bi
  /** Memory items shown first for a few seconds, then hidden before the question. */
  memorize?: string[]
  /** Same ids in both languages; a per-language list is used for letter/word items. */
  options: Option[] | { en: Option[]; bn: Option[] }
  /** Id of the expected option. Options are shuffled per session. */
  answer: string
}

export type QuestionBank = Record<ClassId, Question[]>

export function optionsFor(q: Question, lang: Lang): Option[] {
  return Array.isArray(q.options) ? q.options : q.options[lang]
}

export function visualFor(q: Question, lang: Lang): string | undefined {
  if (q.visual === undefined) return undefined
  return typeof q.visual === 'string' ? q.visual : q.visual[lang]
}
