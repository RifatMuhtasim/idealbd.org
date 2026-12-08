import type { ClassId } from '../../../shared/classes'
import type { Bi, Lang } from '../../../shared/i18n'
import type { DocumentKind, FormField, PosterStatus, Roadmap, RoadmapSource, TestResults } from '../../../shared/schemas'
import type { Skill } from '../../../shared/skills'

export const STEPS = ['student', 'handoff', 'test', 'result', 'form', 'success'] as const
export type StepId = (typeof STEPS)[number]

export type StudentInfo = { name: string; classId: ClassId; phone: string }

export type TestAnswer = { questionId: string; skill: Skill; correct: boolean; ms: number }

export type TestSession = {
  questionIds: string[]
  /** Shuffled option ids per question, fixed for the session so a refresh shows the same order. */
  optionOrder: Record<string, string[]>
  index: number
  answers: TestAnswer[]
  skipped: number
  /** Date.now() when the first question appeared; drives the 2-minute limit across refreshes. */
  startedAt: number
}

export type RoadmapState = {
  status: 'idle' | 'loading' | 'ready'
  data: Roadmap | null
  source: RoadmapSource | null
  lang: Lang | null
}

export type PosterState = {
  status: PosterStatus | 'starting'
  profession: { id: string; label: Bi } | null
  reason: Bi | null
  imageUrl: string | null
  attemptsLeft: number
  /** Date.now() when the current attempt started, for the client-side wait limit. */
  startedAt: number | null
}

export type FormDraft = Partial<Record<FormField, string>>

export type AdmissionState = {
  version: 1
  step: StepId
  applicationId: string | null
  student: StudentInfo | null
  /** Same-origin URL of the uploaded photo, or null when there is no photo. */
  photoUrl: string | null
  test: TestSession | null
  results: TestResults | null
  jobsStarted: boolean
  roadmap: RoadmapState
  poster: PosterState
  form: FormDraft
  /** Optional documents already uploaded: kind → stored file name. */
  documents: Partial<Record<DocumentKind, string>>
  idempotencyKey: string
  referenceNo: string | null
}

export type AdmissionAction =
  | { type: 'student/saved'; student: StudentInfo; applicationId: string; photoUrl: string | null }
  | { type: 'step/set'; step: StepId }
  | { type: 'test/start'; questionIds: string[]; optionOrder: Record<string, string[]>; startedAt: number }
  | { type: 'test/answer'; answer: TestAnswer | null }
  | { type: 'test/finish'; results: TestResults }
  | { type: 'jobs/started' }
  | { type: 'roadmap/loading' }
  | { type: 'roadmap/ready'; data: Roadmap; source: RoadmapSource; lang: Lang }
  | { type: 'poster/set'; poster: Partial<PosterState> }
  | { type: 'form/field'; field: FormField; value: string }
  | { type: 'document/set'; kind: DocumentKind; name: string | null }
  | { type: 'application/submitted'; referenceNo: string }
  | { type: 'reset' }
