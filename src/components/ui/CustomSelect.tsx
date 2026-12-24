import type { SelectHTMLAttributes } from 'react'

export interface SelectOption {
  label: string
  value: string
}

interface CustomSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: SelectOption[]
}

export function CustomSelect({ label, options, id, ...props }: CustomSelectProps) {
  const selectId = id ?? props.name
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-[var(--app-text)]" htmlFor={selectId}>{label}</label>
      <select
        {...props}
        className={`w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-bg)] px-3.5 py-2.5 text-sm text-[var(--app-text)] outline-none focus:border-[var(--app-accent)]/70 ${props.className ?? ''}`}
        id={selectId}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}
