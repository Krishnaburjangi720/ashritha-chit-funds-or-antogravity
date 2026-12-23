import Link from 'next/link'
import { ArrowLeft, HelpCircle } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="rounded-sm border border-navy/15 bg-surface p-8 sm:p-12">
        <div className="flex items-center gap-3">
          <span className="inline-block h-[1px] w-8 bg-brass" aria-hidden="true" />
          <p className="tabular-figures text-xs font-semibold tracking-[0.16em] text-navy uppercase">
            Error 404 — Page Not Found
          </p>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold text-navy sm:text-4xl">
          The requested page could not be located
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
          The link you followed may have been typed incorrectly or the page does not exist in this
          corporate website. You can return to the homepage or visit one of our main educational
          sections below.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>
          <Link
            href="/support"
            className="inline-flex items-center gap-2 rounded-sm border border-navy/25 bg-paper px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>Customer Support</span>
          </Link>
        </div>

        <nav
          aria-label="Helpful page links"
          className="mt-8 border-t border-navy/15 pt-6 text-sm"
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-ink-muted uppercase">
            Available Sections
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-navy">
            <li>
              <Link href="/about" className="underline-offset-4 hover:text-teal hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link
                href="/how-it-works"
                className="underline-offset-4 hover:text-teal hover:underline"
              >
                How it works
              </Link>
            </li>
            <li>
              <Link href="/examples" className="underline-offset-4 hover:text-teal hover:underline">
                Examples
              </Link>
            </li>
            <li>
              <Link href="/questions" className="underline-offset-4 hover:text-teal hover:underline">
                Questions
              </Link>
            </li>
            <li>
              <Link href="/branches" className="underline-offset-4 hover:text-teal hover:underline">
                Branches
              </Link>
            </li>
            <li>
              <Link
                href="/visit-checklist"
                className="underline-offset-4 hover:text-teal hover:underline"
              >
                Visit checklist
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  )
}