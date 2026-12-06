import { BookOpen, Brain, Calculator, FlaskConical, Globe, Puzzle, Shapes, type LucideIcon } from 'lucide-react'
import type { Skill } from '../../../shared/skills'

/** Icons for each skill (labels are in content.ts → admissionFlow.skills). */
export const SKILL_ICON: Record<Skill, LucideIcon> = {
  math: Calculator,
  language: BookOpen,
  logic: Puzzle,
  memory: Brain,
  science: FlaskConical,
  generalKnowledge: Globe,
  colorsShapes: Shapes,
}
