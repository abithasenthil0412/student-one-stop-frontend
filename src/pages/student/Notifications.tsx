import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'

export default function Notifications() {
  const [items, setItems] = useState([
    { id: 1, title: 'Document request', text: 'Rajalakshmi Institute of Technology needs one supporting document.', read: false },
    { id: 2, title: 'Profile update', text: 'Your skill assessment is ready to review.', read: false },
  ])
  const unread = items.filter((item) => !item.read).length
  return (
    <div className="space-y-6">
      <PageHeader title="Notifications" description={`${unread} unread notification${unread === 1 ? '' : 's'}.`} action={<button type="button" onClick={() => setItems((current) => current.map((item) => ({ ...item, read: true })))} className="rounded-lg border border-[var(--app-border)] px-4 py-2.5 text-sm">Mark all as read</button>} />
      <div className="max-w-3xl space-y-3">{items.map((item) => <article key={item.id} className={`rounded-xl border p-4 ${item.read ? 'border-[var(--app-border)] bg-[var(--app-card)]' : 'border-[var(--app-accent)]/30 bg-[var(--app-accent)]/5'}`}><div className="flex items-start justify-between gap-4"><div><p className="font-medium">{item.title}</p><p className="mt-1 text-sm text-[var(--app-muted)]">{item.text}</p></div><div className="flex gap-1"><button type="button" aria-label="Mark as read" onClick={() => setItems((current) => current.map((value) => value.id === item.id ? { ...value, read: true } : value))} className="rounded-lg p-2 text-[var(--app-muted)] hover:text-[var(--app-accent)]"><Check size={16} /></button><button type="button" aria-label="Remove notification" onClick={() => setItems((current) => current.filter((value) => value.id !== item.id))} className="rounded-lg p-2 text-[var(--app-muted)] hover:text-rose-500"><X size={16} /></button></div></div></article>)}</div>
    </div>
  )
}
