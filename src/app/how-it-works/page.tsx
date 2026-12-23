import type { Metadata } from 'next'
import Link from 'next/link'
import { WalkthroughExplorer } from '@/components/how-it-works/WalkthroughExplorer'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WALKTHROUGH_STEPS } from '@/data/walkthrough'

export const metadata: Metadata = {
  title: 'How Chit Funds Work',
  description:
    'Step-by-step plain-language explanation of subscribers, tickets, monthly contributions, selection under the agreement, gross amount, discount, net illustration, and continuing obligations.',
}

export default function HowItWorksPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Educational Guide"
        title="How Chit Funds Work"
        description="Explore every stage of a chit fund structure—from joining a group and paying monthly instalments to selection, illustrative discounts, and continuing obligations."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'How it works' }]}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <WalkthroughExplorer />

        <ComplianceNotice title="Educational Context Only" badge="No Guarantees">
          This walkthrough explains general chit fund concepts for educational clarity. Specific
          rules, permissible discount ceilings, security conditions, and payment schedules are
          governed strictly by the executed written chit agreement and applicable law.
        </ComplianceNotice>

        <section aria-labelledby="plain-text-guide-heading" className="space-y-6">
          <SectionHeading
            id="plain-text-guide-heading"
            eyebrow="Complete Reference"
            title="Plain-Text Explanation of All Steps"
            description="Every step from the interactive walkthrough is set out below in full plain text for direct reading or printing."
          />

          <ol className="space-y-4">
            {WALKTHROUGH_STEPS.map((step) => (
              <li
                key={step.id}
                className="rounded-sm border border-navy/15 bg-surface p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-3">
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    Step {step.stepNumber}: {step.title}
                  </h3>
                  <span className="rounded-sm bg-surface-tint px-2.5 py-0.5 text-xs font-semibold text-navy">
                    {step.conceptLabel}
                  </span>
                </div>
                <p className="mt-3 text-base font-medium text-ink">{step.summary}</p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                  {step.plainTextExplanation}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-3 text-sm">
                  <p className="text-navy">
                    <span className="font-semibold">Key takeaway:</span> {step.keyTakeaway}
                  </p>
                  <Link
                    href={step.relatedLink.href}
                    className="font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
                  >
                    {step.relatedLink.label}
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}