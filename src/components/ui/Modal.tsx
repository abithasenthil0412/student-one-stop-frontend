import { X } from 'lucide-react'
import type { ReactNode } from 'react'

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onClick={onClose}>
      <section
        aria-labelledby="modal-title"
        aria-modal="true"
        className="w-full max-w-lg rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-[var(--app-text)]" id="modal-title">{title}</h2>
          <button aria-label="Close dialog" className="rounded-lg p-1 text-[var(--app-muted)] hover:bg-[var(--app-hover)]" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}
