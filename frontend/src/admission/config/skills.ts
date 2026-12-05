import type { Skill } from '../../../shared/skills'

/** Icons for each skill (labels are in content.ts → admissionFlow.skills). */
export const SKILL_EMOJI: Record<Skill, string> = {
  math: '🔢',
  language: '📖',
  logic: '🧩',
  memory: '🧠',
  science: '🔬',
  generalKnowledge: '🌍',
  colorsShapes: '🎨',
}
