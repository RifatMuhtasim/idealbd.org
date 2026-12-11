import { GraduationCap } from 'lucide-react'
import Card from '../../components/ui/Card'
import type { ApplicationProfile } from '../types/application'
import {
  formatClassLabel,
  formatDateOnly,
  formatGender,
  formatLanguage,
} from '../utils/formatters'
import InfoRow from './InfoRow'

type Props = {
  profile: ApplicationProfile
}

export default function StudentInformation({ profile }: Props) {
  const dobDisplay = profile.dateOfBirthText
    ? profile.dateOfBirth && profile.dateOfBirth !== profile.dateOfBirthText
      ? `${profile.dateOfBirthText} (${formatDateOnly(profile.dateOfBirth)})`
      : profile.dateOfBirthText
    : formatDateOnly(profile.dateOfBirth)

  return (
    <Card className="p-6 print:shadow-none print:ring-brand-200">
      <div className="flex items-center gap-2.5 border-b border-brand-100 pb-3.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
          <GraduationCap aria-hidden className="h-4.5 w-4.5" />
        </span>
        <h2 className="font-display text-lg font-bold text-ink">Student Information</h2>
      </div>

      <dl className="mt-1">
        <InfoRow label="Full Name" value={profile.studentName} />
        <InfoRow label="Applied Class" value={formatClassLabel(profile.classId)} />
        <InfoRow label="Date of Birth" value={dobDisplay} />
        <InfoRow label="Gender" value={formatGender(profile.gender)} />
        <InfoRow label="Preferred Language" value={formatLanguage(profile.language)} />
        <InfoRow label="Previous School" value={profile.previousSchool} />
      </dl>
    </Card>
  )
}

