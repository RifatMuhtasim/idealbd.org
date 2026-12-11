import { Download, Eye, FileImage, FileText, FileWarning } from 'lucide-react'
import { useState } from 'react'
import type { DocumentKind } from '../../../shared/schemas'
import { Button } from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { documentEndpoint } from '../services/applicationsApi'
import type { ApplicationProfile, DocumentMeta } from '../types/application'
import { downloadProtectedFile } from '../utils/downloadFile'
import { formatFileSizeLabel } from '../utils/formatters'
import ImagePreviewModal from './ImagePreviewModal'
import PdfViewerModal from './PdfViewerModal'

type Props = {
  profile: ApplicationProfile
  token: string
  onUnauthorized: () => void
}

const DOCUMENT_LIST: { kind: DocumentKind; title: string; subtitle: string; slug: string }[] = [
  {
    kind: 'nid',
    title: 'Parent NID Card',
    subtitle: "Father's or mother's national ID card",
    slug: 'nid-card',
  },
  {
    kind: 'birthCertificate',
    title: 'Birth Certificate',
    subtitle: "Student's birth registration certificate",
    slug: 'birth-certificate',
  },
  {
    kind: 'transferCertificate',
    title: 'Transfer Certificate',
    subtitle: 'Transfer certificate from previous school',
    slug: 'transfer-certificate',
  },
]

export default function ApplicationDocuments({ profile, token, onUnauthorized }: Props) {
  const [previewDoc, setPreviewDoc] = useState<{
    kind: DocumentKind
    title: string
    meta: DocumentMeta
    filename: string
  } | null>(null)
  const [downloadingKind, setDownloadingKind] = useState<DocumentKind | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  const baseSlug = (profile.referenceNo || profile.studentName)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')

  async function handleDownload(kind: DocumentKind, slug: string, ext: string) {
    setDownloadingKind(kind)
    setDownloadError(null)
    try {
      await downloadProtectedFile(
        token,
        documentEndpoint(profile.id, kind, true),
        `${baseSlug}-${slug}.${ext}`,
      )
    } catch (err) {
      if (err && typeof err === 'object' && 'status' in err && err.status === 401) {
        onUnauthorized()
        return
      }
      setDownloadError(err instanceof Error ? err.message : 'Unable to download document.')
    } finally {
      setDownloadingKind(null)
    }
  }

  return (
    <>
      <Card className="p-6 print:shadow-none print:ring-brand-200">
        <div className="flex items-center justify-between gap-3 border-b border-brand-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <FileText aria-hidden className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">Uploaded Documents</h2>
              <p className="text-xs text-ink/60">
                Supporting admission documents stored in private storage
              </p>
            </div>
          </div>
        </div>

        {downloadError && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-danger/25 bg-danger/5 px-3.5 py-2.5 text-sm font-medium text-danger print:hidden"
          >
            {downloadError}
          </div>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {DOCUMENT_LIST.map(({ kind, title, subtitle, slug }) => {
            const meta = profile.documents[kind]
            const isPdf = meta?.mime === 'application/pdf'
            const filename = `${baseSlug}-${slug}.${meta?.ext ?? 'bin'}`

            return (
              <div
                key={kind}
                className="flex flex-col justify-between rounded-2xl border border-brand-200 bg-brand-50/50 p-4"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      meta ? 'bg-white text-brand-700 ring-1 ring-brand-200' : 'bg-brand-100 text-brand-400'
                    }`}
                  >
                    {meta ? (
                      isPdf ? (
                        <FileText aria-hidden className="h-5 w-5" />
                      ) : (
                        <FileImage aria-hidden className="h-5 w-5" />
                      )
                    ) : (
                      <FileWarning aria-hidden className="h-5 w-5" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-ink">{title}</h3>
                      {meta && (
                        <span className="shrink-0 rounded-md bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-brand-700 ring-1 ring-brand-200">
                          {formatFileSizeLabel(meta.ext)}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-ink/65">{subtitle}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-200/70">
                  {meta ? (
                    <div className="flex flex-wrap items-center gap-2 print:hidden">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1"
                        onClick={() => setPreviewDoc({ kind, title, meta, filename })}
                        icon={<Eye aria-hidden className="h-3.5 w-3.5" />}
                      >
                        {isPdf ? 'View PDF' : 'Preview'}
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1"
                        disabled={downloadingKind === kind}
                        onClick={() => handleDownload(kind, slug, meta.ext)}
                        icon={<Download aria-hidden className="h-3.5 w-3.5" />}
                      >
                        {downloadingKind === kind ? 'Saving...' : 'Download'}
                      </Button>
                    </div>
                  ) : (
                    <p className="text-xs font-medium text-ink/50">Not uploaded</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {previewDoc && previewDoc.meta.mime === 'application/pdf' && (
        <PdfViewerModal
          token={token}
          src={documentEndpoint(profile.id, previewDoc.kind)}
          title={`${previewDoc.title} — ${profile.studentName}`}
          filename={previewDoc.filename}
          onClose={() => setPreviewDoc(null)}
          onUnauthorized={onUnauthorized}
        />
      )}

      {previewDoc && previewDoc.meta.mime !== 'application/pdf' && (
        <ImagePreviewModal
          token={token}
          src={documentEndpoint(profile.id, previewDoc.kind)}
          title={`${previewDoc.title} — ${profile.studentName}`}
          filename={previewDoc.filename}
          onClose={() => setPreviewDoc(null)}
          onUnauthorized={onUnauthorized}
        />
      )}
    </>
  )
}

