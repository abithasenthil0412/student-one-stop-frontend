import { Save } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'

export default function CollegeProfile() {
  const [form, setForm] = useState({ name: 'Rajalakshmi Engineering College', location: 'Thandalam, Chennai, Tamil Nadu', email: 'admissions@rajalakshmi.org', phone: 'Not available', website: 'https://www.rajalakshmi.org/', description: 'Rajalakshmi Engineering College offers engineering and technology programmes at the Thandalam campus.' })
  const [saved, setSaved] = useState(false)
  const update = (field: string, value: string) => setForm((current) => ({ ...current, [field]: value }))
  return (
    <div className="space-y-6">
      <PageHeader title="College Profile" description="Review and update your college details." />
      <form onSubmit={(event) => { event.preventDefault(); setSaved(true); window.setTimeout(() => setSaved(false), 1800) }} className="max-w-3xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">{([['name','College name'],['location','Location'],['email','Email address'],['phone','Phone number'],['website','Website']] as const).map(([field,label]) => <label key={field} className="text-sm"><span className="mb-2 block">{label}</span><input required value={form[field]} onChange={(event) => update(field,event.target.value)} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3 outline-none focus:border-[var(--app-accent)]" /></label>)}</div>
        <label className="mt-4 block text-sm"><span className="mb-2 block">About the college</span><textarea required value={form.description} onChange={(event) => update('description',event.target.value)} className="min-h-28 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3 py-3 outline-none" /></label>
        {saved && <p role="status" className="mt-4 rounded-lg border border-[var(--app-accent)]/20 px-3 py-2 text-sm text-[var(--app-accent)]">College details saved.</p>}
        <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white"><Save size={16} /> Save details</button>
      </form>
    </div>
  )
}
