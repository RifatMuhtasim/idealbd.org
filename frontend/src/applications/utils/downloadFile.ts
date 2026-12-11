import { fetchProtectedBlob } from '../services/applicationsApi'

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function downloadProtectedFile(token: string, url: string, fallbackFilename: string): Promise<void> {
  const { blob, filename } = await fetchProtectedBlob(token, url)
  triggerBlobDownload(blob, filename || fallbackFilename)
}

