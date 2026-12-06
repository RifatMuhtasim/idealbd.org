import { ArrowRight, Lock } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { ClassId } from '../../../shared/classes'
import { normalizeBdPhone } from '../../../shared/phone'
import { classIdSchema, personNameSchema } from '../../../shared/schemas'
import { useLang } from '../../lang-context'
import { api, errorMessage } from '../api'
import Button from '../components/Button'
import Field from '../components/Field'
import { describedBy, inputClass } from '../components/field-utils'
import Notice from '../components/Notice'
import StepHeader from '../components/StepHeader'
import { useStepFocus } from '../hooks/useStepFocus'
import { useAdmission } from '../state/admission-context'
import ClassCards from './ClassCards'
import PhotoPicker, { type PhotoChoice } from './PhotoPicker'

type FieldName = 'name' | 'classId' | 'phone'

/** Starts downloading the activity code while the parent fills in this form. */
function usePrefetchActivity() {
  useEffect(() => {
    const load = () => void import('../test/TestStep')
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(load, { timeout: 3000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(load, 1500)
    return () => clearTimeout(id)
  }, [])
}

/** Step 1: student name, class, parent's phone and an optional photo. */
export default function StudentStep() {
  const { state, dispatch } = useAdmission()
  const { t, lang } = useLang()
  const s = t.admissionFlow.student
  const headingRef = useStepFocus()
  usePrefetchActivity()

  const [name, setName] = useState(state.student?.name ?? '')
  // "Apply for this class" links on the home page arrive as /admission?class=class3.
  const [params] = useSearchParams()
  const [classId, setClassId] = useState<ClassId | null>(() => {
    if (state.student?.classId) return state.student.classId
    const fromLink = classIdSchema.safeParse(params.get('class'))
    return fromLink.success ? fromLink.data : null
  })
  const [phone, setPhone] = useState(state.student?.phone ?? '')
  const [photo, setPhoto] = useState<PhotoChoice>(
    state.photoUrl ? { kind: 'existing', url: state.photoUrl } : { kind: 'none' },
  )
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  /** Set when the draft was saved but the photo upload failed. */
  const [photoFailedFor, setPhotoFailedFor] = useState<string | null>(null)
  /** Set synchronously, so a double tap can't create two drafts. */
  const inFlight = useRef(false)

  // Free the preview's memory when it is replaced or the step closes.
  const previewRef = useRef<string | null>(null)
  useEffect(() => {
    const url = photo.kind === 'new' ? photo.previewUrl : null
    if (previewRef.current && previewRef.current !== url) URL.revokeObjectURL(previewRef.current)
    previewRef.current = url
  }, [photo])
  useEffect(() => () => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current)
  }, [])

  const phoneNormalized = normalizeBdPhone(phone)
  const errors: Record<FieldName, string | undefined> = {
    name: personNameSchema.safeParse(name).success ? undefined : s.nameError,
    classId: classId ? undefined : s.classError,
    phone: phoneNormalized ? undefined : s.phoneError,
  }
  const shown = (f: FieldName) => (submitted || touched[f] ? errors[f] : undefined)
  const blur = (f: FieldName) => setTouched((prev) => ({ ...prev, [f]: true }))

  const finish = (applicationId: string, photoUrl: string | null) => {
    if (!classId || !phoneNormalized) return
    dispatch({
      type: 'student/saved',
      student: { name: name.trim(), classId, phone: phoneNormalized },
      applicationId,
      photoUrl,
    })
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (inFlight.current) return
    setSubmitted(true)
    const firstInvalid = (['name', 'classId', 'phone'] as const).find((f) => errors[f])
    if (firstInvalid) {
      const id = firstInvalid === 'classId' ? 'class-card-0' : `student-${firstInvalid}`
      document.getElementById(id)?.focus()
      return
    }
    if (!classId || !phoneNormalized) return

    inFlight.current = true
    setBusy(true)
    setError(null)
    setPhotoFailedFor(null)
    try {
      const { applicationId } = await api.saveSession({
        applicationId: state.applicationId ?? undefined,
        studentName: name.trim(),
        classId,
        phone: phoneNormalized,
        lang,
      })
      const sameDraft = applicationId === state.applicationId
      let photoUrl: string | null = null

      if (photo.kind === 'new') {
        try {
          photoUrl = (await api.uploadPhoto(applicationId, photo.blob)).photoUrl
        } catch {
          setPhotoFailedFor(applicationId)
          setError(s.photo.uploadError)
          return
        }
      } else if (photo.kind === 'existing' && sameDraft) {
        photoUrl = photo.url
      } else if (photo.kind === 'none' && state.photoUrl && sameDraft) {
        await api.deletePhoto(applicationId).catch(() => undefined)
      }
      finish(applicationId, photoUrl)
    } catch (err) {
      setError(errorMessage(err, t.admissionFlow.common.errors))
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <StepHeader headingRef={headingRef} eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />

      <div className="space-y-6 rounded-2xl bg-white p-5 ring-1 ring-brand-100 sm:p-6">
        <Field id="student-name" label={s.nameLabel} error={shown('name')}>
          <input
            id="student-name"
            name="studentName"
            type="text"
            autoComplete="off"
            autoCapitalize="words"
            maxLength={60}
            value={name}
            placeholder={s.namePlaceholder}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => blur('name')}
            aria-invalid={!!shown('name')}
            aria-describedby={describedBy('student-name', false, !!shown('name'))}
            className={inputClass(!!shown('name'))}
          />
        </Field>

        <ClassCards
          legendId="class-legend"
          value={classId}
          onChange={(id) => {
            setClassId(id)
            blur('classId')
          }}
          error={shown('classId')}
        />

        <Field id="student-phone" label={s.phoneLabel} hint={s.phoneHint} error={shown('phone')}>
          <input
            id="student-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            value={phone}
            placeholder={s.phonePlaceholder}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => {
              blur('phone')
              if (phoneNormalized) setPhone(phoneNormalized)
            }}
            aria-invalid={!!shown('phone')}
            aria-describedby={describedBy('student-phone', true, !!shown('phone'))}
            className={`${inputClass(!!shown('phone'))} tracking-wider`}
          />
        </Field>
      </div>

      <PhotoPicker
        value={photo}
        disabled={busy}
        onChange={(next) => {
          setPhoto(next)
          setPhotoFailedFor(null)
          setError(null)
        }}
      />

      {error && (
        <Notice
          action={
            photoFailedFor ? (
              <Button variant="secondary" onClick={() => finish(photoFailedFor, null)}>
                {s.photo.continueWithout}
              </Button>
            ) : undefined
          }
        >
          {error}
        </Notice>
      )}

      <div className="space-y-3">
        <Button type="submit" block loading={busy} className="min-h-14 text-lg" icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
          {busy ? s.submitting : s.submit}
        </Button>
        <p className="text-center text-sm text-ink/70">
          <Lock aria-hidden className="mr-1.5 inline h-4 w-4 align-[-0.2em]" />
          {s.privacy}
        </p>
      </div>
    </form>
  )
}
