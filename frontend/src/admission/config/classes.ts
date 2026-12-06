import { Backpack, Blocks, BookOpen, Globe, GraduationCap, Palette, Telescope, type LucideIcon } from 'lucide-react'
import type { ClassId } from '../../../shared/classes'
import type { Content } from '../../data/content'

/** How the activity is presented: picture-only, pictures with short text, or text. */
export type TestMode = 'picture' | 'mixed' | 'text'

export type ClassConfig = {
  id: ClassId
  icon: LucideIcon
  /** Soft tint behind the class icon (the only place the playful palette appears on the public site). */
  tint: string
  /** Typical age in years when joining this class. */
  typicalAge: number
  testMode: TestMode
}

/** The 7 admission classes. Labels (en + bn) are in content.ts → admissionFlow.classes. */
export const CLASSES: readonly ClassConfig[] = [
  { id: 'play', icon: Blocks, tint: 'bg-coral/15', typicalAge: 3, testMode: 'picture' },
  { id: 'nursery', icon: Palette, tint: 'bg-sky/15', typicalAge: 4, testMode: 'picture' },
  { id: 'class1', icon: Backpack, tint: 'bg-leaf/15', typicalAge: 6, testMode: 'mixed' },
  { id: 'class2', icon: BookOpen, tint: 'bg-sun/20', typicalAge: 7, testMode: 'mixed' },
  { id: 'class3', icon: Telescope, tint: 'bg-brand/15', typicalAge: 8, testMode: 'text' },
  { id: 'class4', icon: Globe, tint: 'bg-sky/15', typicalAge: 9, testMode: 'text' },
  { id: 'class5', icon: GraduationCap, tint: 'bg-leaf/15', typicalAge: 10, testMode: 'text' },
]

export function getClassConfig(id: ClassId): ClassConfig {
  return CLASSES.find((c) => c.id === id) ?? CLASSES[0]
}

export function classLabel(t: Content, id: ClassId): string {
  return t.admissionFlow.classes[id].label
}
