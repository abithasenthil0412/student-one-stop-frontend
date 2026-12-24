import { ArrowUp } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

interface AIChatInputProps {
  onSend: (message: string) => void
  placeholder?: string
  disabled?: boolean
}

export function AIChatInput({ onSend, placeholder = 'Ask a question...', disabled = false }: AIChatInputProps) {
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = message.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setMessage('')
  }

  return (
    <form className="focus-green flex gap-2 rounded-lg border border-[var(--app-border)] bg-white p-2" onSubmit={handleSubmit}>
      <input
        aria-label="Message"
        className="min-w-0 flex-1 bg-transparent px-2 text-sm text-[var(--app-text)] outline-none placeholder:text-[var(--app-muted)]"
        disabled={disabled}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={placeholder}
        value={message}
      />
      <button aria-label="Send message" className="premium-button rounded-lg bg-[#246B54] p-2 text-white disabled:opacity-40" disabled={disabled || !message.trim()} type="submit">
        <ArrowUp size={18} />
      </button>
    </form>
  )
}
