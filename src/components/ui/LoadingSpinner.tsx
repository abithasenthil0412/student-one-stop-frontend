interface LoadingSpinnerProps {
  label?: string
}

export function LoadingSpinner({ label = 'Loading' }: LoadingSpinnerProps) {
  return (
    <div aria-label={label} className="inline-flex items-center gap-2 text-sm text-[var(--app-muted)]" role="status">
      <span className="size-4 animate-spin rounded-full border-2 border-[var(--app-accent)]/30 border-t-[var(--app-accent)]" />
      {label}
    </div>
  )
}
