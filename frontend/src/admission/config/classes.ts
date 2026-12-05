import type { ClassId } from '../../../shared/classes'
import type { Content } from '../../data/content'

/** How the activity is presented: picture-only, pictures with short text, or text. */
export type TestMode = 'picture' | 'mixed' | 'text'

export type ClassConfig = {
  id: ClassId
  emoji: string
  /** Tailwind background class for the card badge. */
  color: string
  /** Typical age in years when joining this class. */
  typicalAge: number
  testMode: TestMode
}

/** The 7 admission classes. Labels (en + bn) are in content.ts → admissionFlow.classes. */
export const CLASSES: readonly ClassConfig[] = [
  { id: 'play', emoji: '🧸', color: 'bg-coral', typicalAge: 3, testMode: 'picture' },
  { id: 'nursery', emoji: '🎨', color: 'bg-sky', typicalAge: 4, testMode: 'picture' },
  { id: 'class1', emoji: '✏️', color: 'bg-leaf', typicalAge: 6, testMode: 'mixed' },
  { id: 'class2', emoji: '📗', color: 'bg-sun', typicalAge: 7, testMode: 'mixed' },
  { id: 'class3', emoji: '🔭', color: 'bg-grape', typicalAge: 8, testMode: 'text' },
  { id: 'class4', emoji: '🌍', color: 'bg-coral', typicalAge: 9, testMode: 'text' },
  { id: 'class5', emoji: '🚀', color: 'bg-sky', typicalAge: 10, testMode: 'text' },
]

export function getClassConfig(id: ClassId): ClassConfig {
  return CLASSES.find((c) => c.id === id) ?? CLASSES[0]
}

export function classLabel(t: Content, id: ClassId): string {
  return t.admissionFlow.classes[id].label
}
