import type { Metadata } from 'next'
import Link from 'next/link'
import { ClipboardList, FileText, HelpCircle, MapPin, ShieldAlert, Users } from 'lucide-react'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SITE_BRAND } from '@/data/site'

export const metadata: Metadata = {
  title: 'Customer Support',
  description:
    'Informational customer support guide for Ashritha Chit Funds covering general assistance, existing-member guidance, complaints and grievance principles, branch directory access, and visit checklist access.',
}

export default function SupportPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Help & Assistance"
        title="Customer Support Guidance"
        description="Clear informational guidance for general enquiries, existing subscribers, and grievance procedures—with direct access to the Visit Checklist and Sample Branch Directory."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Customer Support' }]}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <ComplianceNotice
          title="Informational Support Page — No Online Submissions"
          badge="Static Informational Guide"
        >
          This page provides customer support guidance only. In keeping with our strict
          device-only privacy approach, there are no online lead forms, contact submission systems,
          or member account portals on this website.
        </ComplianceNotice>

        <section aria-labelledby="support-channels-heading" className="space-y-6">
          <SectionHeading
            id="support-channels-heading"
            eyebrow="Support Categories"
            title="How Support Inquiries Are Structured"
          />

          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-sm border border-navy/15 bg-surface p-6">
              <HelpCircle className="h-6 w-6 text-teal" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                General Information Assistance
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                Prospective visitors seeking clarity on chit fund terms, ticket structures,
                educational examples, or required documentation can begin with our walkthrough,
                FAQ &amp; Knowledge Centre, and Visit Checklist.
              </p>
              <Link
                href="/questions"
                className="mt-4 inline-block text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
              >
                Explore FAQs &amp; Glossary
              </Link>
            </article>

            <article className="rounded-sm border border-navy/15 bg-surface p-6">
              <Users className="h-6 w-6 text-teal" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                Existing-Member Assistance
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                Existing subscribers looking for agreement schedules, receipt verification,
                disbursement documentation requirements, or continuing contribution clarifications
                should always verify details through officially published company channels and
                written agreements.
              </p>
              <Link
                href="/branches"
                className="mt-4 inline-block text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
              >
                View Sample Branch Directory
              </Link>
            </article>

            <article className="rounded-sm border border-navy/15 bg-surface p-6">
              <ShieldAlert className="h-6 w-6 text-teal" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                Complaints &amp; Grievance Information
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                Concerns regarding documentation, selection records, or customer service should be
                addressed in writing through verified grievance officer channels and documented in
                accordance with applicable chit fund regulations and agreement terms.
              </p>
              <Link
                href="/disclosures"
                className="mt-4 inline-block text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
              >
                Review Draft Disclosures
              </Link>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="verified-contact-heading"
          className="rounded-sm border border-navy/15 bg-surface p-6 sm:p-8"
        >
          <h2 id="verified-contact-heading" className="font-serif text-2xl font-semibold text-navy">
            Verified Contact Information Status
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {SITE_BRAND.publicationNotice}
          </p>
          <dl className="mt-6 grid gap-4 border-t border-navy/15 pt-5 text-[15px] md:grid-cols-3">
            <div className="rounded-sm border border-navy/10 bg-paper p-4">
              <dt className="text-xs font-semibold tracking-wider text-navy uppercase">
                Official Telephone
              </dt>
              <dd className="mt-1.5 text-ink-muted">
                Pending verification — official telephone numbers will be added upon approval.
              </dd>
            </div>
            <div className="rounded-sm border border-navy/10 bg-paper p-4">
              <dt className="text-xs font-semibold tracking-wider text-navy uppercase">
                Official Email &amp; Grievance Desk
              </dt>
              <dd className="mt-1.5 text-ink-muted">
                Pending verification — official email and grievance officer details will be added
                upon approval.
              </dd>
            </div>
            <div className="rounded-sm border border-navy/10 bg-paper p-4">
              <dt className="text-xs font-semibold tracking-wider text-navy uppercase">
                Registered Office Details
              </dt>
              <dd className="mt-1.5 text-ink-muted">
                Pending verification — official registered address details are withheld until
                approved.
              </dd>
            </div>
          </dl>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-navy/15 bg-surface p-6">
            <div className="flex items-center gap-2.5 text-navy">
              <MapPin className="h-5 w-5 text-teal" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-navy">Branch Directory Access</h2>
            </div>
            <p className="mt-2.5 text-[15px] text-ink-muted">
              Inspect the two clearly labeled fictional sample branch cards and area filters.
            </p>
            <Link
              href="/branches"
              className="mt-4 inline-flex items-center rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              Open Branch Directory
            </Link>
          </div>

          <div className="rounded-sm border border-navy/15 bg-surface p-6">
            <div className="flex items-center gap-2.5 text-navy">
              <ClipboardList className="h-5 w-5 text-teal" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-navy">
                Customer Visit Checklist Access
              </h2>
            </div>
            <p className="mt-2.5 text-[15px] text-ink-muted">
              Select predefined or FAQ questions, copy them, or print your selected checklist before
              speaking with an official representative.
            </p>
            <Link
              href="/visit-checklist"
              className="mt-4 inline-flex items-center rounded-sm border border-navy/25 bg-paper px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
            >
              Open Visit Checklist
            </Link>
          </div>
        </section>

        <section className="flex items-center gap-3 text-sm text-ink-muted">
          <FileText className="h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
          <p>
            Also review our{' '}
            <Link href="/privacy" className="font-semibold text-teal underline underline-offset-4">
              Privacy Notice (Draft)
            </Link>{' '}
            and{' '}
            <Link
              href="/disclosures"
              className="font-semibold text-teal underline underline-offset-4"
            >
              Disclosures (Draft)
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  )
}