import { Info } from 'lucide-react'

interface ComplianceNoticeProps {
  readonly title: string
  readonly children: React.ReactNode
  readonly badge?: string
}

export function ComplianceNotice({ title, badge, children }: ComplianceNoticeProps) {
  return (
    <aside
      aria-label={title}
      className="rounded-sm border border-navy/20 border-l-4 border-l-brass bg-surface px-5 py-4 sm:px-6 sm:py-5"
    >
      <div className="flex items-start gap-3.5">
        <Info className="mt-1 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="font-serif text-base font-semibold text-navy">{title}</p>
            {badge ? (
              <span className="rounded-sm border border-navy/20 bg-surface-tint px-2 py-0.5 text-xs font-semibold tracking-wide text-navy uppercase">
                {badge}
              </span>
            ) : null}
          </div>
          <div className="text-[15px] leading-relaxed text-ink-muted">{children}</div>
        </div>
      </div>
    </aside>
  )
}