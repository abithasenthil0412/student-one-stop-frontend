import { MapPin } from 'lucide-react'
import type { CollegeSummary } from '../../types/common'
import { SecondaryButton } from '../ui/SecondaryButton'

interface CollegeCardProps {
  college: CollegeSummary
  onView?: (college: CollegeSummary) => void
}

export function CollegeCard({ college, onView }: CollegeCardProps) {
  return (
    <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
      <h2 className="text-lg font-semibold text-[var(--app-text)]">{college.name}</h2>
      {college.location && <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--app-muted)]"><MapPin size={15} />{college.location}</p>}
      {college.description && <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">{college.description}</p>}
      {college.tags && <ul className="mt-4 flex flex-wrap gap-2">{college.tags.map((tag) => <li className="rounded-full border border-[var(--app-border)] bg-[var(--app-sidebar)] px-2.5 py-1 text-xs text-[var(--app-muted)]" key={tag}>{tag}</li>)}</ul>}
      {onView && <SecondaryButton className="mt-5" onClick={() => onView(college)} type="button">View college</SecondaryButton>}
    </article>
  )
}
