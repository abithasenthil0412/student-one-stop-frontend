import { Save, UserRound } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'

export default function MyProfile() {
  const [tab, setTab] = useState<'profile' | 'academic'>('profile')
  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState({ name: 'Aarav Mehta', email: 'aarav@example.com', phone: '+91 98765 43210', city: 'Bengaluru' })
  const [academic, setAcademic] = useState({ level: 'Class 12', stream: 'Science', percentage: '82', interest: 'Computer Science' })

  const update = (group: 'profile' | 'academic', field: string, value: string) => {
    if (group === 'profile') setProfile((current) => ({ ...current, [field]: value }))
    else setAcademic((current) => ({ ...current, [field]: value }))
  }

  const save = () => {
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="My Profile" description="Keep your personal and academic details up to date." />
      <div className="flex gap-2 border-b border-[var(--app-border)]">
        {(['profile', 'academic'] as const).map((item) => <button type="button" key={item} onClick={() => setTab(item)} className={`border-b-2 px-4 py-3 text-sm ${tab === item ? 'border-[var(--app-accent)] text-[var(--app-accent)]' : 'border-transparent text-[var(--app-muted)]'}`}>{item === 'profile' ? 'Personal details' : 'Academic details'}</button>)}
      </div>
      <section className="max-w-3xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5 sm:p-6">
        <div className="mb-6 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] text-[var(--app-accent)]"><UserRound size={20} /></span><div><p className="font-semibold">{profile.name}</p><p className="text-xs text-[var(--app-muted)]">Student profile</p></div></div>
        {tab === 'profile' ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {([['name', 'Full name'], ['email', 'Email address'], ['phone', 'Phone number'], ['city', 'City']] as const).map(([field, label]) => <label key={field} className="text-sm"><span className="mb-2 block">{label}</span><input value={profile[field]} onChange={(event) => update('profile', field, event.target.value)} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3 outline-none focus:border-[var(--app-accent)]" /></label>)}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm"><span className="mb-2 block">Current level</span><select value={academic.level} onChange={(event) => update('academic', 'level', event.target.value)} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3"><option>Class 10</option><option>Class 12</option><option>Undergraduate</option></select></label>
            <label className="text-sm"><span className="mb-2 block">Stream</span><input value={academic.stream} onChange={(event) => update('academic', 'stream', event.target.value)} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3" /></label>
            <label className="text-sm"><span className="mb-2 block">Marks or percentage</span><input value={academic.percentage} onChange={(event) => update('academic', 'percentage', event.target.value)} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3" /></label>
            <label className="text-sm"><span className="mb-2 block">Main interest</span><input value={academic.interest} onChange={(event) => update('academic', 'interest', event.target.value)} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3" /></label>
          </div>
        )}
        {saved && <p role="status" className="mt-4 rounded-lg border border-[var(--app-accent)]/20 bg-[var(--app-accent)]/10 px-3 py-2 text-sm text-[var(--app-accent)]">Changes saved.</p>}
        <button type="button" onClick={save} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white"><Save size={16} /> Save changes</button>
      </section>
    </div>
  )
}
