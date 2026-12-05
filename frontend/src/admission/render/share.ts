export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

/**
 * Opens the phone's share sheet with the image file (Facebook, WhatsApp, Messenger…).
 * Falls back to a download where file sharing isn't supported (most desktops).
 */
export async function shareOrDownload(
  blob: Blob,
  filename: string,
  meta: { title: string; text: string },
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const file = new File([blob], filename, { type: blob.type || 'image/png' })
  if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: meta.title, text: meta.text })
      return 'shared'
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled'
      // Some browsers refuse file sharing at the last moment: fall through to download.
    }
  }
  downloadBlob(blob, filename)
  return 'downloaded'
}
