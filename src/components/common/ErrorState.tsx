interface ErrorStateProps {
  title?: string
  message: string
}

export function ErrorState({ title = 'Something went wrong', message }: ErrorStateProps) {
  return (
    <div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[0.06] p-5">
      <h2 className="font-medium text-[var(--app-text)]">{title}</h2>
      <p className="mt-1 text-sm text-[var(--app-muted)]">{message}</p>
    </div>
  )
}
