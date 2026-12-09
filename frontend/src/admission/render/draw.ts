// Draws the three shareable images on <canvas>. Every image carries the school logo,
// name and contact line from content.ts.
import type { Roadmap } from '../../../shared/schemas'
import { drawCover, drawText, fitSize, roundRect, setFont, wrapLines } from './text'
import { ACCENTS, C, type Fonts } from './theme'

export type RenderStrings = {
  schoolName: string
  tagline: string
  contactLine: string
  /** Labelled school mobile line, e.g. "Phone: 01728-112-030". Printed at the bottom of the future poster. */
  phone: string
  /** Labelled school address line. Printed at the bottom of the future poster. */
  address: string
  roadmapTitle: string
  /** e.g. "Month {n}" already localized as a function of the month number. */
  monthLabel: (n: number) => string
  /** e.g. "Future Engineer" / "ভবিষ্যতের প্রকৌশলী". */
  futureTitle: string
  reason: string
}

export type RenderAssets = {
  logo: HTMLImageElement | null
  portrait: HTMLImageElement | null
}

export type RenderData = {
  fonts: Fonts
  strings: RenderStrings
  studentName: string
  classLabel: string
  roadmap: Roadmap
}

export function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas_unavailable')
  return { canvas, ctx }
}

function background(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = C.surface
  ctx.fillRect(0, 0, w, h)
  const blob = (x: number, y: number, r: number, color: string, alpha: number) => {
    ctx.globalAlpha = alpha
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
  }
  blob(40, 40, 260, C.accent, 0.22)
  blob(w - 20, h * 0.45, 240, C.brand, 0.16)
  blob(w * 0.15, h * 0.8, 180, C.brand, 0.1)
}

function header(ctx: CanvasRenderingContext2D, d: RenderData, a: RenderAssets, y: number, logoSize: number, titleSize: number) {
  const x = 60
  // logoSize is the logo's height; the width follows the image's own proportions.
  const logoW = a.logo ? (logoSize * (a.logo.naturalWidth || 1)) / (a.logo.naturalHeight || 1) : 0
  if (a.logo) ctx.drawImage(a.logo, x, y, logoW, logoSize)
  const tx = x + (a.logo ? logoW + 24 : 0)
  const maxW = 1080 - tx - 60
  const size = fitSize(ctx, d.strings.schoolName, maxW, titleSize, 26, 800, d.fonts.display)
  ctx.fillStyle = C.ink
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  setFont(ctx, 800, size, d.fonts.display)
  ctx.fillText(d.strings.schoolName, tx, y + logoSize / 2 - size * 0.85)
  setFont(ctx, 600, Math.round(titleSize * 0.55), d.fonts.body)
  ctx.fillStyle = 'rgba(29,30,38,0.65)'
  ctx.fillText(d.strings.tagline, tx, y + logoSize / 2 + 8, maxW)
}

function footer(ctx: CanvasRenderingContext2D, d: RenderData, w: number, h: number) {
  const barH = 100
  ctx.fillStyle = C.brand950
  ctx.fillRect(0, h - barH, w, barH)
  ctx.fillStyle = C.accent
  ctx.fillRect(0, h - barH, w, 8)
  const size = fitSize(ctx, d.strings.contactLine, w - 120, 32, 20, 600, d.fonts.body)
  setFont(ctx, 600, size, d.fonts.body)
  ctx.fillStyle = C.white
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(d.strings.contactLine, w / 2, h - barH / 2 + 4)
}

/**
 * Taller branded bar for the future poster: school logo on the left, then the school name,
 * mobile number and location, so every shared poster carries the school's contact details.
 */
