// Slide order, short slide names and paths for the Future Thinkers page and presentation.
import type { Lang } from '../data/content'

/** The order the slides are shown in. Keys match `Deck` in slides.ts (checked there). */
export const SLIDE_ORDER = [
  'cover',
  'overview',
  'problem',
  'solution',
  'evidence',
  'story',
  'system',
  'policy8',
  'policy1',
  'policy2',
  'policy19',
  'policy5',
  'benefits',
  'team',
  'cta',
] as const

export type SlideKey = (typeof SLIDE_ORDER)[number]

export const SLIDE_COUNT = SLIDE_ORDER.length

/** Link to one slide (1-based), as used by `?slide=`. */
export const slideHref = (n: number) => `${PRESENTATION_PATH}?slide=${n}`

/** The web page about the project, and the full-screen presentation that belongs to it. */
export const PAGE_PATH = '/future-thinkers'
export const PRESENTATION_PATH = '/future-thinkers/presentation'

/** 1-based slide number of a slide. */
export const slideNumber = (key: SlideKey) => SLIDE_ORDER.indexOf(key) + 1

/** Short names for the slide menu. Both languages must name every slide. */
export const SLIDE_NAMES: Record<Lang, Record<SlideKey, string>> = {
  en: {
    cover: 'Introduction',
    overview: 'At a glance',
    problem: 'The problem',
    solution: 'Our approach',
    evidence: 'Data and evidence',
    story: 'A day in the life',
    system: 'How it works',
    policy8: 'Real-time feedback',
    policy1: 'Personalised learning',
    policy2: 'Learning through play',
    policy19: 'Creativity and the arts',
    policy5: 'Asking good questions',
    benefits: 'For parents',
    team: 'Our team and principles',
    cta: 'Admission open',
  },
  bn: {
    cover: 'পরিচিতি',
    overview: 'এক নজরে',
    problem: 'সমস্যা',
    solution: 'আমাদের পথ',
    evidence: 'তথ্য ও প্রমাণ',
    story: 'একটি দিনের গল্প',
    system: 'যেভাবে কাজ করে',
    policy8: 'তাৎক্ষণিক ফিডব্যাক',
    policy1: 'ব্যক্তিগত মাপে শেখা',
    policy2: 'খেলার মাধ্যমে শেখা',
    policy19: 'সৃজনশীলতা ও শিল্পকলা',
    policy5: 'ভালো প্রশ্ন করতে শেখা',
    benefits: 'অভিভাবকদের জন্য',
    team: 'আমাদের দল ও নীতি',
    cta: 'ভর্তি চলছে',
  },
}
