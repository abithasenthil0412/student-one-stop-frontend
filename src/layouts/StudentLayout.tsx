import { Activity, Bell, BookOpen, BriefcaseBusiness, Building2, FileText, Heart, MessageCircle, Settings, UserRound } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { PortalLayout } from '../components/layouts/PortalLayout'
import type { NavigationItem } from '../types/common'

const items: NavigationItem[] = [
  { label: 'Dashboard', to: '/student', icon: Activity },
  { label: 'My profile', to: '/student/profile', icon: UserRound },
  { label: 'Ask for career help', to: '/student/ai-counsellor', icon: MessageCircle },
  { label: 'Know your skills', to: '/student/skill-match', icon: Heart },
  { label: 'Find your career', to: '/student/career-recommendations', icon: BriefcaseBusiness },
  { label: 'Find colleges', to: '/student/explore-colleges', icon: Building2 },
  { label: 'Compare colleges', to: '/student/compare-colleges', icon: BookOpen },
  { label: 'Applications', to: '/student/applications', icon: FileText },
  { label: 'Notifications', to: '/student/notifications', icon: Bell },
  { label: 'Settings', to: '/student/settings', icon: Settings },
]

export default function StudentLayout() {
  return <PortalLayout items={items} portalName="Student"><Outlet /></PortalLayout>
}
