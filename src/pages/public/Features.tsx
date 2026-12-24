import {
  ArrowRight,
  BrainCircuit,
  Building2,
  ClipboardCheck,
  GitCompareArrows,
  GraduationCap,
  ListChecks,
  MessageCircle,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { PublicFooter } from '../../components/public/PublicFooter'
import { SectionHeading } from '../../components/public/SectionHeading'
import { PrimaryButton } from '../../components/ui/PrimaryButton'
import { SecondaryButton } from '../../components/ui/SecondaryButton'

const studentFeatures = [
  {
    icon: BrainCircuit,
    title: 'AI Skill Assessment',
    text: 'Assess skills, interests and academic strengths through structured questions designed to identify areas of potential and further development.',
  },
  {
    icon: GraduationCap,
    title: 'Personalised Career Recommendations',
    text: 'Use a student profile and assessment results to explore career paths that match interests, preferred subjects and identified abilities.',
  },
  {
    icon: MessageCircle,
    title: 'AI Career Counsellor',
    text: 'Review career guidance, course suggestions and commonly asked education questions through a clear, supportive counselling experience. This demo does not connect to a live AI service.',
  },
  {
    icon: Search,
    title: 'Smart College Discovery',
    text: 'Search colleges using courses, location, fee ranges and eligibility criteria to build a focused list of suitable institutions.',
  },
  {
    icon: GitCompareArrows,
    title: 'College Comparison',
    text: 'Compare college profiles, courses and programme information side by side to understand differences and support informed decisions.',
  },
  {
    icon: ClipboardCheck,
    title: 'Application Tracking',
    text: 'Keep application submissions, document requirements, status updates and admission progress organized in one application view.',
  },
]

const roleFeatures = [
  {
    icon: Building2,
    title: 'College Management',
    text: 'Manage institutional profiles, available courses, fee information, scholarships and incoming student applications from a structured college workspace.',
  },
  {
    icon: ShieldCheck,
    title: 'Admin Management',
    text: 'Review student records, verify college submissions, generate platform reports and support consistent administration across the platform.',
  },
]

export default function Features() {
  const navigate = useNavigate()

  return (
    <div>
      <section className="border-b border-[var(--app-border)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:min-h-[500px] lg:grid-cols-[1.12fr_.88fr] lg:py-20">
          <div>
            <p className="text-sm font-semibold text-[var(--app-accent)]">Platform features</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              What You Can Do Here
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--app-muted)]">
              Discover tools for self-assessment, career planning, college discovery and application management, all organized in one education platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton type="button" onClick={() => navigate('/explore-colleges')} className="inline-flex items-center justify-center gap-2 px-5 py-3">
                Explore Colleges <ArrowRight size={17} aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton type="button" onClick={() => navigate('/register')} className="inline-flex items-center justify-center px-5 py-3">
                Get Started
              </SecondaryButton>
            </div>
          </div>

          <aside className="rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] p-6" aria-label="Feature overview">
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Student tools', 'Skill and career planning'],
                ['College tools', 'Profile and course management'],
                ['Discovery tools', 'Search and comparison'],
                ['Admin tools', 'Verification and reports'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] p-4">
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-2 text-xs leading-5 text-[var(--app-muted)]">{text}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="For students"
          title="Move from potential to a practical plan"
          description="A connected set of tools helps students understand their profile and take the next education step."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {studentFeatures.map((feature) => (
            <article key={feature.title} className="card-hover rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
              <span className="grid size-11 place-items-center rounded-lg border border-[var(--app-accent)]/15 bg-[#246B54]/10 text-[var(--app-accent)]">
                <feature.icon size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="border-y border-[var(--app-border)] bg-[#DCEAE2] text-[#25332D]"
        style={{ '--app-card': '#FFFFFF', '--app-text': '#25332D', '--app-muted': '#737D76', '--app-accent': '#246B54', '--app-border': 'rgba(37,51,45,.12)' } as CSSProperties}
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="For institutions"
            title="Clear tools for colleges and administrators"
            description="Dedicated capabilities support institutional profiles, application workflows and platform oversight."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {roleFeatures.map((feature) => (
              <article key={feature.title} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
                <span className="grid size-11 place-items-center rounded-lg border border-[#397A60]/15 bg-[#DCEAE2] text-[#246B54]">
                  <feature.icon size={21} aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-semibold">{feature.title}</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--app-muted)]">{feature.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              { icon: Building2, title: 'College profile', text: 'Institution details, location and programme information.' },
              { icon: Users, title: 'Student management', text: 'Student records and application review workflows.' },
              { icon: ListChecks, title: 'Reporting', text: 'Platform summaries for operational administration.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-bg)] p-5">
                <item.icon size={19} className="text-[var(--app-accent)]" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold">{item.title}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] px-6 py-9 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-semibold text-[var(--app-accent)]">Explore the platform</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Plan your education with more clarity.</h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <SecondaryButton type="button" onClick={() => navigate('/explore-colleges')} className="px-5 py-3">
              Explore Colleges
            </SecondaryButton>
            <PrimaryButton type="button" onClick={() => navigate('/register')} className="px-5 py-3">
              Register
            </PrimaryButton>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
