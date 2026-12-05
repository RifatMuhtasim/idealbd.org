/**
 * Fixed-window counters in D1 (the rate-limit binding only supports 10 s / 60 s windows,
 * and we need hourly and daily limits). Returns true while the caller is within the limit.
 */
export async function consume(db: D1Database, key: string, limit: number, windowSec: number): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000)
  const bucket = Math.floor(now / windowSec)
  const row = await db
    .prepare(
      `INSERT INTO rate_limits (key, count, expires_at) VALUES (?1, 1, ?2)
       ON CONFLICT(key) DO UPDATE SET count = count + 1
       RETURNING count`,
    )
    .bind(`${key}:${bucket}`, (bucket + 1) * windowSec)
    .first<{ count: number }>()
  return (row?.count ?? 1) <= limit
}

/** Deletes expired counters. Called now and then in the background. */
export function cleanupRateLimits(db: D1Database): Promise<D1Result> {
  return db.prepare('DELETE FROM rate_limits WHERE expires_at < ?1').bind(Math.floor(Date.now() / 1000)).run()
}
