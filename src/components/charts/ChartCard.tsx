import type { ReactNode } from 'react'
import { DashboardCard } from '../cards/DashboardCard'

interface ChartCardProps {
  title: string
  children: ReactNode
  className?: string
}

export function ChartCard({ title, children, className }: ChartCardProps) {
  return <DashboardCard className={className} title={title}>{children}</DashboardCard>
}
