import { Hono } from 'hono'
import type { AppEnv } from '../env'

export const config = new Hono<AppEnv>()

/** GET /api/config: public settings the browser needs (the Turnstile site key). */
config.get('/config', (c) => {
  c.header('Cache-Control', 'public, max-age=300')
  return c.json({ turnstileSiteKey: c.env.TURNSTILE_SITE_KEY })
})
