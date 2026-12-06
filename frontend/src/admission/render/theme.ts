import type { Lang } from '../../../shared/i18n'

/** Same palette as index.css. */
export const C = {
  sun: '#ffc93c',
  coral: '#ff6b6b',
  sky: '#4cc9f0',
  leaf: '#52b788',
  brand: '#8a8b9c',
  brandDark: '#66677a',
  ink: '#1f2a44',
  cream: '#fffaf0',
  white: '#ffffff',
} as const

export const ACCENTS = [C.sun, C.coral, C.sky, C.leaf, C.brand]

/** Font stacks that cover both scripts, with the current language's font first. */
export function fonts(lang: Lang) {
  return lang === 'bn'
    ? { display: '"Baloo Da 2", "Baloo 2", sans-serif', body: '"Hind Siliguri", "Nunito", sans-serif' }
    : { display: '"Baloo 2", "Baloo Da 2", sans-serif', body: '"Nunito", "Hind Siliguri", sans-serif' }
}

export type Fonts = ReturnType<typeof fonts>
