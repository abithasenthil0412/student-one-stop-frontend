import { FileText, Filter } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'

const rows = [
  { college: 'SRM Institute of Science and Technology', course: 'B.Tech programme', status: 'Under review', date: '12 Jan 2026' },
  { college: 'Rajalakshmi Engineering College', course: 'B.E. Computer Science and Engineering', status: 'Documents needed', date: '18 Jan 2026' },
  { college: 'Rajalakshmi Institute of Technology', course: 'B.Tech Artificial Intelligence and Data Science', status: 'Submitted', date: '20 Jan 2026' },
]

export default function Applications() {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => filter === 'All' ? rows : rows.filter((row) => row.status === filter), [filter])
  return (
    <div className="space-y-6">
      <PageHeader title="Your Applications" description="Check the progress of your college applications." action={<Link to="/student/explore-colleges" className="rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white">Find colleges</Link>} />
      <div className="flex items-center gap-2"><Filter size={16} className="text-[var(--app-muted)]" /><select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3 py-2 text-sm"><option>All</option><option>Submitted</option><option>Under review</option><option>Documents needed</option></select></div>
      <div className="overflow-x-auto rounded-xl border border-[var(--app-border)] bg-[var(--app-card)]">
        <table className="w-full min-w-[680px] text-left text-sm"><thead className="border-b border-[var(--app-border)] text-xs text-[var(--app-muted)]"><tr><th className="px-5 py-4">College</th><th className="px-5 py-4">Course</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Updated</th><th className="px-5 py-4">Action</th></tr></thead><tbody>{visible.map((row) => <tr key={row.college} className="border-b border-[var(--app-border)] last:border-0"><td className="px-5 py-4 font-medium">{row.college}</td><td className="px-5 py-4 text-[var(--app-muted)]">{row.course}</td><td className="px-5 py-4"><span className="rounded-md border border-[var(--app-border)] px-2 py-1 text-xs">{row.status}</span></td><td className="px-5 py-4 text-[var(--app-muted)]">{row.date}</td><td className="px-5 py-4"><button type="button" className="inline-flex items-center gap-2 text-sm text-[var(--app-accent)]"><FileText size={15} /> Details</button></td></tr>)}</tbody></table>
        {visible.length === 0 && <p className="py-10 text-center text-sm text-[var(--app-muted)]">No applications match this filter.</p>}
      </div>
    </div>
  )
}
