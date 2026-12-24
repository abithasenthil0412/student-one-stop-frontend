import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  GitCompareArrows,
  GraduationCap,
  ListChecks,
  MessageCircle,
  Search,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { PublicFooter } from '../../components/public/PublicFooter'
import { PublicCollegeCard } from '../../components/public/PublicCollegeCard'
import { SectionHeading } from '../../components/public/SectionHeading'
import { demoColleges } from '../../data/demoData'

const platformFeatures = [
  {
    icon: BrainCircuit,
    title: 'AI skill assessment',
    text: 'Understand your strengths, interests and improvement areas through a structured assessment.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Career recommendations',
    text: 'Explore career paths that align with your skills, goals and preferred subjects.',
  },
  {
    icon: GraduationCap,
    title: 'College discovery',
    text: 'Find colleges and courses using practical filters such as location, type and programme.',
  },
  {
    icon: GitCompareArrows,
    title: 'College comparison',
    text: 'Review two or more sample institutions side by side before making a shortlist.',
  },
  {
    icon: MessageCircle,
    title: 'AI counselling',
    text: 'Get clear guidance on course selection, college options and common application questions.',
  },
  {
    icon: ListChecks,
    title: 'Admission tracking',
    text: 'Keep application tasks, documents and status updates organized in one place.',
  },
]

const howItWorks = [
  ['01', 'Create your student profile', 'Add your background, interests and educational goals.'],
  ['02', 'Add academic information', 'Enter your subjects, preferred streams and current academic level.'],
  ['03', 'Discover your strengths', 'Complete the skill assessment to identify areas of potential.'],
  ['04', 'Receive career recommendations', 'View roles and learning paths matched to your profile.'],
  ['05', 'Explore suitable colleges', 'Compare sample colleges and programmes that meet your criteria.'],
  ['06', 'Track your applications', 'Organize deadlines, documents and application progress.'],
]

export default function Home() {
  const [counts,setCounts]=useState([0,0,0,0])
  useEffect(()=>{
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCounts([6,12,4,2]); return }
    const targets=[6,12,4,2]
    const started=Date.now()
    const timer=window.setInterval(()=>{
      const progress=Math.min((Date.now()-started)/700,1)
      setCounts(targets.map((target)=>Math.round(target*progress)))
      if(progress===1)window.clearInterval(timer)
    },40)
    return ()=>window.clearInterval(timer)
  },[])
  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--app-border)] fade-in-section">
        <div className="absolute right-[8%] top-16 hidden size-20 rounded-full border border-[#397A60]/25 lg:block gentle-float" />
        <div className="absolute bottom-20 left-[3%] hidden size-10 rotate-12 border border-[#D9A441]/50 lg:block gentle-float" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:min-h-[520px] lg:grid-cols-[1.12fr_.88fr] lg:py-16">
          <div>
            <p className="text-sm font-semibold text-[var(--app-accent)]">Student education and career planning</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Find the Right College for You
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--app-muted)]">
              Understand your skills, explore career choices and find colleges that fit your goals.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#246B54] px-5 py-3 text-sm font-bold text-white"
                to="/explore-colleges"
              >
                Find Colleges <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] px-5 py-3 text-sm font-semibold text-[var(--app-text)]"
                to="/student/skill-match"
              >
                <Search size={17} aria-hidden="true" /> Know Your Skills
              </Link>
            </div>
          </div>

          <aside className="slide-up rounded-lg border border-white/10 bg-[#123C32] p-5 text-white shadow-lg sm:p-6" aria-label="Student profile preview">
            <div className="flex items-center justify-between border-b border-[var(--app-border)] pb-4">
              <div>
                <p className="text-xs text-[#DCEAE2]">Student readiness</p>
                <p className="mt-1 text-lg font-semibold">Profile overview</p>
              </div>
              <span className="grid size-10 place-items-center rounded-lg border border-[#DCEAE2]/20 bg-white/10 text-[#DCEAE2]">
                <UserRound size={18} aria-hidden="true" />
              </span>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/10 bg-white/10 p-4">
                <dt className="text-xs text-[#DCEAE2]">Skills assessed</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">{counts[0]}</dd>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/10 p-4">
                <dt className="text-xs text-[#DCEAE2]">Career matches</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">{counts[1]}</dd>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/10 p-4">
                <dt className="text-xs text-[#DCEAE2]">Saved colleges</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">{counts[2]}</dd>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/10 p-4">
                <dt className="text-xs text-[#DCEAE2]">Applications</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">{counts[3]}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-[#DCEAE2]">Illustrative student dashboard preview</p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
          <SectionHeading
            eyebrow="Platform"
            title="A structured path from interests to education"
            description="Student One Stop brings profile building, skill discovery, career guidance and college research into one clear workflow."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
              <p className="text-sm font-semibold">Understand your direction</p>
              <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">Use your interests and academic strengths to identify realistic career directions.</p>
            </div>
            <div className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
              <p className="text-sm font-semibold">Make informed choices</p>
              <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">Compare opportunities consistently and keep every application step organized.</p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-[var(--app-border)] bg-[#DCEAE2] fade-in-section text-[#25332D]"
        style={{ '--app-card': '#FFFFFF', '--app-text': '#25332D', '--app-muted': '#737D76', '--app-accent': '#246B54', '--app-border': 'rgba(37,51,45,.12)' } as CSSProperties}
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="Platform features"
            title="Tools for each stage of your education journey"
            description="A connected set of features helps you move from self-discovery to applications."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platformFeatures.map((feature) => (
              <article key={feature.title} className="card-hover rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
                <span className="grid size-10 place-items-center rounded-lg border border-[var(--app-accent)]/15 bg-[#246B54]/10 text-[var(--app-accent)]">
                  <feature.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 slide-up">
        <SectionHeading
          eyebrow="How it works"
          title="A clear six-step process"
          description="Build a complete profile, identify opportunities and manage applications at a comfortable pace."
          align="center"
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {howItWorks.map(([step, title, text]) => (
            <li key={step} className="card-hover rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
              <span className="text-xs font-bold text-[var(--app-accent)]">{step}</span>
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-[var(--app-border)]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="flex items-end justify-between gap-5">
            <SectionHeading
              eyebrow="Featured colleges"
              title="Explore real Chennai college profiles"
              description="Official institution names and website links are shown here. Fees and placement details remain unavailable unless published by the college."
            />
            <Link className="hidden items-center gap-2 text-sm font-semibold text-[var(--app-accent)] sm:flex" to="/explore-colleges">
              View all <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-3 scroll-smooth md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
            {demoColleges.slice(0, 3).map((college) => (
              <PublicCollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] px-6 py-9 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-semibold text-[var(--app-accent)]">Start planning</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Take the next step in your education journey.</h2>
          </div>
          <Link className="shrink-0 rounded-lg bg-[#246B54] px-5 py-3 text-sm font-bold text-white" to="/register">
            Create Student Account
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
