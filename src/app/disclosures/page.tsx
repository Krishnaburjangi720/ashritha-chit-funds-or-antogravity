import type { Metadata } from 'next'
import Link from 'next/link'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'
import { SITE_BRAND } from '@/data/site'

export const metadata: Metadata = {
  title: 'Disclosures (Draft)',
  description:
    'Draft educational illustration disclaimer, company information disclosure placeholders, and legal information placeholders pending verification and official approval.',
}

export default function DisclosuresPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Draft Policy & Compliance"
        title="Disclosures"
        description="Educational illustration disclaimers, corporate disclosure structure, and legal placeholders pending verification and formal approval prior to publication."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Disclosures' }]}
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <ComplianceNotice title="Draft Status — Pending Official Approval" badge="Draft Copy">
          This disclosures document is a structured draft placeholder. Publication requires formal
          verification of legal entity details, applicable statutory requirements, approved
          disclosures, and official contact channels.
        </ComplianceNotice>

        <section
          aria-labelledby="educational-disclaimer-heading"
          className="rounded-sm border border-navy/15 bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-3">
            <h2
              id="educational-disclaimer-heading"
              className="font-serif text-2xl font-semibold text-navy"
            >
              1. Educational Illustration Disclaimer
            </h2>
            <span className="rounded-sm bg-surface-tint px-2.5 py-0.5 text-xs font-semibold text-navy">
              Draft
            </span>
          </div>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-ink-muted">
            <p>{SITE_BRAND.illustrativeNotice}</p>
            <p>
              All arithmetic figures across Example A, Example B, and Example C—including ticket
              counts, monthly contributions, gross amounts, illustrative discounts, and
              illustrative net figures—are provided exclusively to help visitors understand how chit
              structures work conceptually.
            </p>
            <p>
              Receiving a net illustration does not represent an investment return, guaranteed
              payout, or waiver of future monthly instalments. Actual rights, obligations, foreman
              charges, dividends, and security requirements are governed solely by a signed written
              chit agreement.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="company-disclosure-heading"
          className="rounded-sm border border-navy/15 bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-3">
            <h2
              id="company-disclosure-heading"
              className="font-serif text-2xl font-semibold text-navy"
            >
              2. Company Information Disclosures (Placeholders)
            </h2>
            <span className="rounded-sm bg-surface-tint px-2.5 py-0.5 text-xs font-semibold text-navy">
              Pending Verification
            </span>
          </div>
          <dl className="mt-5 divide-y divide-navy/10 text-[15px]">
            <div className="grid gap-2 py-3.5 sm:grid-cols-12">
              <dt className="font-semibold text-navy sm:col-span-4">Supplied Brand Name</dt>
              <dd className="text-ink sm:col-span-8">{SITE_BRAND.name}</dd>
            </div>
            <div className="grid gap-2 py-3.5 sm:grid-cols-12">
              <dt className="font-semibold text-navy sm:col-span-4">Group Identity</dt>
              <dd className="text-ink sm:col-span-8">{SITE_BRAND.groupIdentity}</dd>
            </div>
            <div className="grid gap-2 py-3.5 sm:grid-cols-12">
              <dt className="font-semibold text-navy sm:col-span-4">
                Registered Legal Entity Name
              </dt>
              <dd className="text-ink-muted sm:col-span-8">
                [Placeholder — To be populated strictly from verified incorporation documents prior
                to publication]
              </dd>
            </div>
            <div className="grid gap-2 py-3.5 sm:grid-cols-12">
              <dt className="font-semibold text-navy sm:col-span-4">
                Statutory Registration &amp; Approvals
              </dt>
              <dd className="text-ink-muted sm:col-span-8">
                [Placeholder — Applicable chit registrar, statutory registration identifiers, and
                approvals to be verified and inserted prior to publication]
              </dd>
            </div>
            <div className="grid gap-2 py-3.5 sm:grid-cols-12">
              <dt className="font-semibold text-navy sm:col-span-4">
                Registered Office &amp; Official Contacts
              </dt>
              <dd className="text-ink-muted sm:col-span-8">
                [Placeholder — Official registered office address, phone lines, and email
                addresses are withheld until verified]
              </dd>
            </div>
          </dl>
        </section>

        <section
          aria-labelledby="legal-placeholders-heading"
          className="rounded-sm border border-navy/15 bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-3">
            <h2
              id="legal-placeholders-heading"
              className="font-serif text-2xl font-semibold text-navy"
            >
              3. Legal Information Placeholders
            </h2>
            <span className="rounded-sm bg-surface-tint px-2.5 py-0.5 text-xs font-semibold text-navy">
              Draft
            </span>
          </div>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink-muted">
            <li>
              <strong className="font-semibold text-navy">Applicable Law &amp; Jurisdiction:</strong>{' '}
              [Draft placeholder — Insert verified governing chit fund legislation, state rules,
              and jurisdictional disclosures upon legal sign-off.]
            </li>
            <li>
              <strong className="font-semibold text-navy">Grievance Officer Particulars:</strong>{' '}
              [Draft placeholder — Insert verified grievance redressal officer name, official
              postal address, email, and escalation SLA prior to launch.]
            </li>
            <li>
              <strong className="font-semibold text-navy">No Online Transaction Authority:</strong>{' '}
              This static website provides educational information only and cannot execute chit
              agreements, collect payments, or accept KYC documents.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/privacy" className="text-teal underline underline-offset-4">
            Read Privacy Notice (Draft)
          </Link>
          <Link href="/support" className="text-navy underline underline-offset-4">
            Customer Support Guidance
          </Link>
        </div>
      </div>
    </div>
  )
}