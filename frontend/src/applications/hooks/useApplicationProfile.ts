import { useCallback, useEffect, useState } from 'react'
import { ApplicationsApiError, fetchApplicationProfile } from '../services/applicationsApi'
import type { ApplicationProfile } from '../types/application'

type ProfileState = {
  key: string
  profile: ApplicationProfile | null
  error: string | null
  notFound: boolean
}

export function useApplicationProfile(
  token: string | null,
  id: string | undefined,
  onUnauthorized: () => void,
) {
  const [nonce, setNonce] = useState(0)
  const requestKey = token && id ? `${token}:${id}:${nonce}` : null
  const [state, setState] = useState<ProfileState | null>(null)

  const refresh = useCallback(() => setNonce((n) => n + 1), [])

  useEffect(() => {
    if (!token || !id || !requestKey) return
    const controller = new AbortController()

    fetchApplicationProfile(token, id, controller.signal)
      .then((res) => {
        setState({ key: requestKey, profile: res, error: null, notFound: false })
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        if (err instanceof ApplicationsApiError) {
          if (err.status === 401) {
            onUnauthorized()
            return
          }
          if (err.status === 404 || err.status === 400) {
            setState({ key: requestKey, profile: null, error: null, notFound: true })
            return
          }
        }
        setState({
          key: requestKey,
          profile: null,
          error: err instanceof Error ? err.message : 'Failed to load application profile.',
          notFound: false,
        })
      })

    return () => controller.abort()
  }, [token, id, requestKey, onUnauthorized])

  const current = requestKey && state?.key === requestKey ? state : null
  return {
    profile: current?.profile ?? null,
    loading: Boolean(requestKey && !current),
    error: current?.error ?? null,
    notFound: current?.notFound ?? false,
    refresh,
  }
}
