import { MapPin } from 'lucide-react'
import Card from '../../components/ui/Card'
import type { ApplicationProfile } from '../types/application'
import { formatDistrictLabel } from '../utils/formatters'
import InfoRow from './InfoRow'

type Props = {
  profile: ApplicationProfile
}

export default function AddressInformation({ profile }: Props) {
  return (
    <Card className="p-6 print:shadow-none print:ring-brand-200">
      <div className="flex items-center gap-2.5 border-b border-brand-100 pb-3.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
          <MapPin aria-hidden className="h-4.5 w-4.5" />
        </span>
        <h2 className="font-display text-lg font-bold text-ink">Address &amp; Notes</h2>
      </div>

      <dl className="mt-1">
        <InfoRow label="Area / Village" value={profile.addressArea} />
        <InfoRow label="District" value={formatDistrictLabel(profile.addressDistrict)} />
        <InfoRow label="Additional Notes" value={profile.notes} />
      </dl>
    </Card>
  )
}

