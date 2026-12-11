import { CLASS_IDS, type ClassId } from '../../../shared/classes'
import { DISTRICT_IDS, type DistrictId } from '../../../shared/districts'
import { SKILLS, type Skill } from '../../../shared/skills'
import { content } from '../../data/content'
import type { ApplicationStatus } from '../types/application'

const en = content.en

export function formatClassLabel(classId: string): string {
  if ((CLASS_IDS as readonly string[]).includes(classId)) {
    return en.admissionFlow.classes[classId as ClassId].label
  }
  return classId
}

export function formatDistrictLabel(districtId: string | null): string {
  if (!districtId) return '—'
  if ((DISTRICT_IDS as readonly string[]).includes(districtId)) {
    return en.districts[districtId as DistrictId]
  }
  return districtId
}

export function formatSkillLabel(skill: string): string {
  if ((SKILLS as readonly string[]).includes(skill)) {
    return en.admissionFlow.skills[skill as Skill]
  }
  return skill
}

export function formatDateTime(iso: string | null): string {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function formatDateOnly(iso: string | null): string {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function formatStatusMeta(status: ApplicationStatus): {
  label: string
  badgeClass: string
} {
  switch (status) {
    case 'requested':
      return {
        label: 'Submitted',
        badgeClass: 'bg-leaf-50 text-leaf-700 ring-leaf/40',
      }
    case 'tested':
      return {
        label: 'Activity Done',
        badgeClass: 'bg-accent-50 text-accent-800 ring-accent/40',
      }
    case 'draft':
    default:
      return {
        label: 'Draft',
        badgeClass: 'bg-brand-100 text-brand-700 ring-brand-200',
      }
  }
}

export function formatGender(gender: string | null): string {
  if (!gender) return '—'
  if (gender === 'boy') return 'Boy'
  if (gender === 'girl') return 'Girl'
  return gender
}

export function formatApplicant(applicant: string | null, guardianRelation: string | null): string {
  if (!applicant) return '—'
  if (applicant === 'father') return 'Father'
  if (applicant === 'mother') return 'Mother'
  if (applicant === 'other') return guardianRelation ? `Other (${guardianRelation})` : 'Other Guardian'
  return applicant
}

export function formatLanguage(lang: string | null): string {
  if (lang === 'bn') return 'Bangla (বাংলা)'
  if (lang === 'en') return 'English'
  return lang ?? '—'
}

export function formatFileSizeLabel(ext: string): string {
  return ext.toUpperCase()
}

