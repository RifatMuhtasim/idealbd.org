// Lazy-loaded entry for canvas rendering (imported with `import('../render')`).
import type { Lang } from '../../../shared/i18n'
import type { Roadmap } from '../../../shared/schemas'
import { LOGO_URL } from '../../brand'
import { ensureFonts, loadImage } from './assets'
import { canvasToPng, drawRoadmap, type RenderData, type RenderStrings } from './draw'
import { fonts } from './theme'

export { downloadBlob, shareOrDownload } from './share'

export type ImageKind = 'roadmap'

export type RenderInput = {
  lang: Lang
  strings: RenderStrings
  studentName: string
  classLabel: string
  roadmap: Roadmap
}

export type RenderedImages = Partial<Record<ImageKind, Blob>>

/** Renders the learning roadmap image. */
export async function renderImages(input: RenderInput): Promise<RenderedImages> {
  const allText = [
    input.strings.schoolName,
    input.strings.tagline,
    input.strings.contactLine,
    input.strings.roadmapTitle,
    input.studentName,
    input.classLabel,
    ...input.roadmap.months.flatMap((m) => [m.theme, m.milestone, input.strings.monthLabel(m.month)]),
  ].join(' ')

  const [logo] = await Promise.all([loadImage(LOGO_URL).catch(() => null), ensureFonts(input.lang, allText)])

  const data: RenderData = {
    fonts: fonts(input.lang),
    strings: input.strings,
    studentName: input.studentName,
    classLabel: input.classLabel,
    roadmap: input.roadmap,
  }

  return { roadmap: await canvasToPng(drawRoadmap(data, { logo })) }
}
