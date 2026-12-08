// Request and response schemas shared by the browser (src/admission/api.ts) and the Worker (worker/).
import { z } from 'zod'
import { CLASS_IDS } from './classes'
import { ageInYears, MAX_AGE, MIN_AGE, parseDateOfBirth } from './dates'
import { DISTRICT_IDS } from './districts'
import { LANGS } from './i18n'
import { normalizeBdPhone } from './phone'
import { SKILLS } from './skills'

export const langSchema = z.enum(LANGS)
export const classIdSchema = z.enum(CLASS_IDS)
export const skillSchema = z.enum(SKILLS)
export const applicationIdSchema = z.uuid()
export const biSchema = z.object({ en: z.string(), bn: z.string() })

/**
 * Letters (any script), spaces, dots, apostrophes and hyphens. ZWJ/ZWNJ (U+200D/U+200C) are
 * allowed because Bangla keyboards such as Avro insert them in conjuncts like র‍্য.
 */
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\u200C\u200D\s.'-]*$/u

export const personNameSchema = z.string().trim().min(2).max(60).regex(NAME_RE)

/** Accepts +880 / 880 prefixes and Bangla digits; outputs 01XXXXXXXXX. */
export const bdPhoneSchema = z.string().transform((value, ctx) => {
  const normalized = normalizeBdPhone(value)
  if (!normalized) {
    ctx.issues.push({ code: 'custom', message: 'invalid_phone', input: value })
    return z.NEVER
  }
  return normalized
})

// ---------- Errors ----------

export const API_ERROR_CODES = [
  'bad_request',
  'not_found',
  'conflict',
  'rate_limited',
  'payload_too_large',
  'unsupported_media',
  'no_photo',
  'attempts_exceeded',
  'turnstile_failed',
  'unavailable',
  'internal',
] as const
export type ApiErrorCode = (typeof API_ERROR_CODES)[number]

export const apiErrorSchema = z.object({
  error: z.object({ code: z.string(), message: z.string() }),
})

// ---------- Config ----------

export const configResponseSchema = z.object({ turnstileSiteKey: z.string() })

// ---------- Session (Step 1) ----------

export const sessionRequestSchema = z.object({
  /** Send the existing id to update a draft instead of creating a new one. */
  applicationId: applicationIdSchema.optional(),
  studentName: personNameSchema,
  classId: classIdSchema,
  phone: bdPhoneSchema,
  lang: langSchema,
})
export type SessionRequest = z.input<typeof sessionRequestSchema>

export const sessionResponseSchema = z.object({ applicationId: applicationIdSchema })

export const photoResponseSchema = z.object({ photoUrl: z.string() })

export const okResponseSchema = z.object({ ok: z.literal(true) })

// ---------- Optional documents (Step 5) ----------

/** NID card (father or mother), birth certificate, transfer certificate from another school. */
export const DOCUMENT_KINDS = ['nid', 'birthCertificate', 'transferCertificate'] as const
export type DocumentKind = (typeof DOCUMENT_KINDS)[number]
export const documentKindSchema = z.enum(DOCUMENT_KINDS)

export const documentResponseSchema = z.object({ kind: documentKindSchema, name: z.string() })

// ---------- Test results (Step 3) ----------

export const skillStatSchema = z
  .object({
    correct: z.number().int().min(0).max(50),
    attempts: z.number().int().min(0).max(50),
    avgMs: z.number().min(0).max(600_000),
  })
  .refine((s) => s.correct <= s.attempts, { message: 'correct_gt_attempts' })

export const testResultsSchema = z.object({
  skills: z.partialRecord(skillSchema, skillStatSchema),
  questionsShown: z.number().int().min(0).max(50),
  answered: z.number().int().min(0).max(50),
  durationMs: z.number().int().min(0).max(1_800_000),
  finishedBy: z.enum(['completed', 'timeout']),
})
export type TestResults = z.infer<typeof testResultsSchema>

export const resultsRequestSchema = z.object({
  applicationId: applicationIdSchema,
  results: testResultsSchema,
})

// ---------- Roadmap (Step 4) ----------

