// Which future profession the poster shows. The parent does not choose it: the server picks
// from the child's top skills using this mapping, with a little randomness among the matches.
// Edit labels, attire (used in the image prompt) and the skill mapping here.
import type { Bi } from '../../shared/i18n'
import { rankSkills, type Skill, type SkillResults } from '../../shared/skills'

export const PROFESSIONS = {
  engineer: {
    label: { en: 'Engineer', bn: 'প্রকৌশলী' },
    attire: 'engineer wearing a smart work shirt and a white safety helmet, holding a rolled blueprint',
  },
  scientist: {
    label: { en: 'Scientist', bn: 'বিজ্ঞানী' },
    attire: 'scientist wearing a clean white lab coat and safety glasses, in a bright laboratory',
  },
  doctor: {
    label: { en: 'Doctor', bn: 'ডাক্তার' },
    attire: 'doctor wearing a white coat with a stethoscope around the neck',
  },
  lawyer: {
    label: { en: 'Lawyer', bn: 'আইনজীবী' },
    attire: 'lawyer wearing a formal black suit with a white collar, holding law books',
  },
  teacher: {
    label: { en: 'Teacher', bn: 'শিক্ষক' },
    attire: 'teacher in smart formal clothes standing in front of a colourful classroom board',
  },
  pilot: {
    label: { en: 'Pilot', bn: 'পাইলট' },
    attire: 'airline pilot in a navy uniform with captain epaulettes and a pilot cap',
  },
  armyOfficer: {
    label: { en: 'Army Officer', bn: 'সেনা কর্মকর্তা' },
    attire: 'army officer in a neat ceremonial uniform with a peaked cap, proud and kind',
  },
  architect: {
    label: { en: 'Architect', bn: 'স্থপতি' },
    attire: 'architect in smart casual clothes holding a small building model and drawings',
  },
  artist: {
    label: { en: 'Artist', bn: 'শিল্পী' },
    attire: 'artist in a smart apron holding a paint palette and brush, next to an easel',
  },
} satisfies Record<string, { label: Bi; attire: string }>

export type ProfessionId = keyof typeof PROFESSIONS

export function isProfessionId(v: string | null): v is ProfessionId {
  return v !== null && v in PROFESSIONS
}

/** Skill → matching professions (first is the closest match). */
export const SKILL_PROFESSIONS: Record<Skill, ProfessionId[]> = {
  math: ['engineer', 'scientist'],
  logic: ['engineer', 'scientist'],
  science: ['doctor', 'scientist'],
  language: ['lawyer', 'teacher'],
  memory: ['pilot', 'armyOfficer'],
  generalKnowledge: ['pilot', 'armyOfficer'],
  colorsShapes: ['architect', 'artist'],
}

/** Short phrases used to build the one-line reason. */
const SKILL_PHRASE: Record<Skill, { en: string; bn: string; bnLoc: string }> = {
  math: { en: 'numbers', bn: 'সংখ্যা', bnLoc: 'সংখ্যায়' },
  logic: { en: 'puzzles', bn: 'ধাঁধা', bnLoc: 'ধাঁধায়' },
  science: { en: 'how things work', bn: 'বিজ্ঞান', bnLoc: 'বিজ্ঞানে' },
  language: { en: 'words', bn: 'ভাষা', bnLoc: 'ভাষায়' },
  memory: { en: 'remembering details', bn: 'স্মৃতিশক্তি', bnLoc: 'স্মৃতিশক্তিতে' },
  generalKnowledge: { en: 'the world around us', bn: 'সাধারণ জ্ঞান', bnLoc: 'সাধারণ জ্ঞানে' },
  colorsShapes: { en: 'colours and shapes', bn: 'রং-আকৃতি', bnLoc: 'রং-আকৃতিতে' },
}

function reasonFor(skills: Skill[]): Bi {
  const [a, b] = skills
  if (!a) return { en: 'Curious and full of potential', bn: 'কৌতূহলী আর সম্ভাবনায় ভরা' }
  if (!b) return { en: `Strong with ${SKILL_PHRASE[a].en}`, bn: `${SKILL_PHRASE[a].bnLoc} দারুণ দক্ষ` }
  return {
    en: `Strong with ${SKILL_PHRASE[a].en} and ${SKILL_PHRASE[b].en}`,
    bn: `${SKILL_PHRASE[a].bn} ও ${SKILL_PHRASE[b].bnLoc} দারুণ দক্ষ`,
  }
}

/**
 * Picks a profession from the top 2 skills (the top skill counts double), with light randomness.
 * Children who answered nothing get a random profession and a general, positive reason.
 */
export function pickProfession(results: SkillResults, random = Math.random): { id: ProfessionId; reason: Bi } {
  const top = rankSkills(results).slice(0, 2)
  const weights = new Map<ProfessionId, number>()
  top.forEach((skill, rank) => {
    SKILL_PROFESSIONS[skill].forEach((p, i) => {
      weights.set(p, (weights.get(p) ?? 0) + (rank === 0 ? 2 : 1) * (i === 0 ? 1.5 : 1))
    })
  })
  if (!weights.size) {
    const all = Object.keys(PROFESSIONS) as ProfessionId[]
    return { id: all[Math.floor(random() * all.length)], reason: reasonFor([]) }
  }
  const entries = [...weights.entries()]
  const total = entries.reduce((sum, [, w]) => sum + w, 0)
  let r = random() * total
  for (const [id, w] of entries) {
    r -= w
    if (r <= 0) return { id, reason: reasonFor(top) }
  }
  return { id: entries[0][0], reason: reasonFor(top) }
}

/**
 * The wholesome image-edit prompt for the poster. The child stays the same child, at the same age:
 * only the clothes, props and background change (a little "dress-up" in the profession's outfit).
 */
export function posterPrompt(id: ProfessionId): string {
  const p = PROFESSIONS[id]
  return [
    `Dress up the child in this photo as a little ${p.attire}, in a child-sized outfit that fits them properly.`,
    'This is the same child at the same age as in the photo: do NOT make them older, taller or more grown-up.',
    "Keep the child's real face exactly as it is: same age, same face, facial features, face shape, skin tone, eyes, nose, mouth, expression and hairstyle.",
    'Only change the clothes, the props and the background.',
    'Chest-up portrait, warm happy look, bright clean softly lit background in warm pastel colours, natural photo-realistic finish.',
    'Wholesome, respectful, modest and age-appropriate.',
    'Leave the bottom fifth of the picture calm and uncluttered. No text, no letters, no numbers, no logos, no watermark.',
  ].join(' ')
}
