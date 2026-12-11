import { RefreshCw, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import ApplicationFilters from '../components/ApplicationFilters'
import ApplicationPagination from '../components/ApplicationPagination'
import ApplicationSearch from '../components/ApplicationSearch'
import ApplicationTable from '../components/ApplicationTable'
import { useApplications } from '../hooks/useApplications'

type Props = {
  token: string
  onUnauthorized: () => void
}

const PAGE_SIZE = 20

export default function ApplicationListPage({ token, onUnauthorized }: Props) {
  useDocumentTitle('Applications | Ideal Kindergarten School')

  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [classId, setClassId] = useState('all')
  const [status, setStatus] = useState('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim())
      setPage(1)
    }, 250)
    return () => clearTimeout(timer)
  }, [searchInput])

  const { data, loading, error, refresh } = useApplications(
    token,
    {
      q: debouncedSearch,
      classId,
      status,
      page,
      pageSize: PAGE_SIZE,
    },
    onUnauthorized,
  )

  const hasFilters = Boolean(debouncedSearch) || classId !== 'all' || status !== 'all'

  function handleResetFilters() {
    setSearchInput('')
    setDebouncedSearch('')
    setClassId('all')
    setStatus('all')
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Admission Applications
          </h1>
          <p className="mt-1 text-sm text-ink/70">
            Review submitted student applications, photographs, and supporting documents.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {data && !loading && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-semibold text-ink ring-1 ring-brand-200">
              <Users aria-hidden className="h-4 w-4 text-brand-600" />
              <span>
                {data.total} {data.total === 1 ? 'application' : 'applications'}
              </span>
            </div>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={refresh}
            disabled={loading}
            icon={<RefreshCw aria-hidden className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />}
          >
            Refresh
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="flex flex-col gap-3 border-b border-brand-100 bg-white p-4 sm:flex-row sm:items-center sm:p-5">
          <ApplicationSearch value={searchInput} onChange={setSearchInput} />
          <ApplicationFilters
            classId={classId}
            status={status}
            onClassChange={(next) => {
              setClassId(next)
              setPage(1)
            }}
            onStatusChange={(next) => {
              setStatus(next)
              setPage(1)
            }}
          />
        </div>

        <ApplicationTable
          items={data?.items ?? []}
          loading={loading}
          error={error}
          token={token}
          hasFilters={hasFilters}
          onRetry={refresh}
          onResetFilters={handleResetFilters}
          onUnauthorized={onUnauthorized}
        />

        {data && !loading && !error && (
          <ApplicationPagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
            pageSize={data.pageSize}
            onPageChange={setPage}
          />
        )}
      </Card>
    </div>
  )
}

