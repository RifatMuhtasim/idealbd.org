import { CLASS_IDS } from '../../../shared/classes'
import { formatClassLabel } from '../utils/formatters'

type Props = {
  classId: string
  status: string
  onClassChange: (next: string) => void
  onStatusChange: (next: string) => void
}

export default function ApplicationFilters({
  classId,
  status,
  onClassChange,
  onStatusChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div>
        <label htmlFor="filter-class" className="sr-only">
          Filter by class
        </label>
        <select
          id="filter-class"
          value={classId}
          onChange={(e) => onClassChange(e.target.value)}
          className="h-11 rounded-xl border border-brand-200 bg-white px-3.5 text-sm font-medium text-ink focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
        >
          <option value="all">All Classes</option>
          {CLASS_IDS.map((id) => (
            <option key={id} value={id}>
              {formatClassLabel(id)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-status" className="sr-only">
          Filter by status
        </label>
        <select
          id="filter-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="h-11 rounded-xl border border-brand-200 bg-white px-3.5 text-sm font-medium text-ink focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="requested">Submitted</option>
          <option value="tested">Activity Done</option>
          <option value="draft">Draft</option>
        </select>
      </div>
    </div>
  )
}

