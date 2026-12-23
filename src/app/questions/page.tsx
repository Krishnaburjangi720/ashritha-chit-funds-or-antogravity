import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqKnowledgeCentre } from '@/components/questions/FaqKnowledgeCentre'
import { GlossaryDirectory } from '@/components/questions/GlossaryDirectory'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'FAQ & Knowledge Centre',
  description:
    'Searchable frequently asked questions across eight chit fund categories, financial terminology glossary, and ability to add questions to your visit checklist.',
}

export default function QuestionsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Knowledge Centre"
        title="Questions & Financial Terminology"
        description="Search categorized questions, expand clear plain-text answers, explore our financial glossary, and save questions directly to your device Visit Checklist."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Questions' }]}
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <section aria-labelledby="faq-section-heading" className="space-y-6">
          <SectionHeading
            id="faq-section-heading"
            eyebrow="Categorised Questions"
            title="Frequently Asked Questions"
            description="Filter across all eight topic areas or add any question directly to your personal visit checklist."
          />
          <FaqKnowledgeCentre />
        </section>

        <section
          id="glossary"
          aria-labelledby="glossary-section-heading"
          className="space-y-6 border-t border-navy/15 pt-12"
        >
          <SectionHeading
            id="glossary-section-heading"
            eyebrow="Terminology Reference"
            title="Financial Terminology Glossary"
            description="Plain-English definitions of key terms used throughout chit agreements and our educational illustrations."
          />
          <GlossaryDirectory />
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-navy/15 bg-surface p-6">
          <div>
            <h2 className="font-serif text-xl font-semibold text-navy">
              Need Additional Guidance?
            </h2>
            <p className="mt-1 text-[15px] text-ink-muted">
              Review your saved questions in the Visit Checklist or consult Customer Support.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/visit-checklist"
              className="rounded-sm bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              Open Visit Checklist
            </Link>
            <Link
              href="/support"
              className="rounded-sm border border-navy/25 bg-paper px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
            >
              Customer Support
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}