function posterFooter(ctx: CanvasRenderingContext2D, d: RenderData, a: RenderAssets, w: number, h: number, barH: number) {
  const top = h - barH
  ctx.fillStyle = C.brand950
  ctx.fillRect(0, top, w, barH)
  ctx.fillStyle = C.accent
  ctx.fillRect(0, top, w, 8)

  const pad = 50
  const logoH = barH - 50
  const logoW = a.logo ? (logoH * (a.logo.naturalWidth || 1)) / (a.logo.naturalHeight || 1) : 0
  if (a.logo) {
    // White disc behind the logo so its dark parts stay visible on the dark bar.
    ctx.save()
    ctx.fillStyle = C.white
    roundRect(ctx, pad - 10, top + 8 + (barH - 8 - logoH - 20) / 2, logoW + 20, logoH + 20, 24)
    ctx.fill()
    ctx.restore()
    ctx.drawImage(a.logo, pad, top + 8 + (barH - 8 - logoH) / 2, logoW, logoH)
  }
  const tx = pad + (a.logo ? logoW + 40 : 0)
  const maxW = w - tx - pad
  const lines: Array<{ text: string; weight: number; size: number; font: string; color: string }> = [
    { text: d.strings.schoolName, weight: 800, size: 40, font: d.fonts.display, color: C.white },
    { text: d.strings.phone, weight: 700, size: 32, font: d.fonts.body, color: C.accent },
    { text: d.strings.address, weight: 600, size: 26, font: d.fonts.body, color: 'rgba(255,255,255,0.85)' },
  ]
  const sizes = lines.map((l) => fitSize(ctx, l.text, maxW, l.size, 18, l.weight, l.font))
  const gap = 12
  const blockH = sizes.reduce((sum, s) => sum + s, 0) + gap * (lines.length - 1)
  let y = top + 8 + (barH - 8 - blockH) / 2
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  lines.forEach((l, i) => {
    setFont(ctx, l.weight, sizes[i], l.font)
    ctx.fillStyle = l.color
    ctx.fillText(l.text, tx, y)
    y += sizes[i] + gap
  })
}

/** White framed portrait with a soft shadow. */
function portraitFrame(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  ctx.save()
  ctx.shadowColor = 'rgba(29,30,38,0.18)'
  ctx.shadowBlur = 40
  ctx.shadowOffsetY = 16
  ctx.fillStyle = C.white
  roundRect(ctx, x, y, w, h, 56)
  ctx.fill()
  ctx.restore()
  ctx.save()
  roundRect(ctx, x + 16, y + 16, w - 32, h - 32, 42)
  ctx.clip()
  drawCover(ctx, img, x + 16, y + 16, w - 32, h - 32)
  ctx.restore()
}

/** Brand ribbon with "Future …" centred at (cx, cy). */
function ribbon(ctx: CanvasRenderingContext2D, d: RenderData, cx: number, cy: number, maxW: number, size: number) {
  const fontSize = fitSize(ctx, d.strings.futureTitle, maxW - 100, size, 30, 800, d.fonts.display)
  setFont(ctx, 800, fontSize, d.fonts.display)
  const textW = ctx.measureText(d.strings.futureTitle).width
  const w = Math.min(maxW, textW + 100)
  const h = fontSize * 1.75
  ctx.save()
  ctx.shadowColor = 'rgba(102,103,122,0.35)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 10
  ctx.fillStyle = C.brandDark
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2)
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = C.white
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(d.strings.futureTitle, cx, cy + fontSize * 0.08)
}

function studentLines(ctx: CanvasRenderingContext2D, d: RenderData, y: number, nameSize: number, withReason: boolean): number {
  const nameFont = fitSize(ctx, d.studentName, 960, nameSize, 30, 800, d.fonts.display)
  setFont(ctx, 800, nameFont, d.fonts.display)
  ctx.fillStyle = C.ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillText(d.studentName, 540, y)
  let cy = y + nameFont * 1.3
  setFont(ctx, 700, Math.round(nameSize * 0.55), d.fonts.display)
  ctx.fillStyle = C.brandDark
  ctx.fillText(d.classLabel, 540, cy)
  cy += nameSize * 0.75
  if (withReason && d.strings.reason) {
    setFont(ctx, 600, Math.round(nameSize * 0.5), d.fonts.body)
    cy += drawText(ctx, `★ ${d.strings.reason}`, 540, cy, {
      maxWidth: 900,
      lineHeight: nameSize * 0.7,
      maxLines: 2,
      align: 'center',
      color: 'rgba(29,30,38,0.75)',
    })
  }
  return cy
}

