export const SKILLS = ['math', 'language', 'logic', 'memory', 'science', 'generalKnowledge', 'colorsShapes'] as const

export type Skill = (typeof SKILLS)[number]

export type SkillStat = {
  /** Answers that matched the expected option. */
  correct: number
  /** Questions answered (skipped questions are not counted). */
  attempts: number
  /** Average time to answer, in milliseconds. */
  avgMs: number
}

export type SkillResults = Partial<Record<Skill, SkillStat>>

/** Smoothed accuracy so one lucky answer doesn't outrank a solid 3 of 4. */
function score(stat: SkillStat): number {
  return (stat.correct + 1) / (stat.attempts + 2)
}

/** Skills that were tried at least once, strongest first. */
export function rankSkills(results: SkillResults): Skill[] {
  return SKILLS.filter((s) => (results[s]?.attempts ?? 0) > 0).sort((a, b) => {
    const sa = results[a]
    const sb = results[b]
    if (!sa || !sb) return 0
    return score(sb) - score(sa) || sb.attempts - sa.attempts
  })
}

export type SkillSummary = {
  /** Up to 2 skills the child did well in. */
  strong: Skill[]
  /** Up to 2 skills to focus on gently. */
  grow: Skill[]
}

/** Splits tried skills into strengths and growth areas. Never labels the child. */
export function summarizeSkills(results: SkillResults): SkillSummary {
  const ranked = rankSkills(results)
  const accuracy = (s: Skill) => {
    const st = results[s]
    return st && st.attempts > 0 ? st.correct / st.attempts : 0
  }
  const strong = ranked.filter((s) => accuracy(s) >= 0.5).slice(0, 2)
  const grow = ranked
    .slice()
    .reverse()
    .filter((s) => !strong.includes(s) && accuracy(s) < 1)
    .slice(0, 2)
  return { strong, grow }
}
