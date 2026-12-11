/** The 7 classes offered for admission, in order. Labels live in src/data/content.ts. */
export const CLASS_IDS = ['play', 'nursery', 'class1', 'class2', 'class3', 'class4', 'class5'] as const

export type ClassId = (typeof CLASS_IDS)[number]
