import { useCallback, useEffect, useState } from 'react'
import {
  ApplicationsApiError,
  authenticateApplications,
  verifyApplicationsToken,
} from '../services/applicationsApi'
import type { AdminSession } from '../types/application'

export const APPLICATIONS_ACCESS_KEY = 'iks_applications_access'

type AccessStatus = 'checking' | 'authenticated' | 'unauthenticated'

function readStoredSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(APPLICATIONS_ACCESS_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<AdminSession>
    if (typeof parsed.token !== 'string' || !parsed.token) return null
    if (typeof parsed.expiresAt !== 'number') return null
    if (parsed.expiresAt <= Math.floor(Date.now() / 1000)) return null
    return { token: parsed.token, expiresAt: parsed.expiresAt }
  } catch {
    return null
  }
}

function writeStoredSession(session: AdminSession | null) {
  try {
    if (session) {
      localStorage.setItem(APPLICATIONS_ACCESS_KEY, JSON.stringify(session))
    } else {
      localStorage.removeItem(APPLICATIONS_ACCESS_KEY)
    }
  } catch {
    // ignore storage errors
  }
}

export function useApplicationAccess() {
  const [session, setSession] = useState<AdminSession | null>(() => readStoredSession())
  const [status, setStatus] = useState<AccessStatus>(() => (readStoredSession() ? 'checking' : 'unauthenticated'))
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const lock = useCallback((message?: string) => {
    writeStoredSession(null)
    setSession(null)
    setStatus('unauthenticated')
    setError(message ?? null)
  }, [])

  useEffect(() => {
    const stored = readStoredSession()
    if (!stored) return
    const controller = new AbortController()
    verifyApplicationsToken(stored.token, controller.signal)
      .then((res) => {
        const updated = { token: stored.token, expiresAt: res.expiresAt }
        writeStoredSession(updated)
        setSession(updated)
        setStatus('authenticated')
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        if (err instanceof ApplicationsApiError && err.status === 401) {
          lock('Your session has expired. Please enter the password again.')
        } else {
          lock()
        }
      })
    return () => controller.abort()
  }, [lock])

  const login = useCallback(async (password: string) => {
    setSubmitting(true)
    setError(null)
    try {
      const next = await authenticateApplications(password)
      writeStoredSession(next)
      setSession(next)
      setStatus('authenticated')
    } catch (err) {
      const msg =
        err instanceof ApplicationsApiError
          ? err.message
          : 'Unable to verify password. Please check your connection and try again.'
      setError(msg)
      throw err
    } finally {
      setSubmitting(false)
    }
  }, [])

  const logout = useCallback(() => lock(), [lock])
  const handleUnauthorized = useCallback(
    () => lock('Your session has expired. Please enter the password again.'),
    [lock],
  )

  return {
    status,
    token: session?.token ?? null,
    expiresAt: session?.expiresAt ?? null,
    error,
    submitting,
    login,
    logout,
    handleUnauthorized,
  }
}
