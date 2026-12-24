import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  action?: ReactNode
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--app-text)]">{title}</h1>
        {description && <p className="mt-1 text-sm text-[var(--app-muted)]">{description}</p>}
      </div>
      {action}
    </header>
  )
}
