import { useState } from 'react'
import { useTheme } from '../../hooks/useTheme'
import { PageHeader } from '../../components/common/PageHeader'

export default function Settings() {
  const { theme, toggleTheme } = useTheme()
  const [emailUpdates, setEmailUpdates] = useState(true)
  const [saved, setSaved] = useState(false)
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Choose how the platform looks and sends updates." />
      <section className="max-w-2xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5 sm:p-6">
        <div className="space-y-5">
          <label className="flex items-center justify-between gap-4"><span><span className="block font-medium">Dark display</span><span className="text-sm text-[var(--app-muted)]">Current mode: {theme}</span></span><input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} className="size-5 accent-[#246B54]" /></label>
          <label className="flex items-center justify-between gap-4 border-t border-[var(--app-border)] pt-5"><span><span className="block font-medium">Email updates</span><span className="text-sm text-[var(--app-muted)]">Receive application and profile updates.</span></span><input type="checkbox" checked={emailUpdates} onChange={(event) => setEmailUpdates(event.target.checked)} className="size-5 accent-[#246B54]" /></label>
        </div>
        {saved && <p role="status" className="mt-5 rounded-lg border border-[var(--app-accent)]/20 px-3 py-2 text-sm text-[var(--app-accent)]">Settings saved.</p>}
        <button type="button" onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 1800) }} className="mt-5 rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white">Save settings</button>
      </section>
    </div>
  )
}
