import { Search } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function SearchBar({ label = 'Search', className = '', ...props }: SearchBarProps) {
  return (
    <label className={`flex min-w-0 items-center gap-2 rounded-lg border border-[var(--app-border)] bg-[var(--app-sidebar)] px-3 py-2 text-[var(--app-muted)] focus-within:border-[var(--app-accent)]/50 ${className}`}>
      <Search aria-hidden="true" size={17} />
      <span className="sr-only">{label}</span>
      <input
        aria-label={label}
        className="min-w-0 flex-1 bg-transparent text-sm text-[var(--app-text)] outline-none placeholder:text-[var(--app-muted)]"
        placeholder={label}
        {...props}
      />
    </label>
  )
}
