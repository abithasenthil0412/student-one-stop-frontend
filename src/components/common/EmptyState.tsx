import type { ReactNode } from 'react'

interface EmptyStateProps {
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-[var(--app-border)] bg-[var(--app-card)] px-6 py-10 text-center">
      <h2 className="font-medium text-[var(--app-text)]">{title}</h2>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-[var(--app-muted)]">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
