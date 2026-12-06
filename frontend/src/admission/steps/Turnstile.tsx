import { CircleAlert } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Spinner from '../components/Spinner'

type TurnstileOptions = {
  sitekey: string
  callback: (token: string) => void
  'expired-callback': () => void
  'error-callback': () => void
  language?: string
  theme?: 'light' | 'dark' | 'auto'
  size?: 'normal' | 'flexible' | 'compact'
}

type TurnstileApi = {
  render: (el: HTMLElement, opts: TurnstileOptions) => string
  reset: (id: string) => void
  remove: (id: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let scriptPromise: Promise<TurnstileApi> | null = null

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SCRIPT_URL
    s.async = true
    s.defer = true
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile_missing')))
    s.onerror = () => {
      scriptPromise = null
      reject(new Error('turnstile_load_failed'))
    }
    document.head.appendChild(s)
  })
  return scriptPromise
}

type Props = {
  siteKey: string | null
  label: string
  errorText: string
  /** Increment to get a fresh token (e.g. after the server rejected one). */
  resetKey: number
  onToken: (token: string | null) => void
}

/** Cloudflare Turnstile, loaded only on the form step. */
export default function Turnstile({ siteKey, label, errorText, resetKey, onToken }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const widget = useRef<string | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const tokenCb = useRef(onToken)
  useEffect(() => {
    tokenCb.current = onToken
  }, [onToken])

  useEffect(() => {
    if (!siteKey) return
    let cancelled = false
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !box.current) return
        widget.current = ts.render(box.current, {
          sitekey: siteKey,
          theme: 'light',
          size: 'flexible',
          callback: (token) => tokenCb.current(token),
          'expired-callback': () => tokenCb.current(null),
          'error-callback': () => {
            tokenCb.current(null)
            setState('error')
          },
        })
        setState('ready')
      })
      .catch(() => !cancelled && setState('error'))
    return () => {
      cancelled = true
      if (widget.current && window.turnstile) window.turnstile.remove(widget.current)
      widget.current = null
    }
  }, [siteKey])

  useEffect(() => {
    if (resetKey > 0 && widget.current && window.turnstile) {
      tokenCb.current(null)
      window.turnstile.reset(widget.current)
    }
  }, [resetKey])

  return (
    <div aria-label={label} role="group">
      {state === 'loading' && (
        <p className="flex min-h-16 items-center gap-2 text-sm text-ink/70">
          <Spinner className="h-4 w-4" /> {label}
        </p>
      )}
      {state === 'error' && (
        <p role="alert" className="flex items-start gap-1.5 text-sm font-semibold text-danger">
          <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          {errorText}
        </p>
      )}
      <div ref={box} className="min-h-0" />
    </div>
  )
}
