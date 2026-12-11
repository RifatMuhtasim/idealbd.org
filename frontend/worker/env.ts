import type { Logger } from './log'

/** Hono environment: Cloudflare bindings (see wrangler.jsonc) plus per-request values. */
export type AppEnv = {
  Bindings: Env
  Variables: { requestId: string; log: Logger; adminExp?: number }
}
