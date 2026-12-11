import { ArrowRight, FileText, User } from 'lucide-react'
import { useNavigate } from 'react-router'
import { photoEndpoint } from '../services/applicationsApi'
import type { ApplicationListItem } from '../types/application'
import {
  formatClassLabel,
  formatDateOnly,
  formatDistrictLabel,
  formatStatusMeta,
} from '../utils/formatters'
import AuthenticatedImage from './AuthenticatedImage'

type Props = {
  item: ApplicationListItem
  token: string
  onUnauthorized: () => void
}

export default function ApplicationTableRow({ item, token, onUnauthorized }: Props) {
  const navigate = useNavigate()
  const statusMeta = formatStatusMeta(item.status)
  const target = `/applications/${item.id}`

  return (
    <tr
      onClick={() => navigate(target)}
      className="cursor-pointer border-b border-brand-100 transition-colors last:border-b-0 hover:bg-brand-50/70"
    >
      <td className="py-3.5 pr-3 pl-5">
        {item.hasPhoto ? (
          <AuthenticatedImage
            token={token}
            src={photoEndpoint(item.id)}
            alt={item.studentName}
            className="h-11 w-11 rounded-xl object-cover ring-1 ring-brand-200"
            fallbackClassName="h-11 w-11"
            onUnauthorized={onUnauthorized}
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-500 ring-1 ring-brand-200">
            <User aria-hidden className="h-5 w-5" />
          </div>
        )}
      </td>
      <td className="px-3 py-3.5 whitespace-nowrap">
        <div className="font-mono text-xs font-semibold text-ink">
          {item.referenceNo ?? '—'}
        </div>
        <span
          className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${statusMeta.badgeClass}`}
        >
          {statusMeta.label}
        </span>
      </td>
      <td className="px-3 py-3.5">
        <div className="font-semibold text-ink">{item.studentName}</div>
        {item.documentCount > 0 && (
          <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-ink/60">
            <FileText aria-hidden className="h-3 w-3" />
            <span>
              {item.documentCount} {item.documentCount === 1 ? 'doc' : 'docs'}
            </span>
          </div>
        )}
      </td>
      <td className="px-3 py-3.5 whitespace-nowrap text-sm font-medium text-ink">
        {formatClassLabel(item.classId)}
      </td>
      <td className="px-3 py-3.5 whitespace-nowrap font-mono text-sm text-ink/85">
        {item.phone}
      </td>
      <td className="px-3 py-3.5 text-sm text-ink/80">
        {item.fatherName || '—'}
      </td>
      <td className="px-3 py-3.5 text-sm text-ink/80">
        {item.motherName || '—'}
      </td>
      <td className="px-3 py-3.5 whitespace-nowrap text-sm text-ink/80">
        {formatDistrictLabel(item.addressDistrict)}
      </td>
      <td className="px-3 py-3.5 whitespace-nowrap text-sm text-ink/70">
        {formatDateOnly(item.submittedAt ?? item.createdAt)}
      </td>
      <td className="py-3.5 pr-5 pl-3 text-right whitespace-nowrap">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            navigate(target)
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-800 transition-colors hover:border-brand-400 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-500"
        >
          <span>View Profile</span>
          <ArrowRight aria-hidden className="h-3.5 w-3.5" />
        </button>
      </td>
    </tr>
  )
}

