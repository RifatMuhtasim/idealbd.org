import { CircleAlert, CircleCheck, FileText, IdCard, RotateCcw, ScrollText, Trash2, Upload, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { DOCUMENT_KINDS, type DocumentKind } from '../../../shared/schemas'
import { useLang } from '../../lang-context'
import { api, ApiError } from '../api'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import { compressImage } from '../lib/image'
import { useAdmission } from '../state/admission-context'

const MAX_BYTES = 5 * 1024 * 1024
const ICONS: Record<DocumentKind, LucideIcon> = { nid: IdCard, birthCertificate: ScrollText, transferCertificate: FileText }

type RowState = { busy: boolean; error: string | null }

/**
 * Three optional document buttons on the admission form. Each file uploads as soon as it is picked,
 * so the final submit stays fast. Photos are resized (documents stay readable at 2000 px); PDFs go as-is.
 */
export default function DocumentUploads({ onBusyChange }: { onBusyChange: (busy: boolean) => void }) {
  const { state, dispatch } = useAdmission()
  const { t } = useLang()
  const d = t.admissionFlow.form.documents
  const [rows, setRows] = useState<Partial<Record<DocumentKind, RowState>>>({})
  const inputs = useRef<Partial<Record<DocumentKind, HTMLInputElement | null>>>({})
  const applicationId = state.applicationId

  const anyBusy = DOCUMENT_KINDS.some((k) => rows[k]?.busy)
  useEffect(() => onBusyChange(anyBusy), [anyBusy, onBusyChange])

  const setRow = (kind: DocumentKind, next: RowState) => setRows((p) => ({ ...p, [kind]: next }))

  const upload = async (kind: DocumentKind, file: File | undefined) => {
    if (!file || !applicationId) return
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
    const isImage = file.type.startsWith('image/')
    if (!isPdf && !isImage) return setRow(kind, { busy: false, error: d.wrongType })
    setRow(kind, { busy: true, error: null })
    try {
      let blob: Blob = file
      let name = file.name
      if (isImage) {
        blob = (await compressImage(file, 2000, 0.85)).blob
        name = 'document.jpg'
      }
      if (blob.size > MAX_BYTES) return setRow(kind, { busy: false, error: d.tooLarge })
      const res = await api.uploadDocument(applicationId, kind, blob, name)
      dispatch({ type: 'document/set', kind, name: res.name })
      setRow(kind, { busy: false, error: null })
    } catch (err) {
      const message =
        err instanceof ApiError && err.kind === 'payload_too_large'
          ? d.tooLarge
          : err instanceof ApiError && err.kind === 'unsupported_media'
            ? d.wrongType
            : d.failed
      setRow(kind, { busy: false, error: message })
    }
  }

  const remove = async (kind: DocumentKind) => {
    if (!applicationId) return
    setRow(kind, { busy: true, error: null })
    try {
      await api.deleteDocument(applicationId, kind)
      dispatch({ type: 'document/set', kind, name: null })
      setRow(kind, { busy: false, error: null })
    } catch {
      setRow(kind, { busy: false, error: d.failed })
    }
  }

  return (
    <section aria-labelledby="documents-title" className="space-y-4 rounded-2xl bg-white p-5 ring-1 ring-brand-100 sm:p-6">
      <div>
        <h2 id="documents-title" className="font-display text-xl font-bold text-ink">
          {d.title}
          <span className="ml-1.5 text-sm font-semibold text-ink/70">({t.admissionFlow.common.optional})</span>
        </h2>
        <p className="mt-1 text-sm text-ink/70">{d.hint}</p>
      </div>

      <ul className="space-y-3">
        {DOCUMENT_KINDS.map((kind) => {
          const Icon = ICONS[kind]
          const uploaded = state.documents[kind]
          const row = rows[kind] ?? { busy: false, error: null }
          const copy = d[kind]
          return (
            <li
              key={kind}
              className={`rounded-xl border p-4 transition ${uploaded ? 'border-leaf-700/40 bg-leaf-700/5' : 'border-brand-200 bg-brand-50/40'}`}
            >
              <input
                ref={(el) => {
                  inputs.current[kind] = el
                }}
                type="file"
                accept="image/*,application/pdf"
                className="sr-only"
                tabIndex={-1}
                aria-hidden
                onChange={(e) => {
                  void upload(kind, e.target.files?.[0])
                  e.target.value = ''
                }}
              />
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${uploaded ? 'bg-leaf-700 text-white' : 'bg-white text-brand-700 ring-1 ring-brand-200'}`}
                  aria-hidden
                >
                  {uploaded ? <CircleCheck className="h-6 w-6" /> : <Icon className="h-6 w-6" strokeWidth={1.75} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">{copy.label}</p>
                  <p className="truncate text-sm text-ink/70">
                    {row.busy ? (
                      <span className="inline-flex items-center gap-1.5" role="status">
                        <Spinner /> {d.uploading}
                      </span>
                    ) : uploaded ? (
                      <span className="font-semibold text-leaf-700">{d.uploaded}</span>
                    ) : (
                      copy.hint
                    )}
                  </p>
                </div>
                <div className="flex w-full gap-2 sm:w-auto">
                  {uploaded ? (
                    <>
                      <Button
                        variant="secondary"
                        className="flex-1 sm:flex-none"
                        disabled={row.busy}
                        onClick={() => inputs.current[kind]?.click()}
                        icon={<RotateCcw aria-hidden className="h-4 w-4" />}
                        aria-label={`${d.replace}: ${copy.label}`}
                      >
                        {d.replace}
                      </Button>
                      <Button
                        variant="ghost"
                        className="flex-1 sm:flex-none"
                        disabled={row.busy}
                        onClick={() => void remove(kind)}
                        icon={<Trash2 aria-hidden className="h-4 w-4" />}
                        aria-label={`${d.remove}: ${copy.label}`}
                      >
                        {d.remove}
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="secondary"
                      block
                      className="sm:w-auto"
                      disabled={row.busy || !applicationId}
                      onClick={() => inputs.current[kind]?.click()}
                      icon={<Upload aria-hidden className="h-4 w-4" />}
                      aria-label={`${d.upload}: ${copy.label}`}
                    >
                      {d.upload}
                    </Button>
                  )}
                </div>
              </div>
              {row.error && (
                <p role="alert" className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-danger">
                  <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                  {row.error}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
