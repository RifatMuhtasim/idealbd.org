import { ArrowLeft, Download, Maximize2, Printer, User } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { photoEndpoint } from '../services/applicationsApi'
import type { ApplicationProfile } from '../types/application'
import { downloadProtectedFile } from '../utils/downloadFile'
import { formatClassLabel, formatDateTime, formatStatusMeta } from '../utils/formatters'
import AuthenticatedImage from './AuthenticatedImage'

type Props = {
  profile: ApplicationProfile
  token: string
  onPreviewPhoto: () => void
  onUnauthorized: () => void
}

export default function ApplicationProfileHeader({
  profile,
  token,
  onPreviewPhoto,
  onUnauthorized,
}: Props) {
  const [downloading, setDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const statusMeta = formatStatusMeta(profile.status)

  async function handleDownloadPhoto() {
    setDownloading(true)
    setDownloadError(null)
    try {
      const slug = (profile.referenceNo || profile.studentName).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'applicant'
      const ext = profile.photoExt || 'jpg'
      await downloadProtectedFile(token, photoEndpoint(profile.id, true), `${slug}-photo.${ext}`)
    } catch (err) {
      if (err && typeof err === 'object' && 'status' in err && err.status === 401) {
        onUnauthorized()
        return
      }
      setDownloadError(err instanceof Error ? err.message : 'Unable to download photograph.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          to="/applications"
          className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-800 transition-colors hover:border-brand-400 hover:bg-brand-50"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" />
          <span>Back to Applications</span>
        </Link>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => window.print()}
          icon={<Printer aria-hidden className="h-4 w-4" />}
        >
          Print Profile
        </Button>
      </div>

      <Card className="p-6 sm:p-7 print:shadow-none print:ring-brand-200">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {/* Student Photograph */}
          <div className="flex flex-col items-center gap-2.5 sm:items-start">
            {profile.hasPhoto ? (
              <>
                <button
                  type="button"
                  onClick={onPreviewPhoto}
                  title="Click to view larger photograph"
                  className="group relative flex h-40 w-36 items-center justify-center overflow-hidden rounded-2xl bg-brand-50 p-1.5 ring-1 ring-brand-200 transition-shadow hover:ring-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                >
                  <AuthenticatedImage
                    token={token}
                    src={photoEndpoint(profile.id)}
                    alt={`${profile.studentName} photograph`}
                    className="max-h-full max-w-full rounded-xl object-contain"
                    fallbackClassName="h-full w-full"
                    iconClassName="h-10 w-10"
                    onUnauthorized={onUnauthorized}
                  />
                  <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-lg bg-ink/70 text-white opacity-0 transition-opacity group-hover:opacity-100 print:hidden">
                    <Maximize2 aria-hidden className="h-3.5 w-3.5" />
                  </span>
                </button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleDownloadPhoto}
                  disabled={downloading}
                  className="w-36 print:hidden"
                  icon={<Download aria-hidden className="h-3.5 w-3.5" />}
                >
                  {downloading ? 'Saving...' : 'Download Image'}
                </Button>
                {downloadError && (
                  <p role="alert" className="max-w-36 text-center text-xs font-medium text-danger print:hidden">
                    {downloadError}
                  </p>
                )}
              </>
            ) : (
              <div className="flex h-40 w-36 flex-col items-center justify-center gap-2 rounded-2xl bg-brand-50 text-brand-500 ring-1 ring-brand-200">
                <User aria-hidden className="h-10 w-10" />
                <span className="text-xs font-medium text-ink/60">No Photo</span>
              </div>
            )}
          </div>

          {/* Core Summary */}
          <div className="min-w-0 flex-1 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusMeta.badgeClass}`}
                  >
                    {statusMeta.label}
                  </span>
                  {profile.referenceNo && (
                    <span className="rounded-lg bg-brand-50 px-2.5 py-1 font-mono text-xs font-semibold text-brand-800 ring-1 ring-brand-200">
                      {profile.referenceNo}
                    </span>
                  )}
                </div>
                <h1 className="mt-2.5 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {profile.studentName}
                </h1>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-brand-100 pt-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                  Applied Class
                </p>
                <p className="mt-0.5 text-base font-bold text-ink">
                  {formatClassLabel(profile.classId)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                  Submitted At
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  {formatDateTime(profile.submittedAt)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                  Parent&apos;s Mobile
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-ink">
                  {profile.phone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

