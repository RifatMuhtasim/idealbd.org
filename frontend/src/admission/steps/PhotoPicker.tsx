import { Camera, CircleAlert, CircleCheck, ImageUp, RotateCcw, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLang } from '../../lang-context'
import { api, ApiError } from '../api'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import { compressImage } from '../lib/image'
import { useAdmission } from '../state/admission-context'
import CameraCapture from './CameraCapture'

const MAX_BYTES = 5 * 1024 * 1024
const hasCamera = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

type Props = {
  onBusyChange: (busy: boolean) => void
  error?: string
  disabled?: boolean
}

/** Mandatory student photo on the admission form: gallery upload or camera, uploaded immediately. */
export default function PhotoPicker({ onBusyChange, error: externalError, disabled }: Props) {
  const { state, dispatch } = useAdmission()
  const { t } = useLang()
  const p = t.admissionFlow.student.photo
  const galleryRef = useRef<HTMLInputElement>(null)
  const captureRef = useRef<HTMLInputElement>(null)
  const [cameraOpen, setCameraOpen] = useState(false)
  const [lastSource, setLastSource] = useState<'gallery' | 'camera'>('gallery')
  const [busy, setBusy] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const applicationId = state.applicationId

  useEffect(() => onBusyChange(busy), [busy, onBusyChange])

  const handleFile = async (file: Blob | undefined, alreadyCompressed = false) => {
    if (!file || !applicationId) return
    setBusy(true)
    setUploadError(null)
    try {
      const blob = alreadyCompressed ? file : (await compressImage(file)).blob
      if (blob.size > MAX_BYTES) {
        setUploadError(t.admissionFlow.form.documents.tooLarge)
        return
      }
      const res = await api.uploadPhoto(applicationId, blob)
      dispatch({ type: 'photo/set', photoUrl: `${res.photoUrl}?v=${Date.now()}` })
    } catch (err) {
      if (err instanceof ApiError && err.kind === 'payload_too_large') {
        setUploadError(t.admissionFlow.form.documents.tooLarge)
      } else if (err instanceof ApiError && err.kind === 'unsupported_media') {
        setUploadError(p.readError)
      } else {
        setUploadError(p.uploadError)
      }
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    if (!applicationId) return
    setBusy(true)
    setUploadError(null)
    try {
      await api.deletePhoto(applicationId)
      dispatch({ type: 'photo/set', photoUrl: null })
    } catch {
      setUploadError(p.uploadError)
    } finally {
      setBusy(false)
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

  const shownError = uploadError ?? externalError
  const uploaded = !!state.photoUrl

  return (
    <section
      aria-labelledby="photo-title"
      className={`rounded-2xl bg-white p-5 ring-1 sm:p-6 ${shownError ? 'ring-danger' : uploaded ? 'ring-leaf-700/40' : 'ring-brand-100'}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="photo-title" className="font-display text-xl font-bold text-ink">
          {p.title}
        </h2>
        {uploaded && !busy && (
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-leaf-700">
            <CircleCheck aria-hidden className="h-4 w-4" />
            {t.admissionFlow.form.documents.uploaded}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-ink/70">{p.hint}</p>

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
        {busy ? (
          <p className="flex min-h-32 items-center gap-2 font-semibold text-ink/70" role="status">
            <Spinner /> {p.processing}
          </p>
        ) : state.photoUrl ? (
          <div className="flex flex-wrap items-center gap-4">
            <img
              src={state.photoUrl}
              alt={p.previewAlt}
              width={128}
              height={128}
              className="h-32 w-32 rounded-2xl object-cover ring-4 ring-brand-200"
            />
            <div className="flex flex-col gap-2">
              <Button
                variant="secondary"
                disabled={disabled}
                onClick={lastSource === 'camera' ? openCamera : openGallery}
                icon={<RotateCcw aria-hidden className="h-4 w-4" />}
              >
                {p.retake}
              </Button>
              <Button variant="ghost" disabled={disabled} onClick={() => void remove()} icon={<Trash2 aria-hidden className="h-4 w-4" />}>
                {p.remove}
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <Button
              id="photo-upload-btn"
              variant="secondary"
              disabled={disabled || !applicationId}
              onClick={openGallery}
              icon={<ImageUp aria-hidden className="h-5 w-5" />}
            >
              {p.upload}
            </Button>
            <Button
              variant="secondary"
              disabled={disabled || !applicationId}
              onClick={openCamera}
              icon={<Camera aria-hidden className="h-5 w-5" />}
            >
              {p.camera}
            </Button>
          </div>
        )}
      </div>

      {shownError && (
        <p role="alert" className="mt-3 flex items-start gap-1.5 text-sm font-semibold text-danger">
          <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          {shownError}
        </p>
      )}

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
