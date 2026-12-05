import { useRef, useState } from 'react'
import { useLang } from '../../lang-context'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import { compressImage } from '../lib/image'
import CameraCapture from './CameraCapture'

export type PhotoChoice =
  | { kind: 'none' }
  | { kind: 'existing'; url: string }
  | { kind: 'new'; blob: Blob; previewUrl: string }

type Props = {
  value: PhotoChoice
  onChange: (next: PhotoChoice) => void
  disabled?: boolean
}

const hasCamera = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

/** Optional photo: gallery upload or camera, with preview, Retake and Remove. Compresses before upload. */
export default function PhotoPicker({ value, onChange, disabled }: Props) {
  const { t } = useLang()
  const p = t.admissionFlow.student.photo
  const galleryRef = useRef<HTMLInputElement>(null)
  const captureRef = useRef<HTMLInputElement>(null)
  const [cameraOpen, setCameraOpen] = useState(false)
  const [lastSource, setLastSource] = useState<'gallery' | 'camera'>('gallery')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = async (file: Blob | undefined, alreadyCompressed = false) => {
    if (!file) return
    setProcessing(true)
    setError(null)
    try {
      const blob = alreadyCompressed ? file : (await compressImage(file)).blob
      onChange({ kind: 'new', blob, previewUrl: URL.createObjectURL(blob) })
    } catch {
      setError(p.readError)
    } finally {
      setProcessing(false)
    }
  }

  const openCamera = () => {
    setLastSource('camera')
    if (hasCamera()) setCameraOpen(true)
    else captureRef.current?.click()
  }

  const openGallery = () => {
    setLastSource('gallery')
    galleryRef.current?.click()
  }

  const previewUrl = value.kind === 'new' ? value.previewUrl : value.kind === 'existing' ? value.url : null

  return (
    <section aria-labelledby="photo-title" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
      <h2 id="photo-title" className="font-bold">
        {p.title}
        <span className="ml-1.5 text-sm font-semibold text-ink/50">({t.admissionFlow.common.optional})</span>
      </h2>
      <p className="mt-1 text-sm text-ink/60">{p.hint}</p>

      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          void handleFile(e.target.files?.[0])
          e.target.value = ''
        }}
      />
      <input
        ref={captureRef}
        type="file"
        accept="image/*"
        capture="user"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          void handleFile(e.target.files?.[0])
          e.target.value = ''
        }}
      />

      <div className="mt-4">
        {processing ? (
          <p className="flex min-h-32 items-center gap-2 font-semibold text-ink/70" role="status">
            <Spinner /> {p.processing}
          </p>
        ) : previewUrl ? (
          <div className="flex flex-wrap items-center gap-4">
            <img
              src={previewUrl}
              alt={p.previewAlt}
              width={128}
              height={128}
              className="h-32 w-32 rounded-3xl object-cover shadow-md ring-4 ring-sun/60"
            />
            <div className="flex flex-col gap-2">
              <Button variant="secondary" disabled={disabled} onClick={lastSource === 'camera' ? openCamera : openGallery}>
                🔁 {p.retake}
              </Button>
              <Button variant="ghost" disabled={disabled} onClick={() => onChange({ kind: 'none' })}>
                🗑️ {p.remove}
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="secondary" disabled={disabled} onClick={openGallery} icon={<span aria-hidden>🖼️</span>}>
              {p.upload}
            </Button>
            <Button variant="secondary" disabled={disabled} onClick={openCamera} icon={<span aria-hidden>📷</span>}>
              {p.camera}
            </Button>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-coral">
          ⚠️ {error}
        </p>
      )}
      {value.kind === 'none' && !processing && <p className="mt-3 text-sm text-ink/60">💡 {p.noPhotoNote}</p>}

      {cameraOpen && (
        <CameraCapture
          onCancel={() => setCameraOpen(false)}
          onUnavailable={() => {
            setCameraOpen(false)
            captureRef.current?.click()
          }}
          onCapture={(blob) => {
            setCameraOpen(false)
            void handleFile(blob, true)
          }}
        />
      )}
    </section>
  )
}
