import { Backpack, CircleAlert, CircleCheck } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { parseDateOfBirth } from '../../../shared/dates'
import { DISTRICT_IDS } from '../../../shared/districts'
import { APPLICANTS, applicationFormSchema, GENDERS, type ApplicationFormInput, type FormField } from '../../../shared/schemas'
import { useLang } from '../../lang-context'
import { api, ApiError, errorMessage } from '../api'
import Button from '../components/Button'
import Field from '../components/Field'
import { describedBy, inputClass } from '../components/field-utils'
import Notice from '../components/Notice'
import StepHeader from '../components/StepHeader'
import { classLabel } from '../config/classes'
import { useOnline } from '../hooks/useOnline'
import { useStepFocus } from '../hooks/useStepFocus'
import { fill } from '../lib/text'
import { useAdmission } from '../state/admission-context'
import DocumentUploads from './DocumentUploads'
import PhotoPicker from './PhotoPicker'
import Turnstile from './Turnstile'

const FIELD_ORDER: FormField[] = [
  'dateOfBirth',
  'gender',
  'fatherName',
  'motherName',
  'applicant',
  'guardianRelation',
  'area',
  'district',
  'altPhone',
  'previousSchool',
  'notes',
]

/** Shows a parsed date in the page language, e.g. "15 March 2020" or "১৫ মার্চ, ২০২০". */
function formatDob(iso: string, lang: 'en' | 'bn'): string {
  return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`))
}
/** Validates with the same zod schema the Worker uses; returns the fields that have errors. */
function validate(values: ApplicationFormInput): Set<FormField> {
  const result = applicationFormSchema.safeParse(values)
  const bad = new Set<FormField>()
  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0]
      if (typeof field === 'string' && (FIELD_ORDER as string[]).includes(field)) bad.add(field as FormField)
    }
  }
  return bad
}

/** Choice chips built on native radios (keyboard and screen-reader friendly). */
function ChoiceGroup<T extends string>(props: {
  name: string
  legend: string
  options: readonly { value: T; label: string }[]
  value: string | undefined
  error?: string
  onChange: (v: T) => void
}) {
  const { name, legend, options, value, error, onChange } = props
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-1.5 font-semibold text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label key={o.value} className="cursor-pointer">
            <input
              id={i === 0 ? `field-${name}` : undefined}
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span
              className={`inline-flex min-h-12 items-center gap-2 rounded-xl border px-5 font-semibold transition peer-checked:border-brand-700 peer-checked:bg-brand-700 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 ${
                error ? 'border-danger/60 bg-white' : 'border-brand-300 bg-white'
              }`}
            >
              {o.label}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-danger">
          <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </fieldset>
  )
}

/** Step 5: the short admission form, prefilled, with Turnstile and an idempotent submit. */
export default function ApplicationFormStep() {
  const { state, dispatch } = useAdmission()
  const { t, lang } = useLang()
  const f = t.admissionFlow.form
  const fields = f.fields
  const headingRef = useStepFocus()
  const online = useOnline()

  const values = state.form as ApplicationFormInput
  const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [siteKey, setSiteKey] = useState<string | null>(null)
  const [configError, setConfigError] = useState(false)
  const [configAttempt, setConfigAttempt] = useState(0)
  const [token, setToken] = useState<string | null>(null)
  const [turnstileReset, setTurnstileReset] = useState(0)
  const [needToken, setNeedToken] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [photoBusy, setPhotoBusy] = useState(false)
  /** Set synchronously, so a fast double tap can't send two requests before React re-renders. */
  const inFlight = useRef(false)

  useEffect(() => {
    let cancelled = false
    api
      .getConfig()
      .then((c) => !cancelled && setSiteKey(c.turnstileSiteKey))
      .catch(() => !cancelled && setConfigError(true))
    return () => {
      cancelled = true
    }
  }, [configAttempt])

  const bad = useMemo(() => validate(values), [values])
  const dobIso = values.dateOfBirth ? parseDateOfBirth(values.dateOfBirth) : null
  const err = (field: FormField): string | undefined => {
    if (!(submitted || touched[field]) || !bad.has(field)) return undefined
    // A real date with an impossible age gets its own message.
    if (field === 'dateOfBirth' && dobIso) return fields.dateOfBirth.errorAge
    return fields[field].error
  }
  const set = (field: FormField) => (value: string) => {
    setError(null)
    dispatch({ type: 'form/field', field, value })
  }
  const blur = (field: FormField) => () => setTouched((p) => ({ ...p, [field]: true }))


  const districts = useMemo(
    () =>
      DISTRICT_IDS.map((id) => ({ id, label: t.districts[id] })).sort((a, b) =>
        a.label.localeCompare(b.label, lang === 'bn' ? 'bn' : 'en'),
      ),
    [t, lang],
  )

  const onTokenChange = (next: string | null) => {
    setToken(next)
    if (next) setNeedToken(false)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (inFlight.current || !state.applicationId) return
    setSubmitted(true)
    setError(null)
    const firstBad = FIELD_ORDER.find((field) => bad.has(field))
    if (firstBad) {
      document.getElementById(`field-${firstBad}`)?.focus()
      setError(f.fixErrors)
      return
    }
    if (uploading || photoBusy) {
      setError(f.documents.waitUploads)
      return
    }
    if (!state.photoUrl) {
      document.getElementById('photo-upload-btn')?.focus()
      setError(f.fixErrors)
      return
    }
    if (!token) {
      setNeedToken(true)
      return
    }
    inFlight.current = true
    setBusy(true)
    try {
      const res = await api.submitApplication({
        applicationId: state.applicationId,
        idempotencyKey: state.idempotencyKey,
        turnstileToken: token,
        lang,
        form: values,
      })
      dispatch({ type: 'application/submitted', referenceNo: res.referenceNo })
    } catch (err2) {
      if (err2 instanceof ApiError && err2.kind === 'turnstile_failed') {
        setTurnstileReset((n) => n + 1)
        setNeedToken(true)
      } else if (err2 instanceof ApiError && err2.kind === 'no_photo') {
        dispatch({ type: 'photo/set', photoUrl: null })
        setError(t.admissionFlow.student.photo.requiredError)
      } else {
        setError(errorMessage(err2, t.admissionFlow.common.errors))
      }
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }

  const textInput = (field: FormField, opts: { type?: string; inputMode?: 'tel' | 'text'; placeholder?: string; autoComplete?: string; maxLength?: number } = {}) => (
    <input
      id={`field-${field}`}
      name={field}
      type={opts.type ?? 'text'}
      inputMode={opts.inputMode}
      autoComplete={opts.autoComplete ?? 'off'}
      maxLength={opts.maxLength}
      placeholder={opts.placeholder}
      value={values[field] ?? ''}
      onChange={(e) => set(field)(e.target.value)}
      onBlur={blur(field)}
      aria-invalid={!!err(field)}
      aria-describedby={describedBy(`field-${field}`, false, !!err(field))}
      className={inputClass(!!err(field))}
    />
  )

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <StepHeader headingRef={headingRef} title={f.title} subtitle={f.subtitle} />

      {state.student && (
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-brand-200">
          {state.photoUrl ? (
            <img src={state.photoUrl} alt="" className="h-14 w-14 rounded-2xl object-cover" width={56} height={56} />
          ) : (
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-brand-700" aria-hidden>
              <Backpack className="h-7 w-7" strokeWidth={1.75} />
            </span>
          )}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink/70">{f.student}</p>
            <p className="truncate font-display text-xl font-bold text-ink">{state.student.name}</p>
            <p className="text-sm text-ink/70">
              {classLabel(t, state.student.classId)} · {state.student.phone}
            </p>
          </div>
        </div>
      )}

      {!online && <Notice tone="info">{t.admissionFlow.common.offline}</Notice>}

      <div className="space-y-5 rounded-2xl bg-white p-5 ring-1 ring-brand-100 sm:p-6">
        <Field
          id="field-dateOfBirth"
          label={fields.dateOfBirth.label}
          hint={
            dobIso
              ? fill(fields.dateOfBirth.understood, { date: formatDob(dobIso, lang) })
              : fields.dateOfBirth.hint
          }
          error={err('dateOfBirth')}
        >
          <input
            id="field-dateOfBirth"
            name="dateOfBirth"
            type="text"
            inputMode="text"
            autoComplete="off"
            maxLength={40}
            placeholder={fields.dateOfBirth.placeholder}
            value={values.dateOfBirth ?? ''}
            onChange={(e) => set('dateOfBirth')(e.target.value)}
            onBlur={blur('dateOfBirth')}
            aria-invalid={!!err('dateOfBirth')}
            aria-describedby={describedBy('field-dateOfBirth', true, !!err('dateOfBirth'))}
            className={inputClass(!!err('dateOfBirth'))}
          />
        </Field>

        <ChoiceGroup
          name="gender"
          legend={fields.gender.label}
          value={values.gender}
          error={err('gender')}
          onChange={(v) => {
            set('gender')(v)
            blur('gender')()
          }}
          options={GENDERS.map((g) => ({ value: g, label: fields.gender[g], }))}
        />

        <Field id="field-fatherName" label={fields.fatherName.label} error={err('fatherName')}>
          {textInput('fatherName', { autoComplete: 'off', maxLength: 60 })}
        </Field>

        <Field id="field-motherName" label={fields.motherName.label} error={err('motherName')}>
          {textInput('motherName', { autoComplete: 'off', maxLength: 60 })}
        </Field>

        <ChoiceGroup
          name="applicant"
          legend={fields.applicant.label}
          value={values.applicant}
          error={err('applicant')}
          onChange={(v) => {
            set('applicant')(v)
            blur('applicant')()
          }}
          options={APPLICANTS.map((a) => ({ value: a, label: fields.applicant[a] }))}
        />

        {values.applicant === 'other' && (
          <Field id="field-guardianRelation" label={fields.guardianRelation.label} error={err('guardianRelation')}>
            {textInput('guardianRelation', { placeholder: fields.guardianRelation.placeholder, maxLength: 40 })}
          </Field>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="field-area" label={fields.area.label} error={err('area')}>
            {textInput('area', { placeholder: fields.area.placeholder, autoComplete: 'address-level3', maxLength: 80 })}
          </Field>

          <Field id="field-district" label={fields.district.label} error={err('district')}>
            <select
              id="field-district"
              name="district"
              value={values.district ?? ''}
              onChange={(e) => set('district')(e.target.value)}
              onBlur={blur('district')}
              aria-invalid={!!err('district')}
              aria-describedby={describedBy('field-district', false, !!err('district'))}
              className={`${inputClass(!!err('district'))} appearance-none bg-[length:1.25rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231f2a44' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
              }}
            >
              <option value="" disabled>
                {fields.district.placeholder}
              </option>
              {districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field id="field-altPhone" label={fields.altPhone.label} optionalLabel={t.admissionFlow.common.optional} error={err('altPhone')}>
          {textInput('altPhone', { type: 'tel', inputMode: 'tel', placeholder: t.admissionFlow.student.phonePlaceholder, maxLength: 20 })}
        </Field>

        <Field
          id="field-previousSchool"
          label={fields.previousSchool.label}
          optionalLabel={t.admissionFlow.common.optional}
          error={err('previousSchool')}
        >
          {textInput('previousSchool', { maxLength: 100 })}
        </Field>

        <Field id="field-notes" label={fields.notes.label} optionalLabel={t.admissionFlow.common.optional} error={err('notes')}>
          <textarea
            id="field-notes"
            name="notes"
            rows={3}
            maxLength={500}
            placeholder={fields.notes.placeholder}
            value={values.notes ?? ''}
            onChange={(e) => set('notes')(e.target.value)}
            onBlur={blur('notes')}
            aria-invalid={!!err('notes')}
            className={`${inputClass(!!err('notes'))} resize-y`}
          />
        </Field>
      </div>

      <PhotoPicker
        onBusyChange={setPhotoBusy}
        disabled={busy}
        error={submitted && !state.photoUrl ? t.admissionFlow.student.photo.requiredError : undefined}
      />

      <DocumentUploads onBusyChange={setUploading} />

      <div className="space-y-2">
        {configError ? (
          <Notice
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setConfigError(false)
                  setConfigAttempt((n) => n + 1)
                }}
              >
                {t.admissionFlow.common.retry}
              </Button>
            }
          >
            {f.turnstileError}
          </Notice>
        ) : (
          <Turnstile
            siteKey={siteKey}
            label={f.turnstile}
            errorText={f.turnstileError}
            resetKey={turnstileReset}
            onToken={onTokenChange}
          />
        )}
        {needToken && (
          <p role="alert" className="flex items-start gap-1.5 text-sm font-semibold text-danger">
            <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            {f.turnstilePending}
          </p>
        )}
      </div>

      {error && <Notice>{error}</Notice>}

      <div className="sticky bottom-0 z-10 -mx-4 bg-brand-50/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:-mx-6 sm:px-6">
        <Button
          type="submit"
          variant="success"
          block
          loading={busy}
          className="min-h-14 text-lg"
          icon={<CircleCheck aria-hidden className="h-5 w-5" />}
        >
          {busy ? f.submitting : f.submit}
        </Button>
      </div>
    </form>
  )
}
