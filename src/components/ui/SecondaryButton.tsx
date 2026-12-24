import type { ButtonHTMLAttributes } from 'react'

export function SecondaryButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`premium-button rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] px-4 py-2.5 text-sm font-medium text-[var(--app-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#397A60] disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ''}`}
    />
  )
}
