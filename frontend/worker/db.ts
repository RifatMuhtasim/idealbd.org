import { CLASS_IDS, type ClassId } from '../shared/classes'
import { testResultsSchema } from '../shared/schemas'
import type { SkillResults } from '../shared/skills'
import { HttpError } from './http'

export type ApplicationStatus = 'draft' | 'tested' | 'requested'

/** One row of the `applications` table (see migrations/0001_init.sql). */
export type ApplicationRow = {
  id: string
  reference_no: string | null
  created_at: string
  updated_at: string
  status: ApplicationStatus
  student_name: string
  class_id: string
  phone: string
  language: string
  user_agent: string | null
  ip_hash: string | null
  photo_key: string | null
  photo_uploads: number
  test_results: string | null
  roadmap: string | null
  roadmap_lang: string | null
  roadmap_source: string | null
  roadmap_attempts: number
  profession: string | null
  profession_reason: string | null
  poster_status: string
  poster_key: string | null
  poster_attempts: number
  poster_error: string | null
  poster_started_at: number | null
  date_of_birth: string | null
  /** The date of birth exactly as the parent typed it. */
  date_of_birth_text: string | null
  gender: string | null
  father_name: string | null
  mother_name: string | null
  applicant: string | null
  guardian_relation: string | null
  address_area: string | null
  address_district: string | null
  alt_phone: string | null
  previous_school: string | null
  notes: string | null
  doc_nid_key: string | null
  doc_birth_certificate_key: string | null
  doc_transfer_certificate_key: string | null
  doc_uploads: number
  idempotency_key: string | null
  submitted_at: string | null
}

export const nowIso = () => new Date().toISOString()

export function getApplication(db: D1Database, id: string): Promise<ApplicationRow | null> {
  return db.prepare('SELECT * FROM applications WHERE id = ?1').bind(id).first<ApplicationRow>()
}

export async function requireApplication(db: D1Database, id: string): Promise<ApplicationRow> {
  const row = await getApplication(db, id)
  if (!row) throw new HttpError(404, 'not_found', 'Application not found')
  return row
}

export function storedResults(json: string | null): SkillResults {
  if (!json) return {}
  try {
    const parsed = testResultsSchema.safeParse(JSON.parse(json))
    return parsed.success ? parsed.data.skills : {}
  } catch {
    return {}
  }
}

export function storedClassId(value: string): ClassId {
  return (CLASS_IDS as readonly string[]).includes(value) ? (value as ClassId) : 'play'
}
