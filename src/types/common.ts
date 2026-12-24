import type { LucideIcon } from 'lucide-react'

export interface NavigationItem {
  label: string
  to: string
  icon: LucideIcon
}

export interface CollegeSummary {
  id: string
  name: string
  location?: string
  description?: string
  tags?: string[]
  type?: string
  fees?: number
  courses?: string[]
  rating?: number
  image?: string
  eligibility?: string[]
  officialWebsite?: string
}

export type ApplicationStatus = 'complete' | 'current' | 'upcoming'

export interface TimelineItem {
  label: string
  status: ApplicationStatus
  date?: string
}
