import type { Lang } from './data/content'

const bnDigits = '০১২৩৪৫৬৭৮৯'

/** Convert Western digits to Bangla digits when the language is Bangla. */
export function formatNumber(value: string | number, lang: Lang): string {
  const s = String(value)
  return lang === 'bn' ? s.replace(/\d/g, (d) => bnDigits[Number(d)]) : s
}
