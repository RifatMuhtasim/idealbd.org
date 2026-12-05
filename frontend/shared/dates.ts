// Parses a date of birth typed as text. Used by the form (live preview + validation) and the Worker.
// Accepts day-first dates as used in Bangladesh, month names in English or Bangla, and Bangla digits:
//   15/03/2020  15-3-2020  15.03.2020  15 03 2020  15032020  15/03/20  2020-03-15
//   15 March 2020  15th Mar, 2020  March 15, 2020  ১৫/০৩/২০২০  ১৫ মার্চ ২০২০

const BN_DIGITS = '০১২৩৪৫৬৭৮৯'

const MONTHS: Record<string, number> = {}
const MONTH_NAMES: [number, string[]][] = [
  [1, ['january', 'jan', 'জানুয়ারি', 'জানুয়ারী']],
  [2, ['february', 'feb', 'ফেব্রুয়ারি', 'ফেব্রুয়ারী']],
  [3, ['march', 'mar', 'মার্চ']],
  [4, ['april', 'apr', 'এপ্রিল']],
  [5, ['may', 'মে']],
  [6, ['june', 'jun', 'জুন']],
  [7, ['july', 'jul', 'জুলাই']],
  [8, ['august', 'aug', 'আগস্ট', 'আগষ্ট']],
  [9, ['september', 'sep', 'sept', 'সেপ্টেম্বর']],
  [10, ['october', 'oct', 'অক্টোবর']],
  [11, ['november', 'nov', 'নভেম্বর']],
  [12, ['december', 'dec', 'ডিসেম্বর']],
]
// NFC so "য়" typed as one code point or as য + nukta matches either way.
for (const [n, names] of MONTH_NAMES) for (const name of names) MONTHS[name.normalize('NFC')] = n

function toIso(y: number, m: number, d: number): string | null {
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null
  const date = new Date(Date.UTC(y, m - 1, d))
  // Rejects dates that don't exist, such as 31/02/2020.
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

/** Two-digit years are 20xx (children born this century). */
const fullYear = (y: string) => (y.length === 2 ? 2000 + Number(y) : Number(y))

/** Returns the date as YYYY-MM-DD, or null when the text isn't a real date. */
export function parseDateOfBirth(input: string): string | null {
  const s = input
    .normalize('NFC')
    .replace(/[০-৯]/g, (ch) => String(BN_DIGITS.indexOf(ch)))
    .toLowerCase()
    .replace(/(\d)(st|nd|rd|th)\b/g, '$1')
    .replace(/,/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!s) return null

  let m: RegExpMatchArray | null
  // 15/03/2020, 15-3-2020, 15.03.2020, 15 03 2020, 15/03/20 (day first)
  if ((m = s.match(/^(\d{1,2})\s?[/.\- ]\s?(\d{1,2})\s?[/.\- ]\s?(\d{4}|\d{2})$/))) {
    return toIso(fullYear(m[3]), Number(m[2]), Number(m[1]))
  }
  // 15032020
  if ((m = s.match(/^(\d{2})(\d{2})(\d{4})$/))) return toIso(Number(m[3]), Number(m[2]), Number(m[1]))
  // 2020-03-15, 2020/3/15 (year first)
  if ((m = s.match(/^(\d{4})[/.-](\d{1,2})[/.-](\d{1,2})$/))) return toIso(Number(m[1]), Number(m[2]), Number(m[3]))
  // 15 March 2020, 15-Mar-2020
  if ((m = s.match(/^(\d{1,2})[\s\-/.]+(\p{L}[\p{L}\p{M}]*)\.?[\s\-/.]+(\d{4})$/u))) {
    const month = MONTHS[m[2]]
    return month ? toIso(Number(m[3]), month, Number(m[1])) : null
  }
  // March 15 2020
  if ((m = s.match(/^(\p{L}[\p{L}\p{M}]*)\.?\s+(\d{1,2})\s+(\d{4})$/u))) {
    const month = MONTHS[m[1]]
    return month ? toIso(Number(m[3]), month, Number(m[2])) : null
  }
  return null
}

/** Age in whole years on `today` for an ISO date (YYYY-MM-DD). */
export function ageInYears(isoDate: string, today = new Date()): number {
  const [y, m, d] = isoDate.split('-').map(Number)
  let age = today.getFullYear() - y
  const beforeBirthday = today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)
  if (beforeBirthday) age -= 1
  return age
}

export const MIN_AGE = 2
export const MAX_AGE = 13
