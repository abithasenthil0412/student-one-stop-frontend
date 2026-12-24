import type { InputHTMLAttributes } from 'react'

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function CustomInput({ label, error, id, ...props }: CustomInputProps) {
  const inputId = id ?? props.name
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-[var(--app-text)]" htmlFor={inputId}>{label}</label>
      <input
        {...props}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] px-3.5 py-2.5 text-sm text-[var(--app-text)] outline-none placeholder:text-[var(--app-muted)] focus:border-[var(--app-accent)]/70 ${props.className ?? ''}`}
        id={inputId}
      />
      {error && <p className="text-xs text-rose-300">{error}</p>}
    </div>
  )
}
