import type { Metadata } from 'next'
import Link from 'next/link'
import { BranchDirectory } from '@/components/branches/BranchDirectory'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Branch Directory (Sample Entries)',
  description:
    'Branch directory showing two clearly labeled fictional sample branch entries, search and local area filters, and links to customer support.',
}

export default function BranchesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Sample Directory"
        title="Branch Directory"
        description="Browse and filter sample branch cards. Official branch street addresses, telephone numbers, and map locations are not invented and will be published only after official verification."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Branches' }]}
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <ComplianceNotice title="Fictional Sample Branch Entries Only" badge="Sample Layout">
          The two entries below are clearly labeled fictional sample branch entries designed to
          demonstrate directory layout and area filtering. No real addresses, phone numbers, or map
          locations are published until verified prior to launch.
        </ComplianceNotice>

        <BranchDirectory />

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-navy/15 bg-surface p-6">
          <div>
            <h2 className="font-serif text-xl font-semibold text-navy">
              Looking for Support Guidance or Pre-Visit Preparation?
            </h2>
            <p className="mt-1 text-[15px] text-ink-muted">
              Read our informational support guide or build a printable checklist before visiting any
              verified office.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/support"
              className="rounded-sm bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              Customer Support
            </Link>
            <Link
              href="/visit-checklist"
              className="rounded-sm border border-navy/25 bg-paper px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
            >
              Visit Checklist
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}