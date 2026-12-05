import { useEffect } from 'react'
import { api } from '../api'
import { POSTER_MAX_WAIT_MS, POSTER_POLL_MS, posterFromResponse } from '../lib/poster'
import { useAdmission } from '../state/admission-context'

/**
 * Polls GET /api/poster/:id every 3 s while a poster is being painted (instead of one long request).
 * Lives at the page level so it keeps going while the parent fills in the form.
 */
export function usePosterPolling() {
  const { state, dispatch } = useAdmission()
  const { status, startedAt } = state.poster
  const applicationId = state.applicationId

  useEffect(() => {
    if (status !== 'pending' || !applicationId) return
    let cancelled = false
    let timer = 0
    const controller = new AbortController()

    const tick = async () => {
      if (cancelled) return
      if (startedAt && Date.now() - startedAt > POSTER_MAX_WAIT_MS) {
        dispatch({ type: 'poster/set', poster: { status: 'failed' } })
        return
      }
      try {
        const r = await api.getPoster(applicationId, controller.signal)
        if (cancelled) return
        if (r.status !== 'pending') {
          dispatch({ type: 'poster/set', poster: posterFromResponse(r) })
          return
        }
      } catch {
        // A missed poll is fine; try again on the next tick.
      }
      if (!cancelled) timer = window.setTimeout(tick, POSTER_POLL_MS)
    }

    timer = window.setTimeout(tick, POSTER_POLL_MS)
    return () => {
      cancelled = true
      controller.abort()
      clearTimeout(timer)
    }
  }, [status, startedAt, applicationId, dispatch])
}
