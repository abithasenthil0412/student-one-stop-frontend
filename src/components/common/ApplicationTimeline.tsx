import type { TimelineItem } from '../../types/common'

interface ApplicationTimelineProps {
  items: TimelineItem[]
}

const statusClass: Record<TimelineItem['status'], string> = {
  complete: 'bg-[#5ED6A0]',
  current: 'bg-[#246B54] ring-4 ring-[var(--app-accent)]/10',
  upcoming: 'bg-[var(--app-border)]',
}

export function ApplicationTimeline({ items }: ApplicationTimelineProps) {
  return (
    <ol className="space-y-5">
      {items.map((item, index) => (
        <li className="flex gap-3" key={`${item.label}-${index}`}>
          <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-full ${statusClass[item.status]}`} />
          <div className="flex flex-1 justify-between gap-3">
            <span className="text-sm text-[var(--app-text)]">{item.label}</span>
            {item.date && <time className="text-xs text-[var(--app-muted)]">{item.date}</time>}
          </div>
        </li>
      ))}
    </ol>
  )
}
