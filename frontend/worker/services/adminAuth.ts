import type { MiddlewareHandler } from 'hono'
import type { AppEnv } from '../env'
import { HttpError } from '../http'

const TOKEN_TTL_SECONDS = 12 * 60 * 60
const enc = new TextEncoder()
const dec = new TextDecoder()

type TokenPayload = {
  v: 1
  iat: number
  exp: number
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(input: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(input)) return null
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4)
  try {
    const binary = atob(padded)
    const out = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i)
    return out
  } catch {
    return null
  }
}

async function sha256(text: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(text)))
}

/** Constant-time password comparison via fixed-length SHA-256 digests. */
export async function verifySharedPassword(input: string, expected: string): Promise<boolean> {
  if (!expected) return false
  const [a, b] = await Promise.all([sha256(input), sha256(expected)])
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  return diff === 0
}

async function signingKey(env: Env): Promise<CryptoKey> {
  const secret = (env as Env & { APPLICATIONS_TOKEN_SECRET?: string }).APPLICATIONS_TOKEN_SECRET
  const material = secret || `${env.APPLICATIONS_ADMIN_PASSWORD}:${env.IP_HASH_SALT ?? ''}:iks-admin-v1`
  return crypto.subtle.importKey('raw', enc.encode(material), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

export async function issueAdminToken(env: Env): Promise<{ token: string; expiresAt: number }> {
  const now = Math.floor(Date.now() / 1000)
  const expiresAt = now + TOKEN_TTL_SECONDS
  const payload: TokenPayload = { v: 1, iat: now, exp: expiresAt }
  const payloadB64 = toBase64Url(enc.encode(JSON.stringify(payload)))
  const key = await signingKey(env)
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(payloadB64)))
  return { token: `${payloadB64}.${toBase64Url(sig)}`, expiresAt }
}

export async function verifyAdminToken(env: Env, token: string): Promise<TokenPayload | null> {
  if (!env.APPLICATIONS_ADMIN_PASSWORD) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [payloadB64, sigB64] = parts
  const sigBytes = fromBase64Url(sigB64)
  const payloadBytes = fromBase64Url(payloadB64)
  if (!sigBytes || !payloadBytes) return null

  const key = await signingKey(env)
  const validSig = await crypto.subtle.verify('HMAC', key, sigBytes as BufferSource, enc.encode(payloadB64))
  if (!validSig) return null

  try {
    const parsed = JSON.parse(dec.decode(payloadBytes)) as Partial<TokenPayload>
    if (parsed.v !== 1 || typeof parsed.exp !== 'number' || typeof parsed.iat !== 'number') return null
    const now = Math.floor(Date.now() / 1000)
    if (parsed.exp <= now) return null
    return { v: 1, iat: parsed.iat, exp: parsed.exp }
  } catch {
    return null
  }
}

export const requireAdminAuth: MiddlewareHandler<AppEnv> = async (c, next) => {
  if (!c.env.APPLICATIONS_ADMIN_PASSWORD) {
    throw new HttpError(503, 'unavailable', 'Application management access is not configured')
  }
  const authHeader = c.req.header('Authorization') ?? ''
  const match = authHeader.match(/^Bearer\s+(.+)$/i)
  const token = match?.[1]?.trim()
  if (!token) {
    throw new HttpError(401, 'unauthorized', 'Authentication required')
  }
  const payload = await verifyAdminToken(c.env, token)
  if (!payload) {
    throw new HttpError(401, 'unauthorized', 'Session expired or invalid')
  }
  c.set('adminExp', payload.exp)
  await next()
}

