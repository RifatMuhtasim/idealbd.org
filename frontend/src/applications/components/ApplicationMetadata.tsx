import { ClipboardList } from 'lucide-react'
import Card from '../../components/ui/Card'
import type { ApplicationProfile } from '../types/application'
import {
  formatDateTime,
  formatSkillLabel,
  formatStatusMeta,
} from '../utils/formatters'
import InfoRow from './InfoRow'

type Props = {
  profile: ApplicationProfile
}

export default function ApplicationMetadata({ profile }: Props) {
  const statusMeta = formatStatusMeta(profile.status)
  const skillEntries = profile.testResults
    ? Object.entries(profile.testResults.skills).filter(([, stat]) => stat && stat.attempts > 0)
    : []

  return (
    <Card className="p-6 print:shadow-none print:ring-brand-200">
      <div className="flex items-center gap-2.5 border-b border-brand-100 pb-3.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
          <ClipboardList aria-hidden className="h-4.5 w-4.5" />
        </span>
        <h2 className="font-display text-lg font-bold text-ink">Application Information</h2>
      </div>

      <dl className="mt-1">
        <InfoRow label="Reference No." value={profile.referenceNo} mono />
        <InfoRow label="Status" value={statusMeta.label} />
        <InfoRow label="Submitted At" value={formatDateTime(profile.submittedAt)} />
        <InfoRow label="Created At" value={formatDateTime(profile.createdAt)} />
        <InfoRow label="Last Updated" value={formatDateTime(profile.updatedAt)} />
        <InfoRow label="Application ID" value={profile.id} mono />
        {profile.profession && <InfoRow label="Activity Interest" value={profile.profession} />}
      </dl>

      {profile.roadmap?.summary && (
        <div className="mt-4 border-t border-brand-100 pt-4">
          <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
            Learning Roadmap Summary
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink/85">{profile.roadmap.summary}</p>
        </div>
      )}

      {skillEntries.length > 0 && (
        <div className="mt-4 border-t border-brand-100 pt-4">
          <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
            Activity Skill Summary
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {skillEntries.map(([skill, stat]) => {
              if (!stat) return null
              const pct = Math.round((stat.correct / stat.attempts) * 100)
              return (
                <div
                  key={skill}
                  className="flex items-center justify-between rounded-xl bg-brand-50 px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-ink">{formatSkillLabel(skill)}</span>
                  <span className="font-mono text-ink/75">
                    {stat.correct}/{stat.attempts} ({pct}%)
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </Card>
  )
}

