import { Activity, Building2, ChartNoAxesCombined, FileSearch, Settings, ShieldCheck, Users } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { PortalLayout } from '../components/layouts/PortalLayout'
import type { NavigationItem } from '../types/common'

const items: NavigationItem[] = [
  { label: 'Dashboard', to: '/admin', icon: Activity },
  { label: 'Manage students', to: '/admin/students', icon: Users },
  { label: 'Manage colleges', to: '/admin/colleges', icon: Building2 },
  { label: 'Verification', to: '/admin/verification', icon: ShieldCheck },
  { label: 'View reports', to: '/admin/reports', icon: ChartNoAxesCombined },
  { label: 'Platform tools', to: '/admin/ai-management', icon: FileSearch },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
]

export default function AdminLayout() {
  return <PortalLayout items={items} portalName="Admin"><Outlet /></PortalLayout>
}
