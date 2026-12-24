import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Building2,
  Bus,
  Check,
  Dumbbell,
  FlaskConical,
  GitCompareArrows,
  Home,
  Laptop,
  MapPin,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PublicFooter } from '../../components/public/PublicFooter'
import { SectionHeading } from '../../components/public/SectionHeading'
import { PrimaryButton } from '../../components/ui/PrimaryButton'
import { SecondaryButton } from '../../components/ui/SecondaryButton'
import { demoColleges } from '../../data/demoData'

function getStoredIds(key: string): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

export default function CollegeDetails() {
  const { collegeId } = useParams()
  const college = demoColleges.find((item) => item.id === collegeId)
  const [shortlisted, setShortlisted] = useState(() =>
    college ? getStoredIds('eduplatform-shortlisted').includes(college.id) : false,
  )
  const [compared, setCompared] = useState(() =>
    college ? getStoredIds('eduplatform-compared').includes(college.id) : false,
  )

  if (!college) {
    return (
      <div className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] px-6 py-12 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-lg border border-[#397A60]/15 bg-[#DCEAE2] text-[#246B54]">
            <Building2 size={22} aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-3xl font-bold">College Not Found</h1>
          <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">
            This college link may be incomplete or the demo record may no longer be available.
          </p>
          <Link
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-5 py-3 text-sm font-bold text-white"
            to="/explore-colleges"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Explore colleges
          </Link>
        </div>
      </div>
    )
  }

  const toggleShortlist = () => {
    const current = getStoredIds('eduplatform-shortlisted')
    const next = current.includes(college.id)
      ? current.filter((id) => id !== college.id)
      : [...current, college.id]
    localStorage.setItem('eduplatform-shortlisted', JSON.stringify(next))
    setShortlisted(next.includes(college.id))
  }

  const toggleCompare = () => {
    const current = getStoredIds('eduplatform-compared')
    const isIncluded = current.includes(college.id)
    const next = isIncluded
      ? current.filter((id) => id !== college.id)
      : current.length >= 3
        ? current
        : [...current, college.id]
    localStorage.setItem('eduplatform-compared', JSON.stringify(next))
    setCompared(next.includes(college.id))
  }

  const departmentFor = (course: string) => {
    if (/MBA|BBA|Business|Finance|Marketing/i.test(course)) return 'Management'
    if (/Art|Design|Media|Animation|Communication/i.test(course)) return 'Creative Studies'
    if (/Science|Data|Computer|Technology|AI/i.test(course)) return 'Science and Technology'
    return 'Academics'
  }

  const durationFor = (course: string) =>
    /^M\./i.test(course) || /^MBA/i.test(course) || /^PG/i.test(course) ? '2 years · Verify course duration' : '4 years · Verify course duration'

  const facilities = [
    { icon: BookOpen, name: 'Library', text: 'Availability: Not verified on the listed official sources.' },
    { icon: FlaskConical, name: 'Laboratories', text: 'Availability: Not verified on the listed official sources.' },
    { icon: Home, name: 'Hostel', text: 'Availability: Not verified on the listed official sources.' },
    { icon: Bus, name: 'Transportation', text: 'Availability: Not verified on the listed official sources.' },
    { icon: Dumbbell, name: 'Sports facilities', text: 'Availability: Not verified on the listed official sources.' },
  ]

  return (
    <div>
      <section className="border-b border-[var(--app-border)]">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <Link to="/explore-colleges" className="inline-flex items-center gap-2 text-sm text-[var(--app-muted)] hover:text-[var(--app-text)]">
            <ArrowLeft size={16} aria-hidden="true" /> Explore colleges
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#397A60]/20 bg-[#DCEAE2] px-2.5 py-1 text-xs font-bold text-[#246B54]">Official sources checked</span>
                <span className="rounded-md border border-[var(--app-border)] px-2.5 py-1 text-xs text-[var(--app-muted)]">{college.type}</span>
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">{college.name}</h1>
              <p className="mt-3 flex items-center gap-2 text-sm text-[var(--app-muted)]">
                <MapPin size={17} aria-hidden="true" /> {college.location}
              </p>
              <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--app-muted)]">{college.description}</p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <SecondaryButton type="button" onClick={toggleCompare} aria-pressed={compared} className="inline-flex items-center justify-center gap-2">
                {compared ? <Check size={17} /> : <GitCompareArrows size={17} />}
                {compared ? 'Added to comparison' : 'Compare'}
              </SecondaryButton>
              <SecondaryButton type="button" onClick={toggleShortlist} aria-pressed={shortlisted} className={`inline-flex items-center justify-center gap-2 ${shortlisted ? 'border-[var(--app-accent)]/30 text-[var(--app-accent)]' : ''}`}>
                {shortlisted ? <Check size={17} /> : <Bookmark size={17} />}
                {shortlisted ? 'Shortlisted' : 'Shortlist'}
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
              <SectionHeading eyebrow="About" title="About the College" />
              <p className="mt-5 text-sm leading-7 text-[var(--app-muted)]">
                {college.name} is presented as a real institution in the education catalogue. Verified fields come from the official sources listed below; information that could not be confirmed is marked “Not available.”
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  ['Academic environment', 'A structured learning environment with teaching, practical work and academic support.'],
                  ['Campus focus', college.tags?.join(', ') ?? 'General programmes'],
                  ['Verification', 'Official source information with unavailable fields marked clearly'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] p-4">
                    <p className="text-xs font-semibold text-[var(--app-accent)]">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">{text}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
              <SectionHeading eyebrow="Academics" title="Courses Offered" />
              <div className="mt-5 grid gap-3">
                {college.courses?.map((course) => (
                  <div key={course} className="grid gap-3 rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] p-4 md:grid-cols-[1.4fr_.8fr_.8fr_1fr] md:items-center">
                    <div>
                      <p className="text-xs text-[var(--app-muted)]">Course</p>
                      <p className="mt-1 text-sm font-semibold">{course}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--app-muted)]">Department</p>
                      <p className="mt-1 text-sm">{departmentFor(course)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--app-muted)]">Duration</p>
                      <p className="mt-1 text-sm">{durationFor(course)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--app-muted)]">Eligibility</p>
                      <p className="mt-1 text-sm leading-5 text-[var(--app-muted)]">{college.eligibility[0] ?? 'Verify with the institution'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
              <SectionHeading eyebrow="Campus" title="Facilities" />
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {facilities.map((facility) => (
                  <div key={facility.name} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] p-4">
                    <facility.icon size={20} className="text-[var(--app-accent)]" aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold">{facility.name}</p>
                    <p className="mt-2 text-xs leading-5 text-[var(--app-muted)]">{facility.text}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
              <SectionHeading eyebrow="Admission" title="Admission Information" />
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold">Eligibility requirements</p>
                  <ul className="mt-3 space-y-3">
                    {college.eligibility.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-6 text-[var(--app-muted)]">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#246B54]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold">General application process</p>
                  <ol className="mt-3 space-y-3 text-sm leading-6 text-[var(--app-muted)]">
                    <li>1. Review the course and current eligibility information.</li>
                    <li>2. Prepare academic documents and required application details.</li>
                    <li>3. Verify deadlines and submission instructions with the institution.</li>
                    <li>4. Keep application status and correspondence organized.</li>
                  </ol>
                </div>
              </div>
              <p className="mt-5 rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] px-4 py-3 text-xs text-[var(--app-muted)]">
                Important: Confirm current admission criteria, dates and document requirements on the official admissions page.
              </p>
            </article>

            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-6">
              <SectionHeading eyebrow="Careers" title="Placement Information" />
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  ['Career support', 'Resume preparation and interview guidance are typical areas of institutional support.'],
                  ['Internship planning', 'Students should ask for current internship partners and programme-specific availability.'],
                  ['Placement records', college.placementStatus],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] p-4">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-2 text-xs leading-5 text-[var(--app-muted)]">{text}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <aside className="space-y-6">
            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--app-accent)]">Fees and scholarships</p>
              <p className="mt-4 text-2xl font-bold">{college.feeLabel}</p>
              <p className="mt-1 text-xs text-[var(--app-muted)]">{college.feeStatus}</p>
              <div className="mt-5 border-t border-[var(--app-border)] pt-5">
                <p className="text-sm font-semibold">Scholarship information</p>
                <ul className="mt-3 space-y-2">
                  {college.scholarships.map((scholarship) => (
                    <li key={scholarship} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] px-3 py-2.5 text-sm text-[var(--app-muted)]">
                      {scholarship}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-xs leading-5 text-[var(--app-muted)]">Fee details are shown only when verified. Scholarship information should be confirmed on the official college website.</p>
            </article>

            <article className="rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] p-5">
              <p className="text-sm font-semibold">Profile information</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-[var(--app-muted)]">Established</dt><dd>{college.established}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-[var(--app-muted)]">Accreditation</dt><dd className="text-right">{college.accreditation}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-[var(--app-muted)]">College type</dt><dd className="text-right">{college.type}</dd></div>
              </dl>
            </article>

            <article className="rounded-xl border border-[var(--app-border)] bg-white p-5 text-[#25332D]">
              <p className="text-sm font-semibold">Official sources</p>
              <div className="mt-3 space-y-2">
                {college.officialSources.map((source) => (
                  <a key={source} href={source} target="_blank" rel="noreferrer" className="block break-all text-xs font-medium text-[#246B54] hover:text-[#397A60]">
                    {source}
                  </a>
                ))}
              </div>
              <a href={college.officialWebsite} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#246B54]">
                Visit official college website <ArrowRight size={15} />
              </a>
            </article>

            <article className="rounded-xl border border-[var(--app-accent)]/20 bg-[var(--app-sidebar)] p-5">
              <Laptop size={20} className="text-[var(--app-accent)]" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold">Need more guidance?</p>
              <p className="mt-2 text-xs leading-5 text-[var(--app-muted)]">Review the platform counsellor or explore other colleges in the demo catalogue.</p>
              <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--app-accent)]" to="/student/ai-counsellor">
                Open counsellor <ArrowRight size={15} />
              </Link>
            </article>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] px-6 py-8 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-semibold text-[var(--app-accent)]">Next step</p>
            <h2 className="mt-2 text-2xl font-bold">Interested in this college?</h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/student/applications"
              className="rounded-lg bg-[#246B54] px-5 py-3 text-center text-sm font-bold text-white"
            >
              Apply Now
            </Link>
            <PrimaryButton type="button" onClick={toggleShortlist} className="inline-flex items-center justify-center gap-2 px-5">
              {shortlisted ? <Check size={16} /> : <Bookmark size={16} />} {shortlisted ? 'Shortlisted' : 'Shortlist College'}
            </PrimaryButton>
            <Link to="/explore-colleges" className="rounded-lg border border-[var(--app-border)] px-5 py-3 text-center text-sm font-semibold">
              Explore More Colleges
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
