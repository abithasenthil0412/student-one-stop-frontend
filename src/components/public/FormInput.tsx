import type { InputHTMLAttributes, ReactNode } from 'react'

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
  trailing?: ReactNode
}

export function FormInput({ label, error, hint, trailing, id, ...props }: FormInputProps) {
  const inputId = id ?? props.name
  return (
    <div>
      <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-[var(--app-text)]">{label}</label>
      <div className="relative">
        <input
          {...props}
          id={inputId}
          aria-invalid={Boolean(error)}
          className={`focus-green w-full rounded-lg border bg-[var(--app-input)] px-4 py-3 text-sm text-[var(--app-text)] outline-none placeholder:text-[var(--app-muted)] ${error ? 'border-rose-400/70 success-enter' : 'border-[var(--app-border)]'} ${trailing ? 'pr-12' : ''}`}
        />
        {trailing && <div className="absolute right-2 top-1/2 -translate-y-1/2">{trailing}</div>}
      </div>
      {error ? <p className="mt-1.5 text-xs text-rose-300">{error}</p> : hint ? <p className="mt-1.5 text-xs text-[var(--app-muted)]">{hint}</p> : null}
    </div>
  )
}
