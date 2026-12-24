import { NavLink } from 'react-router-dom'
import type { NavigationItem } from '../../types/common'
import { BRAND_NAME } from '../../utils/brand'
import logoUrl from '../../assets/images/student-one-stop-logo.png'

interface SidebarProps {
  items: NavigationItem[]
  portalName: string
}

export function Sidebar({ items, portalName }: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-[#123C32] p-4 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="mb-5 flex items-center justify-between lg:mb-10 lg:block">
        <div>
          <img src={logoUrl} alt="" className="h-12 w-20 object-contain" />
          <p className="mt-2 text-sm font-semibold tracking-tight text-white">{BRAND_NAME}</p>
          <p className="mt-0.5 text-xs text-[#DCEAE2]">{portalName} portal</p>
        </div>
      </div>
      <nav aria-label={`${portalName} navigation`} className="flex gap-2 overflow-x-auto lg:flex-col">
        {items.map(({ label, to, icon: Icon }) => (
          <NavLink
            className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${isActive ? 'bg-[#DCEAE2] text-[#123C32]' : 'text-[#DCEAE2] hover:bg-white/10 hover:text-white'}`}
            end={to.endsWith('/student') || to.endsWith('/college') || to.endsWith('/admin')}
            key={to}
            to={to}
          >
            <Icon aria-hidden="true" size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
