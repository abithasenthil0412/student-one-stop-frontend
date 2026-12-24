interface PagePlaceholderProps {
  title: string
}

export function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <section className="space-y-2">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--app-accent)]">
        Workspace
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-text)]">{title}</h1>
      <p className="text-sm text-[var(--app-muted)]">Page scaffold ready for implementation.</p>
    </section>
  )
}
