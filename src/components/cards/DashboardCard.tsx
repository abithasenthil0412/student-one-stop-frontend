import type { ReactNode } from 'react'

interface DashboardCardProps {
  title: string
  children: ReactNode
  className?: string
}

export function DashboardCard({ title, children, className = '' }: DashboardCardProps) {
  return (
    <section className={`card-hover rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] p-5 shadow-sm ${className}`}>
      <h2 className="mb-4 text-sm font-semibold text-[var(--app-text)]">{title}</h2>
      {children}
    </section>
  )
}
