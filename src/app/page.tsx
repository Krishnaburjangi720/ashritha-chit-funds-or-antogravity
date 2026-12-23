import Link from 'next/link'
import { ArrowRight, BookOpen, Calculator, ClipboardList, HelpCircle, MapPin } from 'lucide-react'
import { ComplianceNotice } from '@/components/ui/ComplianceNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EXAMPLE_MAP } from '@/data/examples'
import { FAQ_ITEMS } from '@/data/faqs'
import { SITE_BRAND } from '@/data/site'
import { formatINR } from '@/lib/calculations'

export default function HomePage() {
  const featuredExample = EXAMPLE_MAP['example-a']
  const faqPreview = FAQ_ITEMS.slice(0, 3)

  return (
    <div>
      {/* Corporate-first Hero */}
      <section className="border-b border-navy/15 bg-navy text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-22 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="inline-block h-[1px] w-10 bg-brass" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.18em] text-paper/80 uppercase">
                {SITE_BRAND.groupIdentity}
              </p>
            </div>
            <h1 className="mt-4 font-serif text-4xl leading-[1.15] font-semibold text-paper sm:text-5xl">
              {SITE_BRAND.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-paper/85 sm:text-xl">
              {SITE_BRAND.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 rounded-sm bg-teal px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-teal-hover"
              >
                <span>Explore How Chit Funds Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/examples"
                className="inline-flex items-center gap-2 rounded-sm border border-paper/35 bg-navy-deep px-5 py-3 text-base font-semibold text-paper transition-colors hover:border-paper/60 hover:bg-white/10"
              >
                <span>View Financial Examples</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-navy/15 bg-paper py-14 md:py-18">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Corporate Identity"
              title="Structured Information Before Any Financial Commitment"
              description="Ashritha Chit Funds, part of Ashritha Group, provides an educational corporate resource to help visitors understand how chit fund arrangements operate in practice."
            />
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Before participating in any chit agreement, prospective subscribers should clearly
              understand how tickets, monthly contributions, selection cycles, discounts, and
              continuing obligations work. This website focuses exclusively on plain-language
              explanation, transparent arithmetic illustrations, and customer preparation tools.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-teal underline underline-offset-4 hover:text-teal-hover"
              >
                <span>Read About Ashritha Chit Funds</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/disclosures"
                className="inline-flex items-center gap-1.5 text-navy underline underline-offset-4 hover:text-teal"
              >
                <span>Review Draft Disclosures</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-navy/15 bg-surface p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
                At a Glance
              </p>
              <dl className="mt-4 divide-y divide-navy/10 text-[15px]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Brand</dt>
                  <dd className="font-semibold text-navy">{SITE_BRAND.name}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Group Identity</dt>
                  <dd className="font-semibold text-navy">{SITE_BRAND.groupIdentity}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Website Scope</dt>
                  <dd className="font-semibold text-navy">Informational &amp; Educational</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Data Privacy</dt>
                  <dd className="font-semibold text-navy">No data collection or tracking</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Chit Fund Information Preview */}
      <section className="border-b border-navy/15 bg-surface-tint/55 py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Core Concepts"
              title="Understanding Chit Fund Mechanics"
              description="Four foundational principles every prospective participant should inspect before joining a group."
            />
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
            >
              <span>Open 8-step walkthrough</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Tickets & Subscribers',
                text: 'Each group defines a fixed ticket count and duration in months under a written chit agreement.',
              },
              {
                step: '02',
                title: 'Monthly Contributions',
                text: 'Every ticket carries a periodic instalment obligation across all scheduled months.',
              },
              {
                step: '03',
                title: 'Agreement Selection',
                text: 'Eligible non-prized tickets are selected per cycle strictly under the agreement rules.',
              },
              {
                step: '04',
                title: 'Continuing Obligations',
                text: 'Receiving a prized amount does not pause monthly instalments for remaining months.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-sm border border-navy/15 bg-surface p-5"
              >
                <p className="tabular-figures text-xs font-semibold tracking-[0.14em] text-navy uppercase">
                  Concept {item.step}
                </p>
                <div className="my-2.5 h-[1px] w-8 bg-brass" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Illustrative Financial Example */}
      <section className="border-b border-navy/15 bg-paper py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-5">
              <SectionHeading
                eyebrow="Featured Educational Example"
                title={featuredExample.name}
                description={featuredExample.summary}
              />
              <ComplianceNotice title="Educational Illustration Only" badge="Fictional Example">
                All figures shown in {featuredExample.name} are fictional illustrations. Gross amount,
                net illustration, and ongoing monthly obligations must always be considered
                separately.
              </ComplianceNotice>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/examples/${featuredExample.slug}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
                >
                  <span>Inspect {featuredExample.name} Ledger</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/examples"
                  className="inline-flex items-center gap-2 rounded-sm border border-navy/25 bg-surface px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
                >
                  <span>Compare All 3 Examples</span>
                </Link>
              </div>
            </div>

            <div className="rounded-sm border border-navy/15 bg-surface p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-4">
                <h3 className="font-serif text-xl font-semibold text-navy">
                  {featuredExample.name} Summary Schedule
                </h3>
                <span className="rounded-sm bg-surface-tint px-2.5 py-1 text-xs font-semibold text-navy">
                  Fictional Illustration
                </span>
              </div>
              <dl className="mt-4 divide-y divide-navy/10 text-[15px] sm:text-base">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Tickets / Duration</dt>
                  <dd className="tabular-figures font-semibold text-navy">
                    {featuredExample.tickets} tickets / {featuredExample.months} months
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Monthly contribution per ticket</dt>
                  <dd className="tabular-figures font-semibold text-navy">
                    {formatINR(featuredExample.monthlyContributionPerTicket)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-medium text-navy">Gross amount</dt>
                  <dd className="tabular-figures font-semibold text-navy">
                    {formatINR(featuredExample.grossAmount)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Illustrative discount</dt>
                  <dd className="tabular-figures font-semibold text-navy">
                    −{formatINR(featuredExample.illustrativeDiscount)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="font-serif text-lg font-semibold text-navy">
                    Illustrative net amount
                  </dt>
                  <dd className="tabular-figures text-xl font-bold text-teal">
                    {formatINR(featuredExample.illustrativeNetAmount)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Education Highlights */}
      <section className="border-b border-navy/15 bg-surface-tint/55 py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Education"
            title="Tools Designed for Informed Evaluation"
            description="Review concepts step by step, inspect calculations transparently, and organize your questions before speaking with a representative."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="flex flex-col justify-between rounded-sm border border-navy/15 bg-surface p-6">
              <div>
                <BookOpen className="h-6 w-6 text-teal" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                  Step-by-Step Walkthrough
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  Navigate eight structured lessons covering tickets, monthly contributions,
                  selection mechanics, and continuing obligations.
                </p>
              </div>
              <Link
                href="/how-it-works"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
              >
                <span>Start walkthrough</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            <article className="flex flex-col justify-between rounded-sm border border-navy/15 bg-surface p-6">
              <div>
                <Calculator className="h-6 w-6 text-teal" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                  Illustrative Comparison
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  Compare Examples A, B, and C side by side, test alternative discount scenarios,
                  and see how monthly schedules differ.
                </p>
              </div>
              <Link
                href="/examples"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
              >
                <span>Compare examples</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            <article className="flex flex-col justify-between rounded-sm border border-navy/15 bg-surface p-6">
              <div>
                <ClipboardList className="h-6 w-6 text-teal" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                  Printable Visit Checklist
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  Build a device-only list of questions from predefined prompts or FAQs, then copy
                  or print your selected items.
                </p>
              </div>
              <Link
                href="/visit-checklist"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
              >
                <span>Prepare checklist</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="border-b border-navy/15 bg-paper py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Knowledge Centre"
              title="Common Questions Answered"
              description="Explore categorized FAQs and a searchable financial terminology glossary."
            />
            <Link
              href="/questions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
            >
              <span>Browse all questions &amp; glossary</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {faqPreview.map((faq) => (
              <article key={faq.id} className="rounded-sm border border-navy/15 bg-surface p-6">
                <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                  {faq.category}
                </p>
                <h3 className="mt-2 font-serif text-lg leading-snug font-semibold text-navy">
                  {faq.question}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Branch Assistance Section */}
      <section className="bg-surface py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-navy/15 bg-paper p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 text-navy">
                  <MapPin className="h-5 w-5 text-teal" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Branch &amp; Customer Assistance
                  </p>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  Access Sample Branch Directory &amp; Customer Support
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  Review our informational support guidance or browse the two clearly labeled
                  fictional sample branch entries while official addresses and verified contact
                  channels are finalized prior to publication.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4">
                <Link
                  href="/branches"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-teal px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>View Branch Directory</span>
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-navy/25 bg-surface px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
                >
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Customer Support Guidance</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}