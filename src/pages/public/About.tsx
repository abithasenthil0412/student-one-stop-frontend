import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Compass,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Target,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { PublicFooter } from '../../components/public/PublicFooter'
import { SectionHeading } from '../../components/public/SectionHeading'

const challenges = [
  {
    icon: Compass,
    title: 'Choosing the right course',
    text: 'Students often see many course options without a clear understanding of which subjects, skills or careers fit their goals.',
  },
  {
    icon: Lightbulb,
    title: 'Understanding personal strengths',
    text: 'Academic marks provide only part of the picture. Interests, aptitudes and preferred ways of working are also important.',
  },
  {
    icon: GraduationCap,
    title: 'Finding suitable colleges',
    text: 'Comparing locations, programmes, admission criteria and application requirements can be difficult across multiple institutions.',
  },
]

const platformProcess = [
  ['01', 'Student registration', 'Create an account and establish a personal education profile.'],
  ['02', 'Academic profile', 'Add subjects, academic level, interests and preferred learning areas.'],
  ['03', 'Skill assessment', 'Complete a structured assessment designed to identify strengths and development areas.'],
  ['04', 'Career recommendations', 'Explore career options and learning paths matched to the student profile.'],
  ['05', 'College discovery', 'Search and compare colleges, courses and programme requirements.'],
  ['06', 'Application tracking', 'Organize deadlines, documents and status updates in one place.'],
]

export default function About() {
  return (
    <div>
      <section className="border-b border-[var(--app-border)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:min-h-[520px] lg:grid-cols-[1.15fr_.85fr] lg:py-20">
          <div>
            <p className="text-sm font-semibold text-[var(--app-accent)]">About Student One Stop</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              About Our Platform
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--app-muted)]">
              Student One Stop is an education platform that helps students understand their strengths, explore relevant career paths and discover colleges through one clear experience.
            </p>
            <div className="mt-8">
              <Link
                className="inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-5 py-3 text-sm font-bold text-white"
                to="/explore-colleges"
              >
                Explore Colleges <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] p-6" aria-label="Platform purpose summary">
            <span className="grid size-12 place-items-center rounded-lg border border-[var(--app-accent)]/15 bg-[#246B54]/10 text-[var(--app-accent)]">
              <Target size={23} aria-hidden="true" />
            </span>
            <p className="mt-5 text-sm font-semibold">Our purpose</p>
            <p className="mt-3 text-sm leading-7 text-[var(--app-muted)]">
              To bring student information, career direction and college discovery together so education decisions become clearer and more practical.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="The challenge"
          title="Choosing an educational path can feel disconnected"
          description="Many students begin with limited information about themselves, available careers and the requirements of different colleges."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {challenges.map((challenge) => (
            <article key={challenge.title} className="card-hover rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
              <span className="grid size-10 place-items-center rounded-lg border border-[var(--app-accent)]/15 bg-[#246B54]/10 text-[var(--app-accent)]">
                <challenge.icon size={20} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{challenge.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">{challenge.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="border-y border-[var(--app-border)] bg-[#DCEAE2] text-[#25332D]"
        style={{ '--app-card': '#FFFFFF', '--app-text': '#25332D', '--app-muted': '#737D76', '--app-accent': '#246B54', '--app-border': 'rgba(37,51,45,.12)' } as CSSProperties}
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
          <SectionHeading
            eyebrow="Our solution"
            title="AI guidance with a structured, student-first process"
            description="Student One Stop combines self-assessment with practical education information."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
              <span className="text-[var(--app-accent)]"><BrainCircuit size={21} aria-hidden="true" /></span>
              <h2 className="mt-4 text-lg font-semibold">Skill and interest assessment</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">
                A guided assessment helps students identify areas of strength and interests that can inform their course and career choices.
              </p>
            </article>
            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
              <span className="text-[var(--app-accent)]"><ListChecks size={21} aria-hidden="true" /></span>
              <h2 className="mt-4 text-lg font-semibold">Connected recommendations</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">
                Career suggestions, college profiles and application tasks are presented together so students can compare options consistently.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Mission and vision"
          title="Clear direction for student decisions"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg border border-[var(--app-accent)]/15 bg-[#246B54]/10 text-[var(--app-accent)]">
                <Target size={20} aria-hidden="true" />
              </span>
              <h2 className="text-xl font-semibold">Our Mission</h2>
            </div>
            <p className="mt-5 text-sm leading-7 text-[var(--app-muted)]">
              To make education and career planning more understandable by helping students assess their potential, organize their academic information and evaluate suitable opportunities.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg border border-[#397A60]/15 bg-[#DCEAE2] text-[#246B54]">
                <Compass size={20} aria-hidden="true" />
              </span>
              <h2 className="text-xl font-semibold">Our Vision</h2>
            </div>
            <p className="mt-5 text-sm leading-7 text-[var(--app-muted)]">
              A future where every student can make a more confident education decision through clear self-knowledge, relevant information and an accessible planning process.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-[var(--app-border)]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="How the platform works"
            title="A complete path from profile to application"
            description="Each stage provides a practical next step for students planning their education."
            align="center"
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platformProcess.map(([step, title, text]) => (
              <li key={step} className="card-hover rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5">
                <span className="text-xs font-bold text-[var(--app-accent)]">{step}</span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Who benefits"
          title="Designed for students and institutions"
          description="The platform supports both sides of the education discovery and application process."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
            <span className="grid size-11 place-items-center rounded-lg border border-[var(--app-accent)]/15 bg-[#246B54]/10 text-[var(--app-accent)]">
              <UserRound size={21} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-semibold">Students</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--app-muted)]">
              {[
                'Discover personal skills and interests.',
                'Explore suitable careers and learning paths.',
                'Find and compare relevant colleges and courses.',
                'Track application requirements and progress.',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#246B54]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
            <span className="grid size-11 place-items-center rounded-lg border border-[#397A60]/15 bg-[#DCEAE2] text-[#246B54]">
              <Building2 size={21} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-semibold">Colleges</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--app-muted)]">
              {[
                'Manage institutional and course profiles.',
                'Present eligibility and programme information clearly.',
                'Review student applications in an organized workflow.',
                'Manage verification and admission records.',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#397A60]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] px-6 py-9 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-semibold text-[var(--app-accent)]">Continue your planning</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Explore opportunities or create an account.</h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link className="rounded-lg border border-[var(--app-border)] px-5 py-3 text-center text-sm font-semibold" to="/explore-colleges">
              Explore Colleges
            </Link>
            <Link className="rounded-lg bg-[#246B54] px-5 py-3 text-center text-sm font-bold text-white" to="/register">
              Register
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
