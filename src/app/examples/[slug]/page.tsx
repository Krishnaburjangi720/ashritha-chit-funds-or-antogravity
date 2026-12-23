import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ExampleDetailLedger } from '@/components/examples/ExampleDetailLedger'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { PageHeader } from '@/components/ui/PageHeader'
import { FINANCIAL_EXAMPLES, getExampleBySlug } from '@/data/examples'
import { SITE_BRAND } from '@/data/site'

export const dynamicParams = false

export function generateStaticParams(): Array<{ slug: string }> {
  return FINANCIAL_EXAMPLES.map((example) => ({ slug: example.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const example = getExampleBySlug(slug)

  if (!example) {
    return { title: 'Example Not Found' }
  }

  return {
    title: `${example.name} — Financial Illustration`,
    description: `${example.subtitle}. Interactive annotated ledger, editable illustrative discount, 50% alternative discount benchmark, and clear assumptions.`,
  }
}

export default async function ExampleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const example = getExampleBySlug(slug)

  if (!example) {
    notFound()
  }

  const otherExamples = FINANCIAL_EXAMPLES.filter((item) => item.slug !== example.slug)

  return (
    <div>
      <PageHeader
        eyebrow="Fictional Educational Example"
        title={example.name}
        description={example.summary}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examples', href: '/examples' },
          { label: example.name },
        ]}
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <ComplianceNotice title="Fictional Educational Illustration" badge="Non-Solicitation">
          {SITE_BRAND.illustrativeNotice}
        </ComplianceNotice>

        <ExampleDetailLedger example={example} />

        <section
          aria-labelledby="example-assumptions-heading"
          className="rounded-sm border border-navy/15 bg-surface p-6 sm:p-8"
        >
          <h2 id="example-assumptions-heading" className="font-serif text-2xl font-semibold text-navy">
            Assumptions &amp; Disclaimers for {example.name}
          </h2>
          <p className="mt-2 text-[15px] text-ink-muted">{example.structuralFocus}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink">
            {example.assumptions.map((assumption) => (
              <li key={assumption}>{assumption}</li>
            ))}
          </ul>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/15 pt-8">
          <Link
            href="/examples"
            className="inline-flex items-center gap-2 rounded-sm border border-navy/25 bg-surface px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Examples &amp; Comparison</span>
          </Link>

          <div className="flex flex-wrap gap-3">
            {otherExamples.map((other) => (
              <Link
                key={other.slug}
                href={`/examples/${other.slug}`}
                className="inline-flex items-center gap-1.5 rounded-sm bg-surface-tint px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-paper"
              >
                <span>Inspect {other.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}