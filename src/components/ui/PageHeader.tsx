import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  readonly label: string
  readonly href?: string
}

interface PageHeaderProps {
  readonly eyebrow?: string
  readonly title: string
  readonly description: string
  readonly breadcrumbs?: readonly BreadcrumbItem[]
}

export function PageHeader({ eyebrow, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-navy/15 bg-surface-tint/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    {index > 0 ? (
                      <ChevronRight className="h-3.5 w-3.5 text-ink-muted/70" aria-hidden="true" />
                    ) : null}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="underline-offset-4 transition-colors hover:text-navy hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current={isLast ? 'page' : undefined} className="font-medium text-navy">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>
        ) : null}

        {eyebrow ? (
          <div className="mb-3 flex items-center gap-3">
            <span className="inline-block h-[1px] w-8 bg-brass" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.16em] text-navy uppercase">{eyebrow}</p>
          </div>
        ) : null}

        <h1 className="max-w-3xl font-serif text-3xl leading-tight font-semibold text-navy sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-muted">{description}</p>
      </div>
    </section>
  )
}