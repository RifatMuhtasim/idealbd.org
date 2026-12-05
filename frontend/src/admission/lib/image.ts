export type CompressedImage = { blob: Blob; width: number; height: number }

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('image_load_failed'))
    img.src = src
  })
}

/** Draws any image source onto a canvas no larger than maxSize and exports a JPEG. */
export async function drawToJpeg(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
  maxSize = 1024,
  quality = 0.85,
): Promise<CompressedImage> {
  const scale = Math.min(1, maxSize / Math.max(srcWidth, srcHeight))
  const width = Math.max(1, Math.round(srcWidth * scale))
  const height = Math.max(1, Math.round(srcHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas_unavailable')
  ctx.fillStyle = '#ffffff' // flatten transparent PNGs
  ctx.fillRect(0, 0, width, height)
  ctx.drawImage(source, 0, 0, width, height)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
  if (!blob) throw new Error('encode_failed')
  return { blob, width, height }
}

/**
 * Resizes a photo to at most 1024px on the long side and re-encodes it as JPEG (~0.85),
 * applying EXIF orientation so phone photos are not sideways.
 */
export async function compressImage(file: Blob, maxSize = 1024, quality = 0.85): Promise<CompressedImage> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
    try {
      return await drawToJpeg(bitmap, bitmap.width, bitmap.height, maxSize, quality)
    } finally {
      bitmap.close()
    }
  } catch {
    // Older browsers: <img> also applies EXIF orientation.
    const url = URL.createObjectURL(file)
    try {
      const img = await loadImage(url)
      return await drawToJpeg(img, img.naturalWidth, img.naturalHeight, maxSize, quality)
    } finally {
      URL.revokeObjectURL(url)
    }
  }
}
