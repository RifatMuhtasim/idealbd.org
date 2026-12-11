import { AlertCircle, ArrowRight, FileText, Inbox, RefreshCw, User } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../components/ui/Button'
import { photoEndpoint } from '../services/applicationsApi'
import type { ApplicationListItem } from '../types/application'
import {
  formatClassLabel,
  formatDateOnly,
  formatDistrictLabel,
  formatStatusMeta,
} from '../utils/formatters'
import ApplicationTableRow from './ApplicationTableRow'
import AuthenticatedImage from './AuthenticatedImage'

type Props = {
  items: ApplicationListItem[]
  loading: boolean
  error: string | null
  token: string
  hasFilters: boolean
  onRetry: () => void
  onResetFilters: () => void
  onUnauthorized: () => void
}

function TableSkeleton() {
  return (
    <div className="divide-y divide-brand-100">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="flex items-center gap-4 px-5 py-4">
          <div className="skeleton h-11 w-11 shrink-0 animate-[shimmer_1.6s_linear_infinite] rounded-xl bg-brand-100" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-48 animate-[shimmer_1.6s_linear_infinite] rounded bg-brand-100" />
            <div className="skeleton h-3 w-32 animate-[shimmer_1.6s_linear_infinite] rounded bg-brand-100" />
          </div>
          <div className="skeleton hidden h-4 w-24 animate-[shimmer_1.6s_linear_infinite] rounded bg-brand-100 sm:block" />
          <div className="skeleton hidden h-8 w-24 animate-[shimmer_1.6s_linear_infinite] rounded-xl bg-brand-100 md:block" />
        </div>
      ))}
    </div>
  )
}

export default function ApplicationTable({
  items,
  loading,
  error,
  token,
  hasFilters,
  onRetry,
  onResetFilters,
  onUnauthorized,
}: Props) {
  const navigate = useNavigate()

  if (loading) {
    return <TableSkeleton />
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-danger/10 text-danger">
          <AlertCircle aria-hidden className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-lg font-bold text-ink">Unable to load applications</h2>
        <p className="mt-1 max-w-md text-sm text-ink/70">{error}</p>
        <Button
          variant="secondary"
          size="sm"
          onClick={onRetry}
          className="mt-5"
          icon={<RefreshCw aria-hidden className="h-4 w-4" />}
        >
          Try Again
        </Button>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
          <Inbox aria-hidden className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-lg font-bold text-ink">
          {hasFilters ? 'No matching applications' : 'No applications yet'}
        </h2>
        <p className="mt-1 max-w-md text-sm text-ink/70">
          {hasFilters
            ? 'Try adjusting your search query or clearing the class and status filters.'
            : 'Submitted online admission applications will appear here.'}
        </p>
        {hasFilters && (
          <Button variant="secondary" size="sm" onClick={onResetFilters} className="mt-5">
            Clear Filters
          </Button>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Desktop / Tablet Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-brand-200 bg-brand-50/80 text-xs font-semibold tracking-wide text-brand-700 uppercase">
              <th scope="col" className="py-3.5 pr-3 pl-5">Photo</th>
              <th scope="col" className="px-3 py-3.5">Reference No.</th>
              <th scope="col" className="px-3 py-3.5">Student Name</th>
              <th scope="col" className="px-3 py-3.5">Class</th>
              <th scope="col" className="px-3 py-3.5">Parent&apos;s Phone</th>
              <th scope="col" className="px-3 py-3.5">Father&apos;s Name</th>
              <th scope="col" className="px-3 py-3.5">Mother&apos;s Name</th>
              <th scope="col" className="px-3 py-3.5">District</th>
              <th scope="col" className="px-3 py-3.5">Submitted At</th>
              <th scope="col" className="py-3.5 pr-5 pl-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <ApplicationTableRow
                key={item.id}
                item={item}
                token={token}
                onUnauthorized={onUnauthorized}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact Cards */}
      <div className="divide-y divide-brand-100 md:hidden">
        {items.map((item) => {
          const statusMeta = formatStatusMeta(item.status)
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/applications/${item.id}`)}
              className="flex w-full items-start gap-3.5 p-4 text-left transition-colors hover:bg-brand-50/70"
            >
              {item.hasPhoto ? (
                <AuthenticatedImage
                  token={token}
                  src={photoEndpoint(item.id)}
                  alt={item.studentName}
                  className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-brand-200"
                  fallbackClassName="h-12 w-12 shrink-0"
                  onUnauthorized={onUnauthorized}
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-500 ring-1 ring-brand-200">
                  <User aria-hidden className="h-5 w-5" />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">{item.studentName}</p>
                    <p className="mt-0.5 font-mono text-xs text-ink/70">
                      {item.referenceNo ?? 'No Ref'} · {formatClassLabel(item.classId)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${statusMeta.badgeClass}`}
                  >
                    {statusMeta.label}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/70">
                  <span className="font-mono">{item.phone}</span>
                  {item.addressDistrict && <span>{formatDistrictLabel(item.addressDistrict)}</span>}
                  <span>{formatDateOnly(item.submittedAt ?? item.createdAt)}</span>
                  {item.documentCount > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <FileText aria-hidden className="h-3 w-3" />
                      {item.documentCount}
                    </span>
                  )}
                </div>
              </div>

              <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
            </button>
          )
        })}
      </div>
    </>
  )
}

