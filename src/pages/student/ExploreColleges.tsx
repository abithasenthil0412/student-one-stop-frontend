import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { demoColleges } from '../../data/demoData'

export default function ExploreColleges() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('All')
  const visible = useMemo(() => demoColleges.filter((college) => college.name.toLowerCase().includes(query.toLowerCase()) && (location === 'All' || college.location?.endsWith(location))), [query, location])
  const locations = [...new Set(demoColleges.map((college) => college.location?.split(',').at(-1)?.trim()).filter((item): item is string => Boolean(item)))]
  return (
    <div className="space-y-6">
      <PageHeader title="Find Colleges" description="Search and save colleges for your study plan." />
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--app-muted)]" /><span className="sr-only">Search colleges</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search college name" className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] pl-10 pr-3 text-sm outline-none" /></label>
        <select value={location} onChange={(event) => setLocation(event.target.value)} className="h-11 rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3 text-sm"><option>All</option>{locations.map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visible.map((college) => <article key={college.id} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><span className="rounded-md border border-[var(--app-border)] px-2 py-1 text-xs text-[var(--app-muted)]">{college.type}</span><h2 className="mt-4 font-semibold">{college.name}</h2><p className="mt-1 text-sm text-[var(--app-muted)]">{college.location}</p><p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">{college.description}</p><Link to={`/student/colleges/${college.id}`} className="mt-4 inline-flex rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm">View details</Link></article>)}</div>
      {visible.length === 0 && <p className="rounded-xl border border-dashed border-[var(--app-border)] py-12 text-center text-sm text-[var(--app-muted)]">No colleges match your search.</p>}
    </div>
  )
}
