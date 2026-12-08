// Queue consumer that paints the future poster. Queue consumers get up to 15 minutes of
// wall time, unlike ctx.waitUntil (30 s after the response), which is too short for image edits.
import { isProfessionId, posterPrompt } from '../config/professions'
import { getApplication, nowIso, type ApplicationRow } from '../db'
import { createLogger, errorCode, type Logger } from '../log'
import { generatePosterImage, OpenAIError } from '../services/openai'

export type PosterJob = { applicationId: string; attempt: number }

async function setFailed(env: Env, app: ApplicationRow, attempt: number, code: string) {
  await env.ADMISSIONS_DB.prepare(
    `UPDATE applications SET poster_status = 'failed', poster_error = ?2, updated_at = ?3
     WHERE id = ?1 AND poster_attempts = ?4 AND poster_status != 'ready'`,
  )
    .bind(app.id, code, nowIso(), attempt)
    .run()
}

async function runPosterJob(env: Env, job: PosterJob, log: Logger): Promise<void> {
  const app = await getApplication(env.ADMISSIONS_DB, job.applicationId)
  // Ignore stale or duplicate messages (a newer attempt exists, or it already finished).
  if (!app || app.poster_attempts !== job.attempt || app.poster_status === 'ready') {
    log.info('poster_job_skipped', { attempt: job.attempt })
    return
  }
  if (!app.photo_key || !isProfessionId(app.profession)) return setFailed(env, app, job.attempt, 'missing_input')

  const photo = await env.ADMISSION_MEDIA.get(app.photo_key)
  if (!photo) return setFailed(env, app, job.attempt, 'photo_missing')

  const started = Date.now()
  try {
    const bytes = await generatePosterImage(
      env,
      {
        data: await photo.arrayBuffer(),
        type: photo.httpMetadata?.contentType ?? 'image/jpeg',
        filename: app.photo_key.split('/').pop() ?? 'photo.jpg',
      },
      posterPrompt(app.profession),
    )
    const key = `posters/${app.id}.jpg`
    await env.ADMISSION_MEDIA.put(key, bytes, { httpMetadata: { contentType: 'image/jpeg' } })
    // A job that finishes after the 5.5-minute "stale" cut-off still counts.
    await env.ADMISSIONS_DB.prepare(
      `UPDATE applications SET poster_status = 'ready', poster_key = ?2, poster_error = NULL, updated_at = ?3
       WHERE id = ?1 AND poster_attempts = ?4`,
    )
      .bind(app.id, key, nowIso(), job.attempt)
      .run()
    log.info('poster_ready', { attempt: job.attempt, ms: Date.now() - started, bytes: bytes.length })
  } catch (err) {
    log.warn('poster_failed', {
      attempt: job.attempt,
      code: errorCode(err),
      status: err instanceof OpenAIError ? err.status : null,
      param: err instanceof OpenAIError ? err.param : null,
      ms: Date.now() - started,
    })
    await setFailed(env, app, job.attempt, errorCode(err).slice(0, 60))
  }
}

export async function handlePosterQueue(batch: MessageBatch<PosterJob>, env: Env): Promise<void> {
  for (const message of batch.messages) {
    const log = createLogger(`queue-${message.id}`)
    try {
      await runPosterJob(env, message.body, log)
    } catch (err) {
      log.error('poster_job_crashed', { code: errorCode(err) })
    }
    // The parent retries from the page (max 3), so the queue never redelivers.
    message.ack()
  }
}
