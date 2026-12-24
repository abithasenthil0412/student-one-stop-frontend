import { ArrowLeft, MapPin } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { demoColleges } from '../../data/demoData'

export default function CollegeDetails() {
  const { collegeId } = useParams()
  const college = demoColleges.find((item) => item.id === collegeId)
  const [saved, setSaved] = useState(false)
  if (!college) return <div className="space-y-4"><PageHeader title="College Not Found" /><Link to="/student/explore-colleges" className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-4 py-2 text-sm"><ArrowLeft size={16} /> Back to colleges</Link></div>
  return (
    <div className="space-y-6">
      <PageHeader title={college.name} description={`${college.type} · ${college.location}`} action={<button type="button" onClick={() => setSaved((value) => !value)} className={`rounded-lg px-4 py-2.5 text-sm font-semibold ${saved ? 'border border-[var(--app-accent)] text-[var(--app-accent)]' : 'bg-[#246B54] text-white'}`}>{saved ? 'Saved college' : 'Save college'}</button>} />
      <div className="grid gap-5 lg:grid-cols-[1fr_300px]"><section className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><h2 className="font-semibold">About this college</h2><p className="mt-3 text-sm leading-7 text-[var(--app-muted)]">{college.description}</p><h3 className="mt-6 font-semibold">Courses</h3><div className="mt-3 grid gap-2 sm:grid-cols-2">{college.courses?.map((course) => <p key={course} className="rounded-lg border border-[var(--app-border)] px-3 py-2.5 text-sm">{course}</p>)}</div></section><aside className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><p className="text-xs text-[var(--app-muted)]">Location</p><p className="mt-2 flex items-center gap-2 text-sm"><MapPin size={16} />{college.location}</p><p className="mt-5 text-xs text-[var(--app-muted)]">Sample annual fee</p><p className="mt-1 font-semibold">{college.feeLabel}</p><Link to="/student/applications" className="mt-5 block rounded-lg bg-[#246B54] px-4 py-2.5 text-center text-sm font-semibold text-white">View applications</Link></aside></div>
    </div>
  )
}