export const roadmapMonthSchema = z.object({
  month: z.number().int().min(1).max(12),
  theme: z.string().trim().min(1).max(120),
  learn: z.array(z.string().trim().min(1).max(200)).min(3).max(4),
  homeActivity: z.string().trim().min(1).max(300),
  milestone: z.string().trim().min(1).max(200),
})
export type RoadmapMonth = z.infer<typeof roadmapMonthSchema>

export const roadmapSchema = z.object({
  summary: z.string().trim().min(1).max(600),
  months: z.array(roadmapMonthSchema).length(12),
})
export type Roadmap = z.infer<typeof roadmapSchema>

export const roadmapSourceSchema = z.enum(['ai', 'template'])
export type RoadmapSource = z.infer<typeof roadmapSourceSchema>

export const roadmapRequestSchema = z.object({
  applicationId: applicationIdSchema,
  lang: langSchema,
})

export const roadmapResponseSchema = z.object({
  roadmap: roadmapSchema,
  source: roadmapSourceSchema,
  lang: langSchema,
})
export type RoadmapResponse = z.infer<typeof roadmapResponseSchema>

// ---------- Poster (Step 4) ----------

export const posterStatusSchema = z.enum(['none', 'pending', 'ready', 'failed'])
export type PosterStatus = z.infer<typeof posterStatusSchema>

export const posterRequestSchema = z.object({ applicationId: applicationIdSchema })

export const posterResponseSchema = z.object({
  status: posterStatusSchema,
  profession: z.object({ id: z.string(), label: biSchema }).nullable(),
  reason: biSchema.nullable(),
  attemptsLeft: z.number().int().min(0),
  imageUrl: z.string().nullable(),
})
export type PosterResponse = z.infer<typeof posterResponseSchema>

// ---------- Application form (Step 5) ----------

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined))

export const GENDERS = ['boy', 'girl'] as const
export const APPLICANTS = ['father', 'mother', 'other'] as const

export const applicationFormSchema = z
  .object({
    /** Typed as text (e.g. 15/03/2020 or 15 March 2020). Output keeps both the parsed date and the text. */
    dateOfBirth: z
      .string()
      .trim()
      .min(1)
      .max(40)
      .transform((text, ctx) => {
        const iso = parseDateOfBirth(text)
        if (!iso) {
          ctx.issues.push({ code: 'custom', message: 'invalid_date', input: text })
          return z.NEVER
        }
        const age = ageInYears(iso)
        if (age < MIN_AGE || age > MAX_AGE) {
          ctx.issues.push({ code: 'custom', message: 'age_out_of_range', input: text })
          return z.NEVER
        }
        return { iso, text }
      }),
    gender: z.enum(GENDERS),
    fatherName: personNameSchema,
    motherName: personNameSchema,
    applicant: z.enum(APPLICANTS),
    guardianRelation: optionalText(40),
    area: z.string().trim().min(2).max(80),
    district: z.enum(DISTRICT_IDS),
    altPhone: z
      .string()
      .optional()
      .transform((v, ctx) => {
        if (!v || !v.trim()) return undefined
        const normalized = normalizeBdPhone(v)
        if (!normalized) {
          ctx.issues.push({ code: 'custom', message: 'invalid_phone', input: v })
          return z.NEVER
        }
        return normalized
      }),
    previousSchool: optionalText(100),
    notes: optionalText(500),
  })
  .superRefine((form, ctx) => {
    if (form.applicant === 'other' && !form.guardianRelation) {
      ctx.addIssue({ code: 'custom', path: ['guardianRelation'], message: 'required' })
    }
  })
export type ApplicationFormInput = z.input<typeof applicationFormSchema>
export type ApplicationForm = z.output<typeof applicationFormSchema>
export type FormField = keyof ApplicationFormInput

export const applicationRequestSchema = z.object({
  applicationId: applicationIdSchema,
  idempotencyKey: z.uuid(),
  turnstileToken: z.string().min(1).max(4096),
  lang: langSchema,
  form: applicationFormSchema,
})

export const applicationResponseSchema = z.object({ referenceNo: z.string() })
