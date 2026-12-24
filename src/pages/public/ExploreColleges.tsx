import { Bookmark, Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PublicCollegeCard } from '../../components/public/PublicCollegeCard'
import { PublicFooter } from '../../components/public/PublicFooter'
import { SectionHeading } from '../../components/public/SectionHeading'
import { demoColleges } from '../../data/demoData'
import type { CollegeSummary } from '../../types/common'

export default function ExploreColleges() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('All locations')
  const [course, setCourse] = useState('All courses')
  const [fees, setFees] = useState('All fees')
  const [collegeType, setCollegeType] = useState('All types')
  const [eligibility, setEligibility] = useState('All eligibility')
  const [sort, setSort] = useState('name')
  const [shortlisted, setShortlisted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('eduplatform-shortlisted') ?? '[]') as string[] } catch { return [] }
  })
  const [compared, setCompared] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('eduplatform-compared') ?? '[]') as string[] } catch { return [] }
  })

  const locations = [...new Set(demoColleges.map((college) => college.location).filter((item): item is string => Boolean(item)))]
  const courses = [...new Set(demoColleges.flatMap((college) => college.courses ?? []))]
  const types = [...new Set(demoColleges.map((college) => college.type).filter((item): item is string => Boolean(item)))]

  const filtered = useMemo(() => {
    const result = demoColleges.filter((college) => {
      const haystack = college.name.toLowerCase()
      const matchesQuery = haystack.includes(query.trim().toLowerCase())
      const matchesLocation = location === 'All locations' || college.location === location
      const matchesCourse = course === 'All courses' || college.courses?.includes(course)
      const matchesType = collegeType === 'All types' || college.type === collegeType
      const matchesFees = fees === 'All fees' || fees === 'Fees not available'
      const matchesEligibility =
        eligibility === 'All eligibility' ||
        (eligibility === 'Official guidance available' && college.eligibilityStatus !== 'Not available') ||
        (eligibility === 'Eligibility not available' && college.eligibilityStatus === 'Not available')

      return matchesQuery && matchesLocation && matchesCourse && matchesType && matchesFees && matchesEligibility
    })

    return [...result].sort((a, b) => {
      if (sort === 'location') return (a.location ?? '').localeCompare(b.location ?? '')
      return a.name.localeCompare(b.name)
    })
  }, [query, location, course, collegeType, fees, eligibility, sort])

  const clearFilters = () => {
    setQuery('')
    setLocation('All locations')
    setCourse('All courses')
    setFees('All fees')
    setCollegeType('All types')
    setEligibility('All eligibility')
  }

  const toggleShortlist = (college: CollegeSummary) => {
    setShortlisted((current) => {
      const next = current.includes(college.id) ? current.filter((id) => id !== college.id) : [...current, college.id]
      localStorage.setItem('eduplatform-shortlisted', JSON.stringify(next))
      return next
    })
  }

  const toggleCompare = (college: CollegeSummary) => {
    setCompared((current) => {
      const next = current.includes(college.id)
        ? current.filter((id) => id !== college.id)
        : current.length >= 3
          ? current
          : [...current, college.id]
      localStorage.setItem('eduplatform-compared', JSON.stringify(next))
      return next
    })
  }

  const comparisonColleges = demoColleges.filter((college) => compared.includes(college.id))
  const hasFilters =
    Boolean(query) ||
    location !== 'All locations' ||
    course !== 'All courses' ||
    fees !== 'All fees' ||
    collegeType !== 'All types' ||
    eligibility !== 'All eligibility'

  return (
    <div>
      <section className="border-b border-[var(--app-border)]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <p className="text-sm font-semibold text-[var(--app-accent)]">College discovery</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Find Your College</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--app-muted)]">
            Search sample college profiles and compare the options that best match your study preferences.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.4fr_repeat(5,.8fr)]">
            <label className="relative md:col-span-2 xl:col-span-1">
              <span className="sr-only">Search colleges by name</span>
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--app-muted)]" size={18} aria-hidden="true" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search college name"
                className="h-12 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] pl-11 pr-4 text-sm outline-none placeholder:text-[var(--app-muted)] focus:border-[var(--app-accent)]/60"
              />
            </label>

            <label>
              <span className="sr-only">Location</span>
              <select value={location} onChange={(event) => setLocation(event.target.value)} className="h-12 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] px-3 text-sm outline-none">
                <option>All locations</option>
                {locations.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>

            <label>
              <span className="sr-only">Course</span>
              <select value={course} onChange={(event) => setCourse(event.target.value)} className="h-12 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] px-3 text-sm outline-none">
                <option>All courses</option>
                {courses.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>

            <label>
              <span className="sr-only">College type</span>
              <select value={collegeType} onChange={(event) => setCollegeType(event.target.value)} className="h-12 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] px-3 text-sm outline-none">
                <option>All types</option>
                {types.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>

            <label>
              <span className="sr-only">Fee range</span>
              <select value={fees} onChange={(event) => setFees(event.target.value)} className="h-12 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] px-3 text-sm outline-none">
                <option>All fees</option>
                <option>Fees not available</option>
              </select>
            </label>

            <label>
              <span className="sr-only">Eligibility</span>
              <select value={eligibility} onChange={(event) => setEligibility(event.target.value)} className="h-12 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] px-3 text-sm outline-none">
                <option>All eligibility</option>
                <option>Official guidance available</option>
                <option>Eligibility not available</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--app-muted)]">
            <span className="font-semibold text-[var(--app-text)]">{filtered.length}</span> sample colleges found
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {shortlisted.length > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--app-accent)]/20 bg-[#246B54]/10 px-3 py-2 text-xs font-semibold text-[var(--app-accent)]">
                <Bookmark size={14} aria-hidden="true" /> {shortlisted.length} shortlisted
              </span>
            )}
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm text-[var(--app-muted)] hover:text-[var(--app-text)]">
                <X size={15} aria-hidden="true" /> Clear filters
              </button>
            )}
            <label className="flex items-center gap-2 text-sm text-[var(--app-muted)]">
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span className="sr-only">Sort colleges</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] px-3 py-2 text-sm text-[var(--app-text)] outline-none">
                <option value="name">Name A–Z</option>
                <option value="location">Location A–Z</option>
              </select>
            </label>
          </div>
        </div>

        {comparisonColleges.length > 0 && (
          <aside className="mt-6 rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] p-5" aria-label="Selected colleges for comparison">
            <div className="flex items-center justify-between gap-4">
              <SectionHeading eyebrow="Comparison" title={`${comparisonColleges.length} college${comparisonColleges.length === 1 ? '' : 's'} selected`} />
              <button type="button" onClick={() => { setCompared([]); localStorage.setItem('eduplatform-compared', '[]') }} className="text-sm text-[var(--app-muted)] hover:text-[var(--app-text)]">Clear</button>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {comparisonColleges.map((college) => (
                <div key={college.id} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] p-4">
                  <p className="text-sm font-semibold">{college.name}</p>
                  <p className="mt-1 text-xs text-[var(--app-muted)]">{college.location}</p>
                  <p className="mt-3 text-xs text-[var(--app-muted)]">Sample fee: {college.feeLabel}</p>
                </div>
              ))}
            </div>
          </aside>
        )}

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((college) => (
              <PublicCollegeCard
                key={college.id}
                college={college}
                shortlisted={shortlisted.includes(college.id)}
                compared={compared.includes(college.id)}
                onShortlist={toggleShortlist}
                onCompare={toggleCompare}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-white/[0.14] py-16 text-center">
            <Search className="mx-auto text-[var(--app-accent)]" size={28} aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold">No colleges match your search</h2>
            <p className="mt-2 text-sm text-[var(--app-muted)]">Try changing or clearing one of the filters.</p>
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-4 py-2.5 text-sm">
                <X size={15} aria-hidden="true" /> Clear filters
              </button>
            )}
          </div>
        )}
      </section>

      <PublicFooter />
    </div>
  )
}
