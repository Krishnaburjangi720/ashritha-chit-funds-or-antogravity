import type { Metadata } from 'next'
import { VisitChecklistManager } from '@/components/checklist/VisitChecklistManager'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Customer Visit Checklist',
  description:
    'Interactive, device-only visit checklist allowing visitors to select predefined or FAQ questions, remove items, clear selections, copy selected questions, and print selected items.',
}

export default function VisitChecklistPage() {
  return (
    <div>
      <div className="no-print">
        <PageHeader
          eyebrow="Customer Preparation Resource"
          title="Customer Visit Checklist"
          description="Select questions you wish to confirm before making any decision, add questions from the FAQ Knowledge Centre, copy your selection, or print only your selected questions."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Customer Support', href: '/support' },
            { label: 'Visit Checklist' },
          ]}
        />
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="no-print">
          <ComplianceNotice title="Device-Only Checklist Storage" badge="No Data Sent">
            Your checklist selections and FAQ additions are stored strictly inside your browser on
            this device and are never transmitted to any server.
          </ComplianceNotice>
        </div>

        <VisitChecklistManager />
      </div>
    </div>
  )
}