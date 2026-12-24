import { X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'
import { demoColleges } from '../../data/demoData'

export default function CompareColleges() {
  const [selected, setSelected] = useState([demoColleges[0].id, demoColleges[1].id])
  const colleges = useMemo(() => demoColleges.filter((college) => selected.includes(college.id)), [selected])
  return (
    <div className="space-y-6">
      <PageHeader title="Compare Colleges" description="Review two sample colleges at a glance." />
      <div className="flex flex-wrap gap-2">{demoColleges.map((college) => <button type="button" key={college.id} onClick={() => setSelected((current) => current.includes(college.id) ? current.filter((id) => id !== college.id) : current.length < 3 ? [...current, college.id] : current)} className={`rounded-lg border px-3 py-2 text-sm ${selected.includes(college.id) ? 'border-[var(--app-accent)] bg-[var(--app-accent)]/10 text-[var(--app-accent)]' : 'border-[var(--app-border)] text-[var(--app-muted)]'}`}>{college.name}</button>)}</div>
      {colleges.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{colleges.map((college) => <article key={college.id} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><div className="flex items-start justify-between gap-3"><h2 className="font-semibold">{college.name}</h2><button type="button" aria-label={`Remove ${college.name}`} onClick={() => setSelected((current) => current.filter((id) => id !== college.id))}><X size={16} /></button></div><dl className="mt-5 space-y-3 text-sm"><div><dt className="text-[var(--app-muted)]">Location</dt><dd className="mt-1">{college.location}</dd></div><div><dt className="text-[var(--app-muted)]">Type</dt><dd className="mt-1">{college.type}</dd></div><div><dt className="text-[var(--app-muted)]">Sample annual fee</dt><dd className="mt-1">{college.feeLabel}</dd></div><div><dt className="text-[var(--app-muted)]">Courses</dt><dd className="mt-1">{college.courses?.length ?? 0} listed</dd></div></dl></article>)}</div> : <p className="rounded-xl border border-dashed border-[var(--app-border)] py-12 text-center text-sm text-[var(--app-muted)]">Choose a college to compare.</p>}
    </div>
  )
}
