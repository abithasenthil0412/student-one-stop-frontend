import { Bell, Check } from 'lucide-react'
import { useState } from 'react'

interface NotificationPanelProps {
  count?: number
}

export function NotificationPanel({ count = 0 }: NotificationPanelProps) {
  const [open,setOpen]=useState(false)
  const [unread,setUnread]=useState(count)
  return (
    <div className="relative">
      <button aria-label={unread > 0 ? `${unread} notifications` : 'Notifications'} aria-expanded={open} className="relative rounded-xl border border-[var(--app-border)] p-2 text-[var(--app-muted)] transition hover:bg-[var(--app-hover)] hover:text-[var(--app-text)]" onClick={()=>setOpen((value)=>!value)} type="button">
        <Bell aria-hidden="true" size={18} />
        {unread > 0 && <span className="absolute -right-1 -top-1 min-w-4 rounded-full bg-[#246B54] px-1 text-[10px] leading-4 text-white">{unread}</span>}
      </button>
      {open && <div className="absolute right-0 top-12 z-40 w-72 rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-3 shadow-lg"><div className="flex items-center justify-between"><p className="text-sm font-semibold">Notifications</p><button type="button" onClick={()=>setUnread(0)} className="inline-flex items-center gap-1 text-xs text-[var(--app-accent)]"><Check size={14}/> Mark read</button></div><div className="mt-3 space-y-2"><div className="rounded-lg border border-[var(--app-border)] p-3"><p className="text-sm">Application update</p><p className="mt-1 text-xs text-[var(--app-muted)]">One college reviewed your details.</p></div><div className="rounded-lg border border-[var(--app-border)] p-3"><p className="text-sm">Profile reminder</p><p className="mt-1 text-xs text-[var(--app-muted)]">Complete your academic information.</p></div></div></div>}
    </div>
  )
}
