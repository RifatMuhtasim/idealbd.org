import { Users } from 'lucide-react'
import Card from '../../components/ui/Card'
import type { ApplicationProfile } from '../types/application'
import { formatApplicant } from '../utils/formatters'
import InfoRow from './InfoRow'

type Props = {
  profile: ApplicationProfile
}

export default function ParentInformation({ profile }: Props) {
  return (
    <Card className="p-6 print:shadow-none print:ring-brand-200">
      <div className="flex items-center gap-2.5 border-b border-brand-100 pb-3.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
          <Users aria-hidden className="h-4.5 w-4.5" />
        </span>
        <h2 className="font-display text-lg font-bold text-ink">Parent / Guardian Information</h2>
      </div>

      <dl className="mt-1">
        <InfoRow label="Father's Name" value={profile.fatherName} />
        <InfoRow label="Mother's Name" value={profile.motherName} />
        <InfoRow label="Primary Mobile" value={profile.phone} mono />
        <InfoRow label="Alternate Mobile" value={profile.altPhone} mono />
        <InfoRow
          label="Submitted By"
          value={formatApplicant(profile.applicant, profile.guardianRelation)}
        />
      </dl>
    </Card>
  )
}

