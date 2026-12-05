// Structured JSON logs (visible in Workers Logs). Never log phone numbers, names, image data or secrets.
type LogValue = string | number | boolean | null | undefined
export type LogFields = Record<string, LogValue>

// Belt and braces: drop fields that might carry personal data even if a caller passes them by mistake.
const BLOCKED = new Set(['phone', 'altPhone', 'name', 'studentName', 'fatherName', 'motherName', 'image', 'photo', 'b64', 'apiKey', 'token'])

export type Logger = {
  info: (event: string, fields?: LogFields) => void
  warn: (event: string, fields?: LogFields) => void
  error: (event: string, fields?: LogFields) => void
}

export function createLogger(requestId: string): Logger {
  const emit = (level: 'info' | 'warn' | 'error', event: string, fields: LogFields = {}) => {
    const safe: LogFields = {}
    for (const [k, v] of Object.entries(fields)) if (!BLOCKED.has(k)) safe[k] = v
    const line = JSON.stringify({ level, event, requestId, ...safe })
    if (level === 'error') console.error(line)
    else if (level === 'warn') console.warn(line)
    else console.log(line)
  }
  return {
    info: (e, f) => emit('info', e, f),
    warn: (e, f) => emit('warn', e, f),
    error: (e, f) => emit('error', e, f),
  }
}

/** Error name/code only: messages from upstream APIs can echo request content. */
export function errorCode(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err && typeof err.code === 'string') return err.code
  if (err instanceof Error) return err.name
  return 'unknown'
}
