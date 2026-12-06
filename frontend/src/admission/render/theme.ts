import type { Lang } from '../../../shared/i18n'

/** Same palette as index.css. */
export const C = {
  sun: '#ffc93c',
  coral: '#ff6b6b',
  sky: '#4cc9f0',
  leaf: '#52b788',
  accent: '#e0a93b',
  brand: '#8a8b9c',
  brandDark: '#5e5f70',
  brand950: '#22232b',
  ink: '#1d1e26',
  surface: '#f6f6f8',
  white: '#ffffff',
} as const

export const ACCENTS = [C.brand, C.accent, C.brandDark, C.leaf, C.sky]

/** Font stacks that cover both scripts, with the current language's font first. */
export function fonts(lang: Lang) {
  return lang === 'bn'
    ? { display: '"Anek Bangla", "Plus Jakarta Sans", sans-serif', body: '"Hind Siliguri", "Inter", sans-serif' }
    : { display: '"Plus Jakarta Sans", "Anek Bangla", sans-serif', body: '"Inter", "Hind Siliguri", sans-serif' }
}

export type Fonts = ReturnType<typeof fonts>
