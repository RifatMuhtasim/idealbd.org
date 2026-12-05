import type { Lang } from '../../../shared/i18n'
import { fonts } from './theme'

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    // Same-origin URLs (/logo.png, /api/media/...) keep the canvas exportable; this also covers CORS-enabled hosts.
    img.crossOrigin = 'anonymous'
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`image_load_failed:${src}`))
    img.src = src
  })
}

/**
 * Loads every font face the images use, including the Bengali subsets for the actual text,
 * then waits for document.fonts.ready so Bangla never renders in a fallback font.
 */
export async function ensureFonts(lang: Lang, text: string): Promise<void> {
  if (!('fonts' in document)) return
  const f = fonts(lang)
  const sample = Array.from(new Set(Array.from(text))).join('') || 'Aa অআ'
  const specs = [`800 40px ${f.display}`, `700 40px ${f.display}`, `600 40px ${f.body}`, `400 40px ${f.body}`]
  await Promise.all(specs.map((s) => document.fonts.load(s, sample).catch(() => [])))
  await document.fonts.ready
}
