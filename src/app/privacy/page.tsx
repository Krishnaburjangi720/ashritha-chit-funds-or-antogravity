import type { Metadata } from 'next'
import Link from 'next/link'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Privacy Notice (Draft)',
  description:
    'Draft privacy notice explaining device-only browser interactions, zero personal data collection or transmission, and zero tracking or analytics.',
}

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Draft Policy & Privacy"
        title="Privacy Notice"
        description="Draft statement outlining how this static website avoids collecting, transmitting, or tracking visitor personal information."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]}
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <ComplianceNotice title="Draft Status — Pending Official Approval" badge="Draft Copy">
          This privacy notice remains clearly marked as a draft until reviewed, verified against
          applicable legal requirements, and formally approved by authorized company
          representatives prior to publication.
        </ComplianceNotice>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-sm border border-navy/15 bg-surface p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              01. Device-Only Interactions
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-navy">
              Local Browser Storage Only
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
              Interactive features—such as selecting questions on the Visit Checklist, saving FAQ
              items to your checklist, editing an illustrative discount, or comparing examples—run
              exclusively inside your own browser. Visit Checklist choices are stored locally in
              your browser&apos;s device storage (`localStorage`) so they remain available while you
              navigate across pages, and can be cleared at any time.
            </p>
          </article>

          <article className="rounded-sm border border-navy/15 bg-surface p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              02. Zero Data Collection
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-navy">
              No Personal Data Transmitted
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
              This website does not include member login portals, enrolment forms, KYC upload
              tools, payment checkouts, lead capture forms, or backend APIs. No names, telephone
              numbers, financial details, or personal records are collected or transmitted by this
              site.
            </p>
          </article>

          <article className="rounded-sm border border-navy/15 bg-surface p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              03. Zero Tracking
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-navy">
              No Analytics or Advertising Pixels
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
              No behavioral analytics scripts, advertising trackers, cross-site cookies, or
              third-party telemetry tags are included. Typographic fonts are bundled statically at
              build time so your browser does not send font requests to external servers when
              loading pages.
            </p>
          </article>
        </div>

        <section className="rounded-sm border border-navy/15 bg-surface p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-navy">
            Pre-Publication Policy Placeholders (Draft)
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
            [Draft placeholder — If official hosting infrastructure or future verified digital
            services introduce server access logs or statutory privacy contact channels, the approved
            legal entity name, data protection contact details, and jurisdiction-specific rights
            must be inserted here prior to publication.]
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/disclosures" className="text-teal underline underline-offset-4">
              View Disclosures (Draft)
            </Link>
            <Link href="/visit-checklist" className="text-navy underline underline-offset-4">
              Manage Your Device Visit Checklist
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}