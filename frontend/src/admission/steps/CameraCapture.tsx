import { SwitchCamera } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../../lang-context'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import { drawToJpeg } from '../lib/image'

type Props = {
  onCapture: (blob: Blob) => void
  onCancel: () => void
  /** Camera blocked or missing: fall back to the system camera picker. */
  onUnavailable: () => void
}

/** Full-screen camera with a front/back toggle. Uses getUserMedia; the parent falls back to capture="user". */
export default function CameraCapture({ onCapture, onCancel, onUnavailable }: Props) {
  const { t } = useLang()
  const c = t.admissionFlow.student.camera
  const videoRef = useRef<HTMLVideoElement>(null)
  const captureRef = useRef<HTMLButtonElement>(null)
  const [facing, setFacing] = useState<'user' | 'environment'>('user')
  const [status, setStatus] = useState<'starting' | 'ready' | 'error'>('starting')
  const [canSwitch, setCanSwitch] = useState(false)
  const [capturing, setCapturing] = useState(false)

  useEffect(() => {
    let stream: MediaStream | null = null
    let cancelled = false
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false })
      .then(async (s) => {
        if (cancelled) {
          s.getTracks().forEach((tr) => tr.stop())
          return
        }
        stream = s
        const video = videoRef.current
        if (video) {
          video.srcObject = s
          await video.play().catch(() => undefined)
        }
        setStatus('ready')
        const devices = await navigator.mediaDevices.enumerateDevices().catch(() => [])
        if (!cancelled) setCanSwitch(devices.filter((d) => d.kind === 'videoinput').length > 1)
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
      stream?.getTracks().forEach((tr) => tr.stop())
    }
  }, [facing])

  useEffect(() => {
    if (status === 'ready') captureRef.current?.focus()
  }, [status])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  const capture = async () => {
    const video = videoRef.current
    if (!video || !video.videoWidth) return
    setCapturing(true)
    try {
      const { blob } = await drawToJpeg(video, video.videoWidth, video.videoHeight)
      onCapture(blob)
    } catch {
      setStatus('error')
    } finally {
      setCapturing(false)
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="camera-title"
      className="fixed inset-0 z-[70] flex flex-col bg-ink text-white"
    >
      <div className="flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
        <h2 id="camera-title" className="font-display text-xl font-bold">
          {c.title}
        </h2>
        <button type="button" onClick={onCancel} className="min-h-12 rounded-xl px-4 font-semibold hover:bg-white/10">
          {c.cancel}
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        <video
          ref={videoRef}
          playsInline
          muted
          className={`h-full w-full object-cover ${facing === 'user' ? '-scale-x-100' : ''} ${status === 'ready' ? '' : 'opacity-0'}`}
        />
        {status === 'ready' && (
          <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="aspect-[3/4] w-3/4 max-w-sm rounded-[45%] border-4 border-dashed border-white/60" />
          </div>
        )}
        {status === 'starting' && (
          <p className="absolute flex items-center gap-2 font-semibold" role="status">
            <Spinner /> {c.starting}
          </p>
        )}
        {status === 'error' && (
          <div className="absolute max-w-xs space-y-4 px-6 text-center" role="alert">
            <p className="font-semibold">{c.unavailable}</p>
            <Button onClick={onUnavailable}>{t.admissionFlow.student.photo.upload}</Button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-6 px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <p className="sr-only">{c.hint}</p>
        <span className="w-24" aria-hidden />
        <button
          ref={captureRef}
          type="button"
          onClick={capture}
          disabled={status !== 'ready' || capturing}
          aria-label={c.capture}
          className="grid h-20 w-20 place-items-center rounded-full bg-white ring-4 ring-white/40 transition active:scale-95 disabled:opacity-40"
        >
          <span className="h-16 w-16 rounded-full border-4 border-ink/10 bg-white" />
        </button>
        <span className="w-24">
          {canSwitch && (
            <button
              type="button"
              onClick={() => {
                setStatus('starting')
                setFacing((f) => (f === 'user' ? 'environment' : 'user'))
              }}
              className="inline-flex min-h-12 items-center gap-1.5 rounded-xl bg-white/10 px-3 text-sm font-semibold hover:bg-white/20"
            >
              <SwitchCamera aria-hidden className="h-4 w-4" />
              {c.switch}
            </button>
          )}
        </span>
      </div>
    </div>,
    document.body,
  )
}
