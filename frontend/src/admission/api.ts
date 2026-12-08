// Typed client for the admission Worker API (worker/). Every call has a timeout and
// retries transient failures; responses are validated with the shared zod schemas.
import type { z } from 'zod'
import type { Lang } from '../../shared/i18n'
import {
  apiErrorSchema,
  applicationResponseSchema,
  configResponseSchema,
  documentResponseSchema,
  okResponseSchema,
  photoResponseSchema,
  posterResponseSchema,
  roadmapResponseSchema,
  sessionResponseSchema,
  type ApplicationFormInput,
  type DocumentKind,
  type SessionRequest,
  type TestResults,
} from '../../shared/schemas'

/** Client-side failure kinds, plus the server's error codes. */
export type ApiErrorKind = 'offline' | 'network' | 'timeout' | 'invalid_response' | 'server' | (string & {})

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status: number

  constructor(kind: ApiErrorKind, status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind
    this.status = status
  }
}

type RequestOptions<T> = {
  method?: 'GET' | 'POST' | 'DELETE'
  body?: unknown
  schema: z.ZodType<T>
  timeoutMs?: number
  /** Extra attempts after the first, for network errors, timeouts and 502/503/504. */
  retries?: number
  signal?: AbortSignal
}

const RETRYABLE_STATUS = new Set([502, 503, 504])

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function isOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false
}

async function request<T>(path: string, opts: RequestOptions<T>): Promise<T> {
  const { method = 'GET', body, schema, timeoutMs = 15_000, retries = 2, signal } = opts
  let lastError: ApiError = new ApiError('network', 0, 'request_failed')

  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) await sleep(Math.min(4000, 600 * 2 ** (attempt - 1)) + Math.random() * 300)
    if (signal?.aborted) throw new ApiError('aborted', 0, 'aborted')
    if (isOffline()) {
      lastError = new ApiError('offline', 0, 'offline')
      continue
    }

    // AbortSignal.any/timeout are not everywhere yet on older Android WebViews.
    const controller = new AbortController()
    let timedOut = false
    const timer = setTimeout(() => {
      timedOut = true
      controller.abort()
    }, timeoutMs)
    const onAbort = () => controller.abort()
    signal?.addEventListener('abort', onAbort, { once: true })

    try {
      const isForm = body instanceof FormData
      const res = await fetch(path, {
        method,
        headers: body === undefined || isForm ? undefined : { 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
        signal: controller.signal,
        credentials: 'same-origin',
      })
      const json: unknown = await res.json().catch(() => null)

      if (!res.ok) {
        const parsed = apiErrorSchema.safeParse(json)
        lastError = parsed.success
          ? new ApiError(parsed.data.error.code, res.status, parsed.data.error.message)
          : new ApiError('server', res.status, `http_${res.status}`)
        if (RETRYABLE_STATUS.has(res.status)) continue
        throw lastError
      }

      const parsed = schema.safeParse(json)
      if (!parsed.success) throw new ApiError('invalid_response', res.status, 'invalid_response')
      return parsed.data
    } catch (err) {
      if (err instanceof ApiError) throw err
      if (signal?.aborted) throw new ApiError('aborted', 0, 'aborted')
      lastError = timedOut ? new ApiError('timeout', 0, 'timeout') : new ApiError('network', 0, 'network_error')
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
    }
  }
  throw lastError
}

export const api = {
  getConfig: () => request('/api/config', { schema: configResponseSchema, timeoutMs: 8000 }),

  /** Creates a draft, or updates it when applicationId is passed and it is still a draft. */
  saveSession: (body: SessionRequest) =>
    request('/api/session', { method: 'POST', body, schema: sessionResponseSchema }),

  uploadPhoto: (applicationId: string, photo: Blob) => {
    const form = new FormData()
    form.set('applicationId', applicationId)
    form.set('photo', photo, 'photo.jpg')
    return request('/api/photo', { method: 'POST', body: form, schema: photoResponseSchema, timeoutMs: 45_000 })
  },

  deletePhoto: (applicationId: string) =>
    request(`/api/photo/${applicationId}`, { method: 'DELETE', schema: okResponseSchema, retries: 1 }),

  /** Optional document (photo or PDF) for the admission form. */
  uploadDocument: (applicationId: string, kind: DocumentKind, file: Blob, filename: string) => {
    const form = new FormData()
    form.set('applicationId', applicationId)
    form.set('kind', kind)
    form.set('file', file, filename)
    return request('/api/document', { method: 'POST', body: form, schema: documentResponseSchema, timeoutMs: 60_000, retries: 1 })
  },

  deleteDocument: (applicationId: string, kind: DocumentKind) =>
    request(`/api/document/${applicationId}/${kind}`, { method: 'DELETE', schema: okResponseSchema, retries: 1 }),

  saveResults: (applicationId: string, results: TestResults) =>
    request('/api/results', { method: 'POST', body: { applicationId, results }, schema: okResponseSchema }),

  /** The server waits up to 20 s for the AI and falls back to a template, so allow a bit more. */
  getRoadmap: (applicationId: string, lang: Lang) =>
    request('/api/roadmap', {
      method: 'POST',
      body: { applicationId, lang },
      schema: roadmapResponseSchema,
      timeoutMs: 30_000,
      retries: 1,
    }),

  startPoster: (applicationId: string) =>
    request('/api/poster', { method: 'POST', body: { applicationId }, schema: posterResponseSchema }),

  getPoster: (applicationId: string, signal?: AbortSignal) =>
    request(`/api/poster/${applicationId}`, { schema: posterResponseSchema, timeoutMs: 10_000, retries: 0, signal }),

  submitApplication: (body: {
    applicationId: string
    idempotencyKey: string
    turnstileToken: string
    lang: Lang
    form: ApplicationFormInput
  }) =>
    request('/api/applications', {
      method: 'POST',
      body,
      schema: applicationResponseSchema,
      timeoutMs: 20_000,
      retries: 2,
    }),
}

/** Maps any error to a friendly, translated message. */
export function errorMessage(
  err: unknown,
  messages: { network: string; timeout: string; rateLimited: string; server: string; offline: string },
): string {
  if (!(err instanceof ApiError)) return messages.server
  switch (err.kind) {
    case 'offline':
      return messages.offline
    case 'network':
      return messages.network
    case 'timeout':
      return messages.timeout
    case 'rate_limited':
    case 'attempts_exceeded':
      return messages.rateLimited
    default:
      return messages.server
  }
}
