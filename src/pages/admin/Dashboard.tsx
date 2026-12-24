import { ArrowRight, Building2, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DashboardCard } from '../../components/cards/DashboardCard'
import { StatCard } from '../../components/cards/StatCard'
import { PageHeader } from '../../components/common/PageHeader'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Platform overview" description="Monitor platform growth, verification and AI operations." action={<Link to="/admin/reports" className="rounded-lg border border-[var(--app-border)] px-4 py-2.5 text-sm">Open reports</Link>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Registered students" value="12,480" icon={Users} note="+8.2% this month" /><StatCard label="Verified colleges" value="248" icon={Building2} note="12 pending review" /><StatCard label="AI recommendations" value="38,291" icon={Sparkles} note="98.4% successful" /><StatCard label="Open verifications" value="43" icon={ShieldCheck} note="Needs action" /></section>
      <section className="grid gap-5 xl:grid-cols-2"><DashboardCard title="Priority verification queue"><div className="divide-y divide-[var(--app-border)]">{['Agni College of Technology', 'Rajalakshmi Institute of Technology', 'Saveetha Engineering College'].map((name) => <Link key={name} to="/admin/verification" className="flex items-center justify-between py-3 text-sm first:pt-0 last:pb-0"><span>{name}</span><ArrowRight size={16} className="text-[var(--app-accent)]" /></Link>)}</div></DashboardCard><DashboardCard title="Platform health"><div className="space-y-3">{[['Recommendation service','Operational'],['Application workflow','Operational'],['College data sync','Monitoring']].map(([name,status]) => <div key={name} className="flex items-center justify-between rounded-lg border border-[var(--app-border)] px-3 py-3 text-sm"><span>{name}</span><span className={status === 'Operational' ? 'text-[var(--app-accent)]' : 'text-[var(--app-muted)]'}>{status}</span></div>)}</div></DashboardCard></section>
    </div>
  )
}
