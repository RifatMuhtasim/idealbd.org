import type { ClassId } from '../../../shared/classes'
import type { DocumentKind, Roadmap, TestResults } from '../../../shared/schemas'

export type ApplicationStatus = 'draft' | 'tested' | 'requested'

export type DocumentMeta = {
  available: true
  ext: string
  mime: string
}

export type ApplicationListItem = {
  id: string
  referenceNo: string | null
  status: ApplicationStatus
  studentName: string
  classId: ClassId | string
  phone: string
  fatherName: string | null
  motherName: string | null
  addressArea: string | null
  addressDistrict: string | null
  hasPhoto: boolean
  documentCount: number
  submittedAt: string | null
  createdAt: string
}

export type ApplicationListResponse = {
  items: ApplicationListItem[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export type ApplicationProfile = {
  id: string
  referenceNo: string | null
  status: ApplicationStatus
  createdAt: string
  updatedAt: string
  submittedAt: string | null
  language: string
  studentName: string
  classId: ClassId | string
  dateOfBirth: string | null
  dateOfBirthText: string | null
  gender: string | null
  phone: string
  altPhone: string | null
  fatherName: string | null
  motherName: string | null
  applicant: string | null
  guardianRelation: string | null
  addressArea: string | null
  addressDistrict: string | null
  previousSchool: string | null
  notes: string | null
  hasPhoto: boolean
  photoExt: string | null
  documents: Record<DocumentKind, DocumentMeta | null>
  testResults: TestResults | null
  roadmap: Roadmap | null
  roadmapLang: string | null
  roadmapSource: string | null
  profession: string | null
  professionReason: { en?: string; bn?: string } | null
}

export type AdminSession = {
  token: string
  expiresAt: number
}

export type ApplicationsQuery = {
  q?: string
  classId?: string
  status?: string
  page?: number
  pageSize?: number
}

