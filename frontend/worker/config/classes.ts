import type { ClassId } from '../../shared/classes'

/** How each class is described to the AI when writing the roadmap. */
export const CLASS_PROMPT: Record<ClassId, { label: string; age: string; level: string }> = {
  play: { label: 'Play group', age: '3–4 years', level: 'pre-primary play-based learning' },
  nursery: { label: 'Nursery', age: '4–5 years', level: 'pre-primary early literacy and numeracy' },
  class1: { label: 'Class 1', age: 'about 6 years', level: 'Bangladesh primary curriculum, Class 1' },
  class2: { label: 'Class 2', age: 'about 7 years', level: 'Bangladesh primary curriculum, Class 2' },
  class3: { label: 'Class 3', age: 'about 8 years', level: 'Bangladesh primary curriculum, Class 3' },
  class4: { label: 'Class 4', age: 'about 9 years', level: 'Bangladesh primary curriculum, Class 4' },
  class5: { label: 'Class 5', age: 'about 10 years', level: 'Bangladesh primary curriculum, Class 5' },
}
