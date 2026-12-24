import { ArrowRight, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'

const careers = [
  { name: 'Data Analyst', match: 'Strong match', skills: ['Data basics', 'Problem solving', 'Communication'], next: 'Study statistics and spreadsheets.' },
  { name: 'Software Developer', match: 'Good match', skills: ['Programming', 'Logic', 'Teamwork'], next: 'Build one small coding project.' },
  { name: 'Product Designer', match: 'Good match', skills: ['Design', 'Research', 'Communication'], next: 'Create a simple portfolio.' },
]

export default function CareerRecommendations() {
  return (
    <div className="space-y-6">
      <PageHeader title="Find Your Career" description="Sample career paths based on common student skills." action={<Link to="/student/skill-match" className="rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white">Know Your Skills</Link>} />
      <div className="grid gap-4 lg:grid-cols-3">
        {careers.map((career) => (
          <article key={career.name} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
            <span className="grid size-10 place-items-center rounded-lg border border-[var(--app-accent)]/20 bg-[var(--app-accent)]/10 text-[var(--app-accent)]"><BriefcaseBusiness size={19} /></span>
            <p className="mt-5 text-xs font-semibold text-[var(--app-accent)]">{career.match}</p>
            <h2 className="mt-1 text-lg font-semibold">{career.name}</h2>
            <div className="mt-4 flex flex-wrap gap-2">{career.skills.map((skill) => <span key={skill} className="rounded-md border border-[var(--app-border)] px-2 py-1 text-xs text-[var(--app-muted)]">{skill}</span>)}</div>
            <p className="mt-4 text-sm leading-6 text-[var(--app-muted)]">{career.next}</p>
            <Link to="/student/explore-colleges" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--app-accent)]">Find related colleges <ArrowRight size={15} /></Link>
          </article>
        ))}
      </div>
    </div>
  )
}
