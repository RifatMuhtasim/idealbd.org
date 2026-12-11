import { useCallback, useEffect, useState } from 'react'
import { ApplicationsApiError, fetchApplications } from '../services/applicationsApi'
import type { ApplicationListResponse, ApplicationsQuery } from '../types/application'

type ListState = {
  key: string
  data: ApplicationListResponse | null
  error: string | null
}

export function useApplications(
  token: string | null,
  query: ApplicationsQuery,
  onUnauthorized: () => void,
) {
  const [nonce, setNonce] = useState(0)
  const q = query.q ?? ''
  const classId = query.classId ?? 'all'
  const status = query.status ?? 'all'
  const page = query.page ?? 1
  const pageSize = query.pageSize ?? 20
  const requestKey = token ? `${token}:${q}:${classId}:${status}:${page}:${pageSize}:${nonce}` : null

  const [state, setState] = useState<ListState | null>(null)

  const refresh = useCallback(() => setNonce((n) => n + 1), [])

  useEffect(() => {
    if (!token || !requestKey) return
    const controller = new AbortController()

    fetchApplications(token, { q, classId, status, page, pageSize }, controller.signal)
      .then((res) => {
        setState({ key: requestKey, data: res, error: null })
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        if (err instanceof ApplicationsApiError && err.status === 401) {
          onUnauthorized()
          return
        }
        setState({
          key: requestKey,
          data: null,
          error: err instanceof Error ? err.message : 'Failed to load applications.',
        })
      })

    return () => controller.abort()
  }, [token, q, classId, status, page, pageSize, requestKey, onUnauthorized])

  const current = requestKey && state?.key === requestKey ? state : null
  return {
    data: current?.data ?? null,
    loading: Boolean(requestKey && !current),
    error: current?.error ?? null,
    refresh,
  }
}
