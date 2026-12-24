import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BRAND_NAME } from '../../utils/brand'
import logoUrl from '../../assets/images/student-one-stop-logo.png'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'Find Your College', to: '/explore-colleges' },
] as const

export function PublicNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#123C32] text-white">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link className="flex items-center gap-2.5" to="/" onClick={() => setOpen(false)}>
          <img src={logoUrl} alt="" className="h-10 w-14 object-contain" />
          <span className="text-base font-semibold tracking-tight text-white sm:text-lg">{BRAND_NAME}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `rounded-lg px-3 py-2 text-sm transition ${isActive ? 'bg-[#397A60] text-white' : 'text-[#DCEAE2] hover:text-white'}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#DCEAE2] hover:text-white" to="/login">Login</Link>
          <Link className="rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-bold text-white" to="/register">Register</Link>
        </div>

        <button
          className="grid size-10 place-items-center rounded-lg border border-[var(--app-border)] md:hidden"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="nav-menu-enter border-t border-[var(--app-border)] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link key={link.to} className="rounded-lg px-3 py-3 text-sm text-[#DCEAE2] hover:bg-[#397A60] hover:text-white" to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link className="mt-2 rounded-lg border border-[var(--app-border)] px-3 py-3 text-center text-sm" to="/login" onClick={() => setOpen(false)}>Login</Link>
            <Link className="mt-1 rounded-lg bg-[#246B54] px-3 py-3 text-center text-sm font-bold text-white" to="/register" onClick={() => setOpen(false)}>Register</Link>
          </div>
        </nav>
      )}
    </header>
  )
}
