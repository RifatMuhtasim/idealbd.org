import type { Context, MiddlewareHandler } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import type { ContentfulStatusCode } from 'hono/utils/http-status'
import type { z } from 'zod'
import type { ApiErrorCode } from '../shared/schemas'
import type { AppEnv } from './env'
import { createLogger } from './log'

/** Thrown by handlers; turned into `{ error: { code, message } }` by the error handler. */
export class HttpError extends Error {
  readonly status: ContentfulStatusCode
  readonly code: ApiErrorCode

  constructor(status: ContentfulStatusCode, code: ApiErrorCode, message: string) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.code = code
  }
}

export function jsonError(c: Context, status: ContentfulStatusCode, code: ApiErrorCode, message: string) {
  return c.json({ error: { code, message } }, status)
}

/** Validates a value with a zod schema, or throws a 400 that names the first bad field. */
export function parseWith<T>(schema: z.ZodType<T>, value: unknown, label = 'body'): T {
  const result = schema.safeParse(value)
  if (!result.success) {
    const issue = result.error.issues[0]
    const where = issue?.path.length ? issue.path.join('.') : label
    throw new HttpError(400, 'bad_request', `Invalid ${where}: ${issue?.message ?? 'invalid'}`)
  }
  return result.data
}

export async function readJson<T>(c: Context<AppEnv>, schema: z.ZodType<T>): Promise<T> {
  let body: unknown
  try {
    body = await c.req.json()
  } catch {
    throw new HttpError(400, 'bad_request', 'Request body must be JSON')
  }
  return parseWith(schema, body)
}

/** Small JSON bodies only. */
export const jsonLimit = bodyLimit({
  maxSize: 32 * 1024,
  onError: (c) => jsonError(c, 413, 'payload_too_large', 'Request body is too large'),
})

/** Request id, structured access log, and safe default headers for every API response. */
export const requestContext: MiddlewareHandler<AppEnv> = async (c, next) => {
  const requestId = c.req.header('cf-ray') ?? crypto.randomUUID()
  const log = createLogger(requestId)
  c.set('requestId', requestId)
  c.set('log', log)
  const started = Date.now()
  await next()
  c.header('X-Request-Id', requestId)
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('Referrer-Policy', 'no-referrer')
  if (!c.res.headers.has('Cache-Control')) c.header('Cache-Control', 'no-store')
  log.info('request', {
    method: c.req.method,
    // Ids are not personal data, but masking keeps logs easy to group.
    path: c.req.path.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, ':id'),
    status: c.res.status,
    ms: Date.now() - started,
  })
}
