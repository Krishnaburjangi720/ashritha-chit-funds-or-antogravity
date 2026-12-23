import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowRight } from 'lucide-react'
import { ExampleComparison } from '@/components/examples/ExampleComparison'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FINANCIAL_EXAMPLES } from '@/data/examples'
import { SITE_BRAND } from '@/data/site'
import { formatINR } from '@/lib/calculations'

export const metadata: Metadata = {
  title: 'Financial Examples & Comparison',
  description:
    'Review and compare three fictional educational chit fund examples (Example A, Example B, and Example C) with clear calculation rules and disclaimers.',
}

export default function ExamplesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Educational Illustrations"
        title="Financial Examples and Comparison"
        description="Examine three fictional educational examples illustrating how ticket count, tenure in months, monthly contribution per ticket, gross amount, and illustrative discount interact."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Examples' }]}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <ComplianceNotice title="Fictional Educational Illustrations Only" badge="Not Live Schemes">
          <p>{SITE_BRAND.illustrativeNotice}</p>
          <p className="mt-1.5">
            Gross amount, illustrative net amount, and continuing monthly customer payment
            obligations must always be evaluated as distinct concepts.
          </p>
        </ComplianceNotice>

        <section aria-labelledby="examples-overview-heading" className="space-y-6">
          <SectionHeading
            id="examples-overview-heading"
            eyebrow="Overview"
            title="Three Fictional Educational Examples"
            description="Select any example card to open its annotated ledger, edit the illustrative discount, test the 50% alternative discount, or reset to the original figures."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {FINANCIAL_EXAMPLES.map((example) => (
              <article
                key={example.slug}
                className="flex flex-col justify-between rounded-sm border border-navy/15 bg-surface p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-navy/10 pb-3">
                    <span className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
                      Illustration {example.shortCode}
                    </span>
                    <span className="rounded-sm bg-surface-tint px-2 py-0.5 text-xs font-semibold text-navy">
                      Fictional
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
                    {example.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{example.subtitle}</p>

                  <dl className="mt-5 divide-y divide-navy/10 text-sm">
                    <div className="flex justify-between py-2.5">
                      <dt className="text-ink-muted">Tickets / Months</dt>
                      <dd className="tabular-figures font-semibold text-navy">
                        {example.tickets} / {example.months} months
                      </dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-ink-muted">Monthly contribution</dt>
                      <dd className="tabular-figures font-semibold text-navy">
                        {formatINR(example.monthlyContributionPerTicket)}
                      </dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-ink-muted">Gross amount</dt>
                      <dd className="tabular-figures font-semibold text-navy">
                        {formatINR(example.grossAmount)}
                      </dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-ink-muted">Illustrative discount</dt>
                      <dd className="tabular-figures font-semibold text-navy">
                        {formatINR(example.illustrativeDiscount)}
                      </dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="font-semibold text-navy">Illustrative net amount</dt>
                      <dd className="tabular-figures font-bold text-teal">
                        {formatINR(example.illustrativeNetAmount)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <Link
                  href={`/examples/${example.slug}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
                >
                  <span>Open {example.name} Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <Suspense
          fallback={
            <div className="rounded-sm border border-navy/15 bg-surface p-8 text-center text-ink-muted">
              Loading comparison ledger...
            </div>
          }
        >
          <ExampleComparison />
        </Suspense>

        <section
          aria-labelledby="calculation-rules-heading"
          className="rounded-sm border border-navy/15 bg-surface p-6 sm:p-8"
        >
          <h2 id="calculation-rules-heading" className="font-serif text-2xl font-semibold text-navy">
            Illustration Calculation Rules &amp; Assumptions
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink-muted">
            <li>
              <strong className="font-semibold text-navy">Gross amount:</strong> ticket count ×
              monthly contribution per ticket.
            </li>
            <li>
              <strong className="font-semibold text-navy">Net illustration:</strong> gross amount −
              illustrative discount.
            </li>
            <li>
              <strong className="font-semibold text-navy">Alternative discount:</strong> half of
              the original illustrative discount for comparison purposes.
            </li>
            <li>
              <strong className="font-semibold text-navy">Separate obligations:</strong> actual
              monthly payment obligations across the full group duration continue independently of
              any net illustration.
            </li>
            <li>
              <strong className="font-semibold text-navy">Agreement terms:</strong> real chit
              transactions are governed solely by signed written chit agreements, applicable
              regulations, and verified company disclosures.
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}