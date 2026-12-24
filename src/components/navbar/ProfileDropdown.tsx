import { ChevronDown, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export function ProfileDropdown() {
  const { user } = useAuth()
  const [open,setOpen]=useState(false)

  return (
    <div className="relative">
      <button aria-label="Profile menu" aria-expanded={open} onClick={()=>setOpen((value)=>!value)} className="flex items-center gap-2 rounded-xl border border-[var(--app-border)] px-2.5 py-2 text-sm text-[var(--app-text)] hover:bg-[var(--app-hover)]" type="button">
        <UserRound aria-hidden="true" size={17} />
        <span className="hidden max-w-32 truncate sm:inline">{user?.displayName ?? 'Profile'}</span>
        <ChevronDown aria-hidden="true" size={15} className="text-[var(--app-muted)]" />
      </button>
      {open&&<div className="absolute right-0 top-12 z-40 w-44 rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-2"><Link to="/student/profile" onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-[var(--app-muted)] hover:bg-[var(--app-hover)] hover:text-[var(--app-text)]">My profile</Link><Link to="/student/settings" onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-[var(--app-muted)] hover:bg-[var(--app-hover)] hover:text-[var(--app-text)]">Settings</Link></div>}
    </div>
  )
}
