/** Bangladeshi mobile number in local format, e.g. 01812345678. */
export const BD_MOBILE_RE = /^01[3-9]\d{8}$/

const BN_DIGITS = '০১২৩৪৫৬৭৮৯'

/**
 * Normalizes a Bangladeshi mobile number to 11 digits (01XXXXXXXXX).
 * Accepts Bangla digits, spaces and dashes, and the +880 / 880 / +88 0 prefixes.
 * Returns null when the number is not valid.
 */
export function normalizeBdPhone(input: string): string | null {
  let s = input
    .replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)))
    .replace(/[\s\-().]/g, '')
  if (s.startsWith('+')) s = s.slice(1)
  if (s.startsWith('00880')) s = s.slice(2)
  // "+880 1812345678" and "+88 01812345678" both become "8801812345678".
  if (s.startsWith('880') && s.length === 13) s = '0' + s.slice(3)
  return BD_MOBILE_RE.test(s) ? s : null
}
