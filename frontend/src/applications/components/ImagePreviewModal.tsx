import { AlertCircle, Download, X } from 'lucide-react'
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

type FetchState = {
  key: string
  blobUrl: string | null
  blob: Blob | null
  resolvedName: string
  error: string | null
}

export default function ImagePreviewModal({
  token,
  src,
  title,
  filename,
  onClose,
  onUnauthorized,
}: Props) {
  const requestKey = `${token}:${src}`
  const [state, setState] = useState<FetchState | null>(null)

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
        activeUrl = URL.createObjectURL(res.blob)
        setState({
          key: requestKey,
          blobUrl: activeUrl,
          blob: res.blob,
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
          error: err instanceof Error ? err.message : 'Could not load image.',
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs print:hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-brand-200"
      >
        <div className="flex items-center justify-between gap-3 border-b border-brand-100 px-5 py-3.5">
          <h2 className="truncate font-display text-base font-bold text-ink">{title}</h2>
          <div className="flex items-center gap-2">
            {current?.blob && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => triggerBlobDownload(current.blob!, current.resolvedName)}
                icon={<Download aria-hidden className="h-4 w-4" />}
              >
                Download
              </Button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-brand-700 hover:bg-brand-50 hover:text-ink"
            >
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex min-h-[260px] flex-1 items-center justify-center overflow-auto bg-brand-50 p-4">
          {loading && <p className="text-sm font-medium text-ink/70">Loading image...</p>}
          {current?.error && (
            <div className="flex items-center gap-2 rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
              <AlertCircle aria-hidden className="h-4 w-4 shrink-0" />
              <span>{current.error}</span>
            </div>
          )}
          {!loading && !current?.error && current?.blobUrl && (
            <img
              src={current.blobUrl}
              alt={title}
              className="max-h-[75svh] w-auto max-w-full rounded-xl object-contain shadow-sm"
            />
          )}
        </div>
      </div>
    </div>
  )
}
