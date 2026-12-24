import { ArrowRight, Bell, BookOpen, BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { DashboardCard } from '../../components/cards/DashboardCard'
import { StatCard } from '../../components/cards/StatCard'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Your Dashboard" description="Your education plan is ready to review." action={<Link to="/student/skill-match" className="rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white">Know Your Skills</Link>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Profile completion" value="78%" icon={BookOpen} note="Updated 2 days ago" />
        <StatCard label="Career matches" value="12" icon={BriefcaseBusiness} note="Top match: Data Analyst" />
        <StatCard label="Saved colleges" value="6" icon={GraduationCap} note="3 require review" />
        <StatCard label="Applications" value="2" icon={Bell} note="1 status update" />
      </section>
      <section className="grid gap-5 xl:grid-cols-[1.4fr_.6fr]">
        <DashboardCard title="Recommended next steps">
          <div className="divide-y divide-[var(--app-border)]">
            {[['Complete your skill assessment', '18 minutes', '/student/skill-match'], ['Review Data Science colleges', '6 matches', '/student/explore-colleges'], ['Prepare application documents', '2 applications', '/student/applications']].map(([title, detail, to]) => (
              <Link key={title} to={to} className="flex items-center justify-between gap-4 py-4 text-sm first:pt-0 last:pb-0"><div><p className="font-medium">{title}</p><p className="mt-1 text-xs text-[var(--app-muted)]">{detail}</p></div><ArrowRight size={17} className="text-[var(--app-accent)]" /></Link>
            ))}
          </div>
        </DashboardCard>
        <DashboardCard title="Upcoming">
          <div className="space-y-3"><div className="rounded-lg border border-[var(--app-border)] p-3"><p className="text-xs text-[var(--app-muted)]">JAN 18</p><p className="mt-1 text-sm font-medium">Rajalakshmi Institute of Technology deadline</p></div><div className="rounded-lg border border-[var(--app-border)] p-3"><p className="text-xs text-[var(--app-muted)]">JAN 24</p><p className="mt-1 text-sm font-medium">Counselling session</p></div></div>
        </DashboardCard>
      </section>
    </div>
  )
}
