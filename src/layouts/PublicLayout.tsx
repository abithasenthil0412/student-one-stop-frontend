import { Outlet } from 'react-router-dom'
import { PublicNavbar } from '../components/public/PublicNavbar'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--app-text)]">
      <PublicNavbar />
      <main className="page-enter"><Outlet /></main>
    </div>
  )
}
