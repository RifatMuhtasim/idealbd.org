export const LANGS = ['en', 'bn'] as const
export type Lang = (typeof LANGS)[number]

/** A string in both site languages. */
export type Bi = { en: string; bn: string }
