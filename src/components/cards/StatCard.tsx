import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  icon?: LucideIcon
  note?: string
}

export function StatCard({ label, value, icon: Icon, note }: StatCardProps) {
  return (
    <article className="card-hover rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-[var(--app-muted)]">{label}</p>
        {Icon && <span className="rounded-lg border border-[var(--app-accent)]/20 bg-[var(--app-accent)]/10 p-2 text-[var(--app-accent)]"><Icon size={18} /></span>}
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-[var(--app-text)]">{value}</p>
      {note && <p className="mt-1 text-xs text-[var(--app-muted)]">{note}</p>}
    </article>
  )
}
