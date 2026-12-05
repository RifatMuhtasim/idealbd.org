import type { Context } from 'hono'
import type { AppEnv } from '../env'

export function clientIp(c: Context<AppEnv>): string {
  return c.req.header('cf-connecting-ip') ?? ''
}

/** Salted SHA-256 of the client IP, so raw IPs are never stored. */
export async function ipHash(c: Context<AppEnv>): Promise<string> {
  const data = new TextEncoder().encode(`${c.env.IP_HASH_SALT ?? ''}:${clientIp(c)}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest).slice(0, 16), (b) => b.toString(16).padStart(2, '0')).join('')
}