function monthCard(
  ctx: CanvasRenderingContext2D,
  d: RenderData,
  i: number,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: { themeSize: number; pillSize: number; milestone: boolean },
) {
  const m = d.roadmap.months[i]
  const accent = ACCENTS[i % ACCENTS.length]
  ctx.save()
  ctx.shadowColor = 'rgba(29,30,38,0.08)'
  ctx.shadowBlur = 16
  ctx.shadowOffsetY = 6
  ctx.fillStyle = C.white
  roundRect(ctx, x, y, w, h, 26)
  ctx.fill()
  ctx.restore()
  ctx.save()
  roundRect(ctx, x, y, w, h, 26)
  ctx.clip()
  ctx.fillStyle = accent
  ctx.fillRect(x, y, 10, h)
  ctx.restore()

  const pad = 26
  const label = d.strings.monthLabel(m.month)
  setFont(ctx, 700, opts.pillSize, d.fonts.display)
  const pillW = ctx.measureText(label).width + 28
  const pillH = opts.pillSize * 1.6
  ctx.globalAlpha = 0.3
  ctx.fillStyle = accent
  roundRect(ctx, x + pad, y + 18, pillW, pillH, pillH / 2)
  ctx.fill()
  ctx.globalAlpha = 1
  ctx.fillStyle = C.ink
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, x + pad + 14, y + 18 + pillH / 2 + 1)

  setFont(ctx, 800, opts.themeSize, d.fonts.display)
  let cursor =
    y +
    18 +
    pillH +
    10 +
    drawText(ctx, m.theme, x + pad, y + 18 + pillH + 10, {
      maxWidth: w - pad * 2,
      lineHeight: opts.themeSize * 1.2,
      maxLines: 2,
      color: C.ink,
    })
  const bottom = y + h - 16
  if (!opts.milestone) {
    // Compact card: one "in class" line if it fits.
    const size = Math.round(opts.themeSize * 0.72)
    setFont(ctx, 600, size, d.fonts.body)
    if (m.learn[0] && cursor + 4 + size * 1.3 <= bottom) {
      drawText(ctx, `• ${m.learn[0]}`, x + pad, cursor + 4, {
        maxWidth: w - pad * 2,
        lineHeight: size * 1.3,
        maxLines: 1,
        color: 'rgba(29,30,38,0.75)',
      })
    }
    return
  }

  const small = Math.round(opts.themeSize * 0.7)
  const lineH = small * 1.3
  // Milestone gets up to 2 lines at the bottom; "in class" items fill the space above it.
  setFont(ctx, 600, small, d.fonts.body)
  const milestoneLines = Math.min(2, wrapLines(ctx, `★ ${m.milestone}`, w - pad * 2).length)
  const milestoneTop = bottom - milestoneLines * lineH
  cursor += 6
  for (const item of m.learn) {
    if (cursor + lineH > milestoneTop - 6) break
    drawText(ctx, `• ${item}`, x + pad, cursor, {
      maxWidth: w - pad * 2,
      lineHeight: lineH,
      maxLines: 1,
      color: 'rgba(29,30,38,0.85)',
    })
    cursor += lineH
  }
  drawText(ctx, `★ ${m.milestone}`, x + pad, Math.max(cursor + 4, milestoneTop), {
    maxWidth: w - pad * 2,
    lineHeight: lineH,
    maxLines: milestoneLines,
    color: C.brandDark,
  })
}

