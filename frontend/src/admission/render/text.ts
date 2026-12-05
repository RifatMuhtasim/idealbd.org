export type Align = 'left' | 'center' | 'right'

export function setFont(ctx: CanvasRenderingContext2D, weight: number, size: number, family: string) {
  ctx.font = `${weight} ${size}px ${family}`
}

/** Breaks text into lines that fit maxWidth. Long words are split by characters. */
export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate
      continue
    }
    if (line) lines.push(line)
    if (ctx.measureText(word).width <= maxWidth) {
      line = word
      continue
    }
    // A single word wider than the box: split it.
    let part = ''
    for (const ch of Array.from(word)) {
      if (ctx.measureText(part + ch).width > maxWidth && part) {
        lines.push(part)
        part = ch
      } else part += ch
    }
    line = part
  }
  if (line) lines.push(line)
  return lines
}

function ellipsize(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text
  const chars = Array.from(text)
  while (chars.length && ctx.measureText(`${chars.join('')}…`).width > maxWidth) chars.pop()
  return `${chars.join('').trimEnd()}…`
}

/** Draws wrapped text (top-aligned at y). Returns the height used. */
export function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  opts: { maxWidth: number; lineHeight: number; maxLines?: number; align?: Align; color?: string },
): number {
  const { maxWidth, lineHeight, maxLines = 99, align = 'left', color } = opts
  let lines = wrapLines(ctx, text, maxWidth)
  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines)
    lines[maxLines - 1] = ellipsize(ctx, `${lines[maxLines - 1]}…`, maxWidth)
  }
  if (color) ctx.fillStyle = color
  ctx.textAlign = align
  ctx.textBaseline = 'top'
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight))
  return lines.length * lineHeight
}

/** Largest font size (down to min) at which a single line fits. */
export function fitSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  start: number,
  min: number,
  weight: number,
  family: string,
): number {
  let size = start
  setFont(ctx, weight, size, family)
  while (size > min && ctx.measureText(text).width > maxWidth) {
    size -= 2
    setFont(ctx, weight, size, family)
  }
  return size
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}

/** Draws an image to fill a box (like object-fit: cover), biased upward to keep faces in frame. */
export function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const sw = w / scale
  const sh = h / scale
  const sx = (img.naturalWidth - sw) / 2
  const sy = (img.naturalHeight - sh) * 0.3
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
}
