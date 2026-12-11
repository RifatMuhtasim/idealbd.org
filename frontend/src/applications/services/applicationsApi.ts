import {
  adminAuthResponseSchema,
  adminAuthVerifyResponseSchema,
  apiErrorSchema,
  type DocumentKind,
} from '../../../shared/schemas'
import type {
  AdminSession,
  ApplicationListResponse,
  ApplicationProfile,
  ApplicationsQuery,
} from '../types/application'

export class ApplicationsApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ApplicationsApiError'
    this.status = status
    this.code = code
  }
}

async function parseError(res: Response): Promise<ApplicationsApiError> {
  try {
    const json = await res.json()
    const parsed = apiErrorSchema.safeParse(json)
    if (parsed.success) {
      return new ApplicationsApiError(res.status, parsed.data.error.code, parsed.data.error.message)
    }
  } catch {
    // ignore non-JSON error body
  }
  return new ApplicationsApiError(res.status, 'internal', `Request failed (${res.status})`)
}

export async function authenticateApplications(password: string): Promise<AdminSession> {
  const res = await fetch('/api/applications/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  })
  if (!res.ok) throw await parseError(res)
  const data = await res.json()
  return adminAuthResponseSchema.parse(data)
}

export async function verifyApplicationsToken(token: string, signal?: AbortSignal): Promise<{ ok: true; expiresAt: number }> {
  const res = await fetch('/api/applications/auth/verify', {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  })
  if (!res.ok) throw await parseError(res)
  const data = await res.json()
  return adminAuthVerifyResponseSchema.parse(data)
}

export async function fetchApplications(
  token: string,
  query: ApplicationsQuery,
  signal?: AbortSignal,
): Promise<ApplicationListResponse> {
  const params = new URLSearchParams()
  if (query.q) params.set('q', query.q)
  if (query.classId && query.classId !== 'all') params.set('classId', query.classId)
  if (query.status && query.status !== 'all') params.set('status', query.status)
  if (query.page) params.set('page', String(query.page))
  if (query.pageSize) params.set('pageSize', String(query.pageSize))

  const qs = params.toString()
  const res = await fetch(`/api/applications${qs ? `?${qs}` : ''}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  })
  if (!res.ok) throw await parseError(res)
  return (await res.json()) as ApplicationListResponse
}

export async function fetchApplicationProfile(
  token: string,
  id: string,
  signal?: AbortSignal,
): Promise<ApplicationProfile> {
  const res = await fetch(`/api/applications/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  })
  if (!res.ok) throw await parseError(res)
  return (await res.json()) as ApplicationProfile
}

export function photoEndpoint(id: string, download = false): string {
  return `/api/applications/${encodeURIComponent(id)}/photo${download ? '?download=1' : ''}`
}

export function documentEndpoint(id: string, kind: DocumentKind, download = false): string {
  return `/api/applications/${encodeURIComponent(id)}/documents/${encodeURIComponent(kind)}${download ? '?download=1' : ''}`
}

export async function fetchProtectedBlob(
  token: string,
  url: string,
  signal?: AbortSignal,
): Promise<{ blob: Blob; filename: string | null; contentType: string }> {
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  })
  if (!res.ok) throw await parseError(res)
  const disposition = res.headers.get('Content-Disposition') ?? ''
  const match = disposition.match(/filename="([^"]+)"/i)
  const filename = match?.[1] ?? null
  const contentType = res.headers.get('Content-Type') ?? 'application/octet-stream'
  const blob = await res.blob()
  return { blob, filename, contentType }
}