/** Future poster, 1080×1350 (4:5, best for feeds). */
export function drawPoster(d: RenderData, a: RenderAssets): HTMLCanvasElement {
  const W = 1080
  const H = 1350
  const { canvas, ctx } = createCanvas(W, H)
  background(ctx, W, H)
  // The dressed-up photo is the hero; logo and contact details sit in the bar at the bottom.
  if (a.portrait) portraitFrame(ctx, a.portrait, 150, 40, 780, 820)
  ribbon(ctx, d, 540, 860, 960, 56)
  studentLines(ctx, d, 925, 56, true)
  posterFooter(ctx, d, a, W, H, 200)
  return canvas
}

/** Learning roadmap, 1080×1920 (story size). */
export function drawRoadmap(d: RenderData, a: RenderAssets): HTMLCanvasElement {
  const W = 1080
  const H = 1920
  const { canvas, ctx } = createCanvas(W, H)
  background(ctx, W, H)
  header(ctx, d, a, 50, 120, 50)

  const titleSize = fitSize(ctx, d.strings.roadmapTitle, 960, 60, 32, 800, d.fonts.display)
  setFont(ctx, 800, titleSize, d.fonts.display)
  ctx.fillStyle = C.ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillText(d.strings.roadmapTitle, 540, 215)

  const who = `${d.studentName} · ${d.classLabel}`
  const whoSize = fitSize(ctx, who, 960, 40, 24, 700, d.fonts.display)
  setFont(ctx, 700, whoSize, d.fonts.display)
  ctx.fillStyle = C.brandDark
  ctx.fillText(who, 540, 215 + titleSize * 1.3)

  const top = 380
  const bottom = 1800
  const gap = 22
  const cols = 2
  const rows = 6
  const cw = (W - 120 - gap * (cols - 1)) / cols
  const ch = (bottom - top - gap * (rows - 1)) / rows
  for (let i = 0; i < 12; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    monthCard(ctx, d, i, 60 + col * (cw + gap), top + row * (ch + gap), cw, ch, {
      themeSize: 32,
      pillSize: 24,
      milestone: true,
    })
  }
  footer(ctx, d, W, H)
  return canvas
}

/** Poster on top, compact roadmap below, 1080×1920: the best single image for social media. */
export function drawCombined(d: RenderData, a: RenderAssets): HTMLCanvasElement {
  const W = 1080
  const H = 1920
  const { canvas, ctx } = createCanvas(W, H)
  background(ctx, W, H)
  header(ctx, d, a, 40, 96, 44)
  if (a.portrait) portraitFrame(ctx, a.portrait, 230, 170, 620, 700)
  ribbon(ctx, d, 540, 872, 900, 50)
  const after = studentLines(ctx, d, 945, 50, false)

  const titleSize = fitSize(ctx, d.strings.roadmapTitle, 960, 38, 26, 800, d.fonts.display)
  setFont(ctx, 800, titleSize, d.fonts.display)
  ctx.fillStyle = C.ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const titleY = Math.max(after + 8, 1090)
  ctx.fillText(d.strings.roadmapTitle, 540, titleY)

  const top = titleY + titleSize * 1.5
  const bottom = 1800
  const gap = 16
  const cols = 3
  const rows = 4
  const cw = (W - 120 - gap * (cols - 1)) / cols
  const ch = (bottom - top - gap * (rows - 1)) / rows
  for (let i = 0; i < 12; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    monthCard(ctx, d, i, 60 + col * (cw + gap), top + row * (ch + gap), cw, ch, {
      themeSize: 26,
      pillSize: 20,
      milestone: false,
    })
  }
  footer(ctx, d, W, H)
  return canvas
}

export function canvasToPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      // Free the canvas memory right away (helps low-end phones).
      canvas.width = 0
      canvas.height = 0
      if (blob) resolve(blob)
      else reject(new Error('export_failed'))
    }, 'image/png')
  })
}
