import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SITE_BRAND } from '@/data/site'

export const metadata: Metadata = {
  title: 'About Ashritha Chit Funds',
  description:
    'Corporate introduction to Ashritha Chit Funds (Part of Ashritha Group), company purpose, approved brand identity, and links to disclosures and customer support.',
}

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow={SITE_BRAND.groupIdentity}
        title={`About ${SITE_BRAND.name}`}
        description="Corporate overview, group affiliation, and commitment to clear, educational communication on how chit fund arrangements work."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <SectionHeading
              eyebrow="Brand & Group Identity"
              title={`${SITE_BRAND.name} — ${SITE_BRAND.groupIdentity}`}
            />
            <p className="text-base leading-relaxed text-ink">
              {SITE_BRAND.name} operates under the {SITE_BRAND.groupIdentity} identity. This
              corporate website serves as a clear, accessible entry point for visitors seeking
              structured explanations of chit fund concepts, illustrative financial ledgers, and
              customer support resources.
            </p>
            <p className="text-base leading-relaxed text-ink-muted">
              Our communication approach prioritizes clarity over promotion. Every concept on this
              website—from tickets and monthly instalments to discounts and continuing
              obligations—is explained in plain English so visitors know what questions to ask and
              which documents to inspect before considering any agreement.
            </p>
          </div>

          <div className="rounded-sm border border-navy/15 bg-surface p-6 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              Corporate Information Summary
            </p>
            <dl className="mt-4 divide-y divide-navy/10 text-[15px]">
              <div className="py-3">
                <dt className="text-xs font-semibold text-ink-muted uppercase">Brand Name</dt>
                <dd className="mt-1 font-semibold text-navy">{SITE_BRAND.name}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-semibold text-ink-muted uppercase">Group Identity</dt>
                <dd className="mt-1 font-semibold text-navy">{SITE_BRAND.groupIdentity}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-semibold text-ink-muted uppercase">
                  Website Purpose
                </dt>
                <dd className="mt-1 text-ink">
                  Corporate introduction, chit fund education, illustrative calculations, and
                  support guidance
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-semibold text-ink-muted uppercase">
                  Verification Status
                </dt>
                <dd className="mt-1 text-ink-muted">
                  Official legal entity details, registration identifiers, and branch contact
                  details remain pending verification prior to publication.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Plain-Language Clarity',
              body: 'Chit fund terminology is presented neutrally, clearly separating gross pool concepts, illustrative discounts, and ongoing monthly obligations.',
            },
            {
              title: 'Strict Non-Promotional Approach',
              body: 'This corporate website presents educational examples rather than active schemes, return guarantees, testimonials, or countdown offers.',
            },
            {
              title: 'Visitor Preparation',
              body: 'Prospective and existing subscribers can review FAQs, explore glossary terms, and assemble a printable checklist ahead of branch discussions.',
            },
          ].map((pillar) => (
            <article key={pillar.title} className="rounded-sm border border-navy/15 bg-surface p-6">
              <div className="mb-3 h-[2px] w-8 bg-brass" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-navy">{pillar.title}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{pillar.body}</p>
            </article>
          ))}
        </section>

        <ComplianceNotice title="Pre-Publication Verification Notice" badge="Corporate Compliance">
          <p>{SITE_BRAND.publicationNotice}</p>
          <p className="mt-2">
            No company history, awards, regulatory registration numbers, management profiles, or
            operating metrics are invented on this site.
          </p>
        </ComplianceNotice>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-navy/15 bg-surface p-6">
          <div>
            <h2 className="font-serif text-xl font-semibold text-navy">
              Disclosures &amp; Customer Support
            </h2>
            <p className="mt-1 text-[15px] text-ink-muted">
              Review draft company disclosures or access customer support guidance and branch
              placeholders.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/disclosures"
              className="inline-flex items-center gap-2 rounded-sm bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              <span>View Disclosures</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 rounded-sm border border-navy/25 bg-paper px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
            >
              <span>Customer Support</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}