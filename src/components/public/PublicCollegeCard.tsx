import { ArrowUpRight, Bookmark, Check, GitCompareArrows, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CollegeSummary } from '../../types/common'

interface PublicCollegeCardProps {
  college: CollegeSummary
  shortlisted?: boolean
  compared?: boolean
  onShortlist?: (college: CollegeSummary) => void
  onCompare?: (college: CollegeSummary) => void
}

export function PublicCollegeCard({ college, shortlisted = false, compared = false, onShortlist, onCompare }: PublicCollegeCardProps) {
  return (
    <article className="group card-hover min-w-[85%] snap-start flex h-full flex-col rounded-lg border border-[var(--app-border)] bg-white p-5 text-[#25332D] shadow-sm md:min-w-0">
      <div className="relative h-40 overflow-hidden rounded-lg border border-[#397A60]/10 bg-[#DCEAE2]">
        {college.image ? (
          <img
            src={college.image}
            alt={`${college.name} campus`}
            className="h-full w-full object-cover"
            onError={(event) => { event.currentTarget.style.display = 'none' }}
          />
        ) : null}
        <div className="absolute left-4 top-4 grid size-11 place-items-center rounded-lg bg-white text-sm font-bold text-[#246B54] shadow-sm">{college.name.slice(0, 1)}</div>
        <div className="absolute bottom-4 left-4 rounded-md border border-[#397A60]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#25332D]">{college.type}</div>
      </div>
      <div className="mt-5 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold">{college.name}</h3>
          <span className="shrink-0 rounded-md border border-[#397A60]/20 bg-[#DCEAE2] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#246B54]">Official source</span>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-[#737D76]"><MapPin size={15} />{college.location}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#737D76]">{college.description}</p>
        {college.courses && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#737D76]">Available courses</p>
            <p className="mt-1.5 text-sm leading-6 text-[#737D76]">{college.courses.slice(0, 3).join(' · ')}</p>
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {college.tags?.slice(0, 3).map((tag) => <span key={tag} className="rounded-full border border-[#397A60]/20 bg-[#DCEAE2] px-2.5 py-1 text-xs text-[#246B54]">{tag}</span>)}
        </div>
        {college.officialWebsite && (
          <a href={college.officialWebsite} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#246B54] hover:text-[#397A60]">
            Visit official website <ArrowUpRight size={14} />
          </a>
        )}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link to={`/colleges/${college.id}`} className="premium-button flex items-center justify-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2.5 text-sm font-semibold text-[#25332D] transition hover:border-[#397A60]/40 hover:text-[#246B54]">
          View details <ArrowUpRight size={16} />
        </Link>
        {onCompare && (
          <button type="button" onClick={() => onCompare(college)} aria-pressed={compared} className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold ${compared ? 'border-[#397A60]/40 bg-[#DCEAE2] text-[#246B54]' : 'border-[var(--app-border)] text-[var(--app-muted)] hover:text-[var(--app-text)]'}`}>
            {compared ? <Check size={16} /> : <GitCompareArrows size={16} />} {compared ? 'Added' : 'Compare'}
          </button>
        )}
      </div>
      {onShortlist && (
        <button type="button" onClick={() => onShortlist(college)} aria-pressed={shortlisted} className={`mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${shortlisted ? 'bg-[#246B54] text-white' : 'border border-[var(--app-border)] text-[var(--app-muted)] hover:text-[var(--app-text)]'}`}>
          {shortlisted ? <Check size={16} /> : <Bookmark size={16} />} {shortlisted ? 'Shortlisted' : 'Shortlist'}
        </button>
      )}
    </article>
  )
}
