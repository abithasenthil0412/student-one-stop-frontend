import type { ReactNode } from 'react'
import { Sidebar } from '../sidebar/Sidebar'
import { TopNavbar } from '../navbar/TopNavbar'
import type { NavigationItem } from '../../types/common'

interface PortalLayoutProps {
  children: ReactNode
  items: NavigationItem[]
  portalName: string
}

export function PortalLayout({ children, items, portalName }: PortalLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--app-text)] lg:flex">
      <Sidebar items={items} portalName={portalName} />
      <div className="min-w-0 flex-1">
        <TopNavbar title={`${portalName} workspace`} />
        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8">{children}</main>
      </div>
    </div>
  )
}
