/** The 7 classes offered for admission, in order. Labels live in src/data/content.ts. */
export const CLASS_IDS = ['play', 'nursery', 'class1', 'class2', 'class3', 'class4', 'class5'] as const

export type ClassId = (typeof CLASS_IDS)[number]

/** Groups classes that share a fallback roadmap template. */
export type ClassStage = 'early' | 'lower' | 'upper'

export const CLASS_STAGE: Record<ClassId, ClassStage> = {
  play: 'early',
  nursery: 'early',
  class1: 'lower',
  class2: 'lower',
  class3: 'upper',
  class4: 'upper',
  class5: 'upper',
}
