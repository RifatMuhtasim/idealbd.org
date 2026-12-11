// Dynamic slide outline derived strictly from slides.ts (single source of truth).
import type { Lang } from '../data/content'
import { deckSlides, type SlideKey } from './slides'

export const PAGE_PATH = '/future-thinkers'
export const PRESENTATION_PATH = '/future-thinkers/presentation'

export const SLIDE_COUNT = deckSlides.en.length
export const SLIDE_ORDER: readonly SlideKey[] = deckSlides.en.map((s) => s.kind)

export type OutlineItem = {
  index: number
  number: number
  kind: SlideKey
  title: string
  menuTitle: string
  eyebrow: string
  href: string
}

/** Link to one slide (1-based), as used by `?slide=`. */
export const slideHref = (n: number) => `${PRESENTATION_PATH}?slide=${n}`

/** 1-based slide number of a slide key. */
export const slideNumber = (key: SlideKey) => SLIDE_ORDER.indexOf(key) + 1

/** Build the ordered outline dynamically from slides.ts for the given language. */
export function getDeckOutline(lang: Lang): OutlineItem[] {
  return deckSlides[lang].map((slide, index) => ({
    index,
    number: index + 1,
    kind: slide.kind,
    title: slide.title,
    menuTitle: slide.menuTitle,
    eyebrow: slide.eyebrow,
    href: slideHref(index + 1),
  }))
}
