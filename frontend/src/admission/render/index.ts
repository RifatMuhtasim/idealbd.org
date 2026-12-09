// Lazy-loaded entry for canvas rendering (imported with `import('../render')`).
import type { Lang } from '../../../shared/i18n'
import type { Roadmap } from '../../../shared/schemas'
import { LOGO_URL } from '../../brand'
import { ensureFonts, loadImage } from './assets'
import { canvasToPng, drawCombined, drawPoster, drawRoadmap, type RenderData, type RenderStrings } from './draw'
import { fonts } from './theme'

export { downloadBlob, shareOrDownload } from './share'

export type ImageKind = 'poster' | 'roadmap' | 'combined'

export type RenderInput = {
  lang: Lang
  strings: RenderStrings
  studentName: string
  classLabel: string
  roadmap: Roadmap
  /** Same-origin URL of the AI portrait, when it is ready. */
  posterUrl: string | null
}

export type RenderedImages = Partial<Record<ImageKind, Blob>>

/** Renders the roadmap image, and the poster and combined images when a portrait exists. */
export async function renderImages(input: RenderInput): Promise<RenderedImages> {
  const allText = [
    input.strings.schoolName,
    input.strings.tagline,
    input.strings.contactLine,
    input.strings.phone,
    input.strings.address,
    input.strings.roadmapTitle,
    input.strings.futureTitle,
    input.strings.reason,
    input.studentName,
    input.classLabel,
    ...input.roadmap.months.flatMap((m) => [m.theme, m.milestone, input.strings.monthLabel(m.month)]),
  ].join(' ')

  const [logo, portrait] = await Promise.all([
    loadImage(LOGO_URL).catch(() => null),
    input.posterUrl ? loadImage(input.posterUrl).catch(() => null) : Promise.resolve(null),
    ensureFonts(input.lang, allText),
  ])

  const data: RenderData = {
    fonts: fonts(input.lang),
    strings: input.strings,
    studentName: input.studentName,
    classLabel: input.classLabel,
    roadmap: input.roadmap,
  }
  const assets = { logo, portrait }

  // One canvas at a time keeps memory low on older phones.
  const out: RenderedImages = {}
  out.roadmap = await canvasToPng(drawRoadmap(data, assets))
  if (portrait) {
    out.poster = await canvasToPng(drawPoster(data, assets))
    out.combined = await canvasToPng(drawCombined(data, assets))
  }
  return out
}
