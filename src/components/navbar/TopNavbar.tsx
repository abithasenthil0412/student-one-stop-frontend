import { NotificationPanel } from './NotificationPanel'
import { ProfileDropdown } from './ProfileDropdown'
import { SearchBar } from '../common/SearchBar'
import { ThemeToggle } from '../common/ThemeToggle'

interface TopNavbarProps {
  title: string
}

export function TopNavbar({ title }: TopNavbarProps) {
  return (
    <header className="flex min-h-16 items-center justify-between gap-3 border-b border-[var(--app-border)] bg-[var(--app-card)] px-4 py-3 sm:px-6">
      <h2 className="hidden text-sm font-medium text-[var(--app-text)] md:block">{title}</h2>
      <div className="ml-auto flex items-center gap-2">
        <SearchBar className="hidden w-56 sm:flex" />
        <NotificationPanel count={2} />
        <ThemeToggle />
        <ProfileDropdown />
      </div>
    </header>
  )
}
