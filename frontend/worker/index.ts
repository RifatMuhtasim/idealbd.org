// Admission API for Ideal Kindergarten School. Only /api/* reaches this Worker
// (assets.run_worker_first); everything else is served from ./dist.
import { Hono } from 'hono'
import { HTTPException } from 'hono/http-exception'
import type { AppEnv } from './env'
import { HttpError, jsonError, requestContext } from './http'
import { handlePosterQueue, type PosterJob } from './jobs/poster'
import { errorCode } from './log'
import { applications } from './routes/applications'
import { config } from './routes/config'
import { documents } from './routes/documents'
import { media } from './routes/media'
import { photo } from './routes/photo'
import { poster } from './routes/poster'
import { results } from './routes/results'
import { roadmap } from './routes/roadmap'
import { session } from './routes/session'
import { cleanupRateLimits } from './services/rateLimit'

const app = new Hono<AppEnv>().basePath('/api')

app.use('*', requestContext)
app.use('*', async (c, next) => {
  await next()
  // Now and then, clear old rate-limit counters without slowing the request.
  if (Math.random() < 0.02) c.executionCtx.waitUntil(cleanupRateLimits(c.env.ADMISSIONS_DB).catch(() => undefined))
})

app.route('/', config)
app.route('/', session)
app.route('/', photo)
app.route('/', documents)
app.route('/', results)
app.route('/', roadmap)
app.route('/', poster)
app.route('/', media)
app.route('/', applications)

app.notFound((c) => jsonError(c, 404, 'not_found', 'Not found'))

app.onError((err, c) => {
  if (err instanceof HttpError) return jsonError(c, err.status, err.code, err.message)
  if (err instanceof HTTPException && err.status === 413) {
    return jsonError(c, 413, 'payload_too_large', 'Request body is too large')
  }
  c.get('log')?.error('unhandled_error', { code: errorCode(err) })
  return jsonError(c, 500, 'internal', 'Something went wrong. Please try again.')
})

export default {
  fetch: app.fetch,
  queue: (batch, env) => handlePosterQueue(batch, env),
} satisfies ExportedHandler<Env, PosterJob>
