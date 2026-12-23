'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeftRight, RotateCcw } from 'lucide-react'
import { EXAMPLE_MAP, FINANCIAL_EXAMPLES, type ExampleSlug } from '@/data/examples'
import {
  calculateAlternativeDiscount,
  calculateTotalTenureBaseContributions,
  formatINR,
} from '@/lib/calculations'
import {
  buildComparisonQueryString,
  DEFAULT_COMPARISON,
  parseComparisonSearchParams,
  swapComparisonSelection,
} from '@/lib/comparison-url'

export function ExampleComparison() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const selection = parseComparisonSearchParams(searchParams)
  const leftExample = EXAMPLE_MAP[selection.left]
  const rightExample = EXAMPLE_MAP[selection.right]

  function updateComparison(nextLeft: ExampleSlug, nextRight: ExampleSlug) {
    const query = buildComparisonQueryString({ left: nextLeft, right: nextRight })
    router.replace(`${pathname}${query}`, { scroll: false })
  }

  function handleSwap() {
    const swapped = swapComparisonSelection(selection)
    updateComparison(swapped.left, swapped.right)
  }

  function handleReset() {
    updateComparison(DEFAULT_COMPARISON.left, DEFAULT_COMPARISON.right)
  }

  const isDefault =
    selection.left === DEFAULT_COMPARISON.left &&
    selection.right === DEFAULT_COMPARISON.right

  const rows = [
    {
      label: 'Tickets',
      left: `${leftExample.tickets}`,
      right: `${rightExample.tickets}`,
    },
    {
      label: 'Duration (Months)',
      left: `${leftExample.months} months`,
      right: `${rightExample.months} months`,
    },
    {
      label: 'Monthly contribution per ticket',
      left: formatINR(leftExample.monthlyContributionPerTicket),
      right: formatINR(rightExample.monthlyContributionPerTicket),
    },
    {
      label: 'Gross amount (Tickets × Monthly)',
      left: formatINR(leftExample.grossAmount),
      right: formatINR(rightExample.grossAmount),
      emphasize: true,
    },
    {
      label: 'Illustrative discount',
      left: formatINR(leftExample.illustrativeDiscount),
      right: formatINR(rightExample.illustrativeDiscount),
    },
    {
      label: 'Illustrative net amount (Gross − Discount)',
      left: formatINR(leftExample.illustrativeNetAmount),
      right: formatINR(rightExample.illustrativeNetAmount),
      highlightTeal: true,
    },
    {
      label: 'Alternative discount (50% of original)',
      left: formatINR(calculateAlternativeDiscount(leftExample.illustrativeDiscount)),
      right: formatINR(calculateAlternativeDiscount(rightExample.illustrativeDiscount)),
    },
    {
      label: 'Total base instalments per ticket across tenure',
      left: formatINR(
        calculateTotalTenureBaseContributions(
          leftExample.months,
          leftExample.monthlyContributionPerTicket
        )
      ),
      right: formatINR(
        calculateTotalTenureBaseContributions(
          rightExample.months,
          rightExample.monthlyContributionPerTicket
        )
      ),
    },
  ]

  return (
    <section
      aria-label="Compare two illustrative financial examples"
      className="rounded-sm border border-navy/15 bg-surface"
    >
      <div className="border-b border-navy/15 bg-surface-tint/60 p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              Side-by-Side Comparison
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-navy">
              Compare Two Illustrative Examples
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSwap}
              className="inline-flex items-center gap-2 rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              <span>Swap</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={isDefault}
              className="inline-flex items-center gap-2 rounded-sm border border-navy/25 bg-surface px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="compare-left-select"
              className="block text-sm font-semibold text-navy"
            >
              First Example
            </label>
            <select
              id="compare-left-select"
              value={selection.left}
              onChange={(event) =>
                updateComparison(event.target.value as ExampleSlug, selection.right)
              }
              className="mt-1.5 h-11 w-full rounded-sm border border-navy/25 bg-surface px-3 text-base font-medium text-navy"
            >
              {FINANCIAL_EXAMPLES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} — {formatINR(item.grossAmount)} gross ({item.months} months)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="compare-right-select"
              className="block text-sm font-semibold text-navy"
            >
              Second Example
            </label>
            <select
              id="compare-right-select"
              value={selection.right}
              onChange={(event) =>
                updateComparison(selection.left, event.target.value as ExampleSlug)
              }
              className="mt-1.5 h-11 w-full rounded-sm border border-navy/25 bg-surface px-3 text-base font-medium text-navy"
            >
              {FINANCIAL_EXAMPLES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} — {formatINR(item.grossAmount)} gross ({item.months} months)
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto p-5 sm:p-7">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-navy/20 text-sm font-semibold text-navy">
              <th className="py-3 pr-4">Illustration Metric</th>
              <th className="py-3 px-4 text-right">{leftExample.name}</th>
              <th className="py-3 pl-4 text-right">{rightExample.name}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10 text-[15px] sm:text-base">
            {rows.map((row) => (
              <tr
                key={row.label}
                className={
                  row.highlightTeal
                    ? 'bg-paper'
                    : row.emphasize
                      ? 'bg-surface-tint/45'
                      : undefined
                }
              >
                <td className="py-3.5 pr-4 font-medium text-ink">{row.label}</td>
                <td
                  data-testid={`compare-left-${row.label}`}
                  className={`tabular-figures py-3.5 px-4 text-right font-semibold ${
                    row.highlightTeal ? 'text-teal' : 'text-navy'
                  }`}
                >
                  {row.left}
                </td>
                <td
                  data-testid={`compare-right-${row.label}`}
                  className={`tabular-figures py-3.5 pl-4 text-right font-semibold ${
                    row.highlightTeal ? 'text-teal' : 'text-navy'
                  }`}
                >
                  {row.right}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/15 pt-5 text-sm">
          <p className="text-ink-muted">
            Current comparison URL parameters are preserved for bookmarking or sharing.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/examples/${leftExample.slug}`}
              className="font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
            >
              Open {leftExample.name} ledger
            </Link>
            <Link
              href={`/examples/${rightExample.slug}`}
              className="font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
            >
              Open {rightExample.name} ledger
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}