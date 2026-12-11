import { AlertCircle, Download, ExternalLink, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { fetchProtectedBlob } from '../services/applicationsApi'
import { triggerBlobDownload } from '../utils/downloadFile'

type Props = {
  token: string
  src: string
  title: string
  filename: string
  onClose: () => void
  onUnauthorized: () => void
}

type PdfState = {
  key: string
  blobUrl: string | null
  blob: Blob | null
  resolvedName: string
  error: string | null
}

export default function PdfViewerModal({
  token,
  src,
  title,
  filename,
  onClose,
  onUnauthorized,
}: Props) {
  const requestKey = `${token}:${src}`
  const [state, setState] = useState<PdfState | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  useEffect(() => {
    const controller = new AbortController()
    let activeUrl: string | null = null

    fetchProtectedBlob(token, src, controller.signal)
      .then((res) => {
        const pdfBlob =
          res.blob.type === 'application/pdf'
            ? res.blob
            : new Blob([res.blob], { type: 'application/pdf' })
        activeUrl = URL.createObjectURL(pdfBlob)
        setState({
          key: requestKey,
          blobUrl: activeUrl,
          blob: pdfBlob,
          resolvedName: res.filename || filename,
          error: null,
        })
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        if (err && typeof err === 'object' && 'status' in err && err.status === 401) {
          onUnauthorized()
          return
        }
        setState({
          key: requestKey,
          blobUrl: null,
          blob: null,
          resolvedName: filename,
          error: err instanceof Error ? err.message : 'Could not load PDF document.',
        })
      })

    return () => {
      controller.abort()
      if (activeUrl) URL.revokeObjectURL(activeUrl)
    }
  }, [token, src, requestKey, filename, onUnauthorized])

  const current = state?.key === requestKey ? state : null
  const loading = !current

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-3 backdrop-blur-xs sm:p-5 print:hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-brand-200"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 px-5 py-3.5">
          <h2 className="truncate font-display text-base font-bold text-ink">{title}</h2>
          <div className="flex items-center gap-2">
            {current?.blobUrl && (
              <a
                href={current.blobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3.5 text-sm font-semibold text-brand-800 hover:bg-brand-50"
              >
                <ExternalLink aria-hidden className="h-4 w-4" />
                <span className="hidden sm:inline">Open Tab</span>
              </a>
            )}
            {current?.blob && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => triggerBlobDownload(current.blob!, current.resolvedName)}
                icon={<Download aria-hidden className="h-4 w-4" />}
              >
                Download PDF
              </Button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-brand-700 hover:bg-brand-50 hover:text-ink"
            >
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center bg-brand-50">
          {loading && <p className="text-sm font-medium text-ink/70">Loading PDF document...</p>}
          {current?.error && (
            <div className="flex items-center gap-2 rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
              <AlertCircle aria-hidden className="h-4 w-4 shrink-0" />
              <span>{current.error}</span>
            </div>
          )}
          {!loading && !current?.error && current?.blobUrl && (
            <iframe src={current.blobUrl} title={title} className="h-full w-full border-0" />
          )}
        </div>
      </div>
    </div>
  )
}
