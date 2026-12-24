import { Bell, BookOpen, Building2, ClipboardCheck, FileText, IndianRupee, ShieldCheck, Gift } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { PortalLayout } from '../components/layouts/PortalLayout'
import type { NavigationItem } from '../types/common'

const items: NavigationItem[] = [
  { label: 'Dashboard', to: '/college', icon: Building2 },
  { label: 'College details', to: '/college/profile', icon: BookOpen },
  { label: 'Manage courses', to: '/college/courses', icon: ClipboardCheck },
  { label: 'Manage fees', to: '/college/fees', icon: IndianRupee },
  { label: 'Scholarships', to: '/college/scholarships', icon: Gift },
  { label: 'Applications', to: '/college/applications', icon: FileText },
  { label: 'Student verification', to: '/college/student-verification', icon: ShieldCheck },
  { label: 'Admission management', to: '/college/admission-management', icon: Bell },
]

export default function CollegeLayout() {
  return <PortalLayout items={items} portalName="College"><Outlet /></PortalLayout>
}
