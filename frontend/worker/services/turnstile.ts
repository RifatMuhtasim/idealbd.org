const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

/**
 * Verifies a Turnstile token. The idempotency key lets a retried submit re-verify the same token.
 * Returns false on any failure (missing secret, network, invalid token).
 */
export async function verifyTurnstile(
  secret: string | undefined,
  token: string,
  ip: string,
  idempotencyKey: string,
): Promise<boolean> {
  if (!secret) return false
  const form = new FormData()
  form.set('secret', secret)
  form.set('response', token)
  if (ip) form.set('remoteip', ip)
  form.set('idempotency_key', idempotencyKey)
  try {
    const res = await fetch(SITEVERIFY, { method: 'POST', body: form, signal: AbortSignal.timeout(10_000) })
    if (!res.ok) return false
    const data: { success?: boolean } = await res.json()
    return data.success === true
  } catch {
    return false
  }
}
