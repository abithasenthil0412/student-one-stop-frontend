import { ArrowRight, Building2, FileCheck2, ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DashboardCard } from '../../components/cards/DashboardCard'
import { StatCard } from '../../components/cards/StatCard'
import { PageHeader } from '../../components/common/PageHeader'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Rajalakshmi Engineering College" description="Admissions overview and institutional activity." action={<Link to="/college/applications" className="rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white">Review applications</Link>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Active applications" value="184" icon={FileCheck2} note="24 added this week" /><StatCard label="Pending verification" value="31" icon={ShieldCheck} note="Needs staff review" /><StatCard label="Available courses" value="18" icon={Building2} note="5 high demand" /><StatCard label="Student enquiries" value="67" icon={Users} note="12 unread" /></section>
      <section className="grid gap-5 xl:grid-cols-2"><DashboardCard title="Recent applications"><div className="divide-y divide-[var(--app-border)]">{['Aarav Mehta — B.Tech CSE', 'Nisha Rao — AI & Data Science', 'Kabir Shah — MBA'].map((name) => <Link key={name} to="/college/applications" className="flex items-center justify-between py-3 text-sm first:pt-0 last:pb-0"><span>{name}</span><ArrowRight size={16} className="text-[var(--app-accent)]" /></Link>)}</div></DashboardCard><DashboardCard title="Course demand"><div className="space-y-4">{[['Computer Science','92%'],['Artificial Intelligence','84%'],['Data Science','76%']].map(([course, value]) => <div key={course}><div className="mb-2 flex justify-between text-sm"><span>{course}</span><span className="text-[var(--app-muted)]">{value}</span></div><div className="h-1.5 rounded-full bg-[var(--app-hover)]"><div className="h-full rounded-full bg-[#246B54]" style={{ width: value }} /></div></div>)}</div></DashboardCard></section>
    </div>
  )
}
