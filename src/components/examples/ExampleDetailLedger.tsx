'use client'

import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import type { FinancialExample } from '@/data/examples'
import {
  clampDiscount,
  computeExampleLedger,
  formatINR,
  parseINRInput,
} from '@/lib/calculations'

interface ExampleDetailLedgerProps {
  readonly example: FinancialExample
}

export function ExampleDetailLedger({ example }: ExampleDetailLedgerProps) {
  const [discountInput, setDiscountInput] = useState<string>(
    String(example.illustrativeDiscount)
  )
  const [appliedDiscount, setAppliedDiscount] = useState<number>(
    example.illustrativeDiscount
  )

  const ledger = computeExampleLedger(example, appliedDiscount)

  function handleInputChange(value: string) {
    setDiscountInput(value)
    const parsed = parseINRInput(value)
    if (parsed !== null) {
      setAppliedDiscount(clampDiscount(parsed, ledger.grossAmount))
    }
  }

  function handleInputBlur() {
    const parsed = parseINRInput(discountInput)
    const clamped =
      parsed === null
        ? example.illustrativeDiscount
        : clampDiscount(parsed, ledger.grossAmount)
    setAppliedDiscount(clamped)
    setDiscountInput(String(clamped))
  }

  function applyAlternativeDiscount() {
    setAppliedDiscount(ledger.alternativeDiscount)
    setDiscountInput(String(ledger.alternativeDiscount))
  }

  function handleReset() {
    setAppliedDiscount(example.illustrativeDiscount)
    setDiscountInput(String(example.illustrativeDiscount))
  }

  const parsedCurrent = parseINRInput(discountInput)
  const exceedsGross =
    parsedCurrent !== null && parsedCurrent > ledger.grossAmount
  const invalidEmpty = discountInput.trim().length === 0 || parsedCurrent === null

  return (
    <div className="space-y-8">
      <section
        aria-label={`Annotated calculation ledger for ${example.name}`}
        className="rounded-sm border border-navy/15 bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/15 bg-surface-tint/60 px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              Annotated Calculation Ledger
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-navy sm:text-2xl">
              {example.name} — Interactive Discount Illustration
            </h2>
          </div>
          <span className="rounded-sm border border-navy/20 bg-surface px-3 py-1 text-xs font-semibold tracking-wide text-navy uppercase">
            Fictional Illustration
          </span>
        </div>

        <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-navy/20 text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                  <th className="py-3 pr-4">Ledger Component</th>
                  <th className="py-3 text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10 text-[15px] sm:text-base">
                <tr>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-navy">Tickets in group</p>
                    <p className="text-sm text-ink-muted">Total participation units in this example</p>
                  </td>
                  <td className="tabular-figures py-3.5 text-right font-semibold text-navy">
                    {ledger.tickets}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-navy">Duration (Months)</p>
                    <p className="text-sm text-ink-muted">Number of scheduled monthly cycles</p>
                  </td>
                  <td className="tabular-figures py-3.5 text-right font-semibold text-navy">
                    {ledger.months} months
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-navy">Monthly contribution per ticket</p>
                    <p className="text-sm text-ink-muted">Base instalment amount per ticket</p>
                  </td>
                  <td className="tabular-figures py-3.5 text-right font-semibold text-navy">
                    {formatINR(ledger.monthlyContributionPerTicket)}
                  </td>
                </tr>
                <tr className="bg-surface-tint/45">
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-navy">Gross amount</p>
                    <p className="text-sm text-ink-muted">
                      {ledger.tickets} tickets × {formatINR(ledger.monthlyContributionPerTicket)}
                    </p>
                  </td>
                  <td
                    data-testid="ledger-gross-amount"
                    className="tabular-figures py-3.5 text-right text-lg font-semibold text-navy"
                  >
                    {formatINR(ledger.grossAmount)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-navy">
                      Illustrative discount{' '}
                      {ledger.isModified ? (
                        <span className="ml-1 inline-block rounded-sm bg-surface-tint px-2 py-0.5 text-xs font-semibold text-navy">
                          Edited
                        </span>
                      ) : null}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {ledger.discountSharePercent}% of gross (original:{' '}
                      {formatINR(ledger.originalDiscount)})
                    </p>
                  </td>
                  <td
                    data-testid="ledger-discount-amount"
                    className="tabular-figures py-3.5 text-right font-semibold text-navy"
                  >
                    −{formatINR(ledger.appliedDiscount)}
                  </td>
                </tr>
                <tr className="bg-paper">
                  <td className="py-4 pr-4">
                    <p className="font-serif text-lg font-semibold text-navy">
                      Illustrative net amount
                    </p>
                    <p className="text-sm text-ink-muted">
                      Gross amount − Illustrative discount (educational calculation only)
                    </p>
                  </td>
                  <td
                    data-testid="ledger-net-amount"
                    className="tabular-figures py-4 text-right text-xl font-bold text-teal"
                  >
                    {formatINR(ledger.netIllustration)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-sm border border-navy/15 bg-paper p-5">
              <div className="flex items-center gap-2 text-navy">
                <SlidersHorizontal className="h-4 w-4 text-teal" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold text-navy">
                  Adjust Illustrative Discount
                </h3>
              </div>

              <label
                htmlFor="illustrative-discount-input"
                className="mt-4 block text-sm font-medium text-navy"
              >
                Illustrative discount (₹0 to {formatINR(ledger.grossAmount)})
              </label>

              <div className="mt-2 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 items-center rounded-sm border border-navy/25 bg-surface px-3 text-base font-semibold text-navy"
                >
                  ₹
                </span>
                <input
                  id="illustrative-discount-input"
                  type="text"
                  inputMode="numeric"
                  value={discountInput}
                  onChange={(event) => handleInputChange(event.target.value)}
                  onBlur={handleInputBlur}
                  aria-describedby="discount-input-help"
                  className="tabular-figures h-11 w-full rounded-sm border border-navy/25 bg-surface px-3.5 text-base font-semibold text-navy transition-colors focus:border-teal"
                />
              </div>

              <p id="discount-input-help" className="mt-2 text-xs leading-relaxed text-ink-muted">
                {exceedsGross
                  ? `Capped at gross amount (${formatINR(ledger.grossAmount)}).`
                  : invalidEmpty
                    ? 'Enter a whole rupee amount; empty input restores the baseline on blur.'
                    : `Original illustrative discount is ${formatINR(ledger.originalDiscount)}.`}
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={applyAlternativeDiscount}
                  className="inline-flex w-full items-center justify-center rounded-sm bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
                >
                  Apply alternative discount ({formatINR(ledger.alternativeDiscount)})
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!ledger.isModified}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-navy/25 bg-surface px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Reset to original ({formatINR(ledger.originalDiscount)})</span>
                </button>
              </div>
            </div>

            <div className="rounded-sm border border-navy/15 bg-surface-tint/60 p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
                Alternative Discount Benchmark
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Half of the original illustrative discount ({formatINR(ledger.originalDiscount)} ÷ 2):
              </p>
              <dl className="mt-3 space-y-2 border-t border-navy/15 pt-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Alternative discount (50%)</dt>
                  <dd
                    data-testid="alternative-discount-value"
                    className="tabular-figures font-semibold text-navy"
                  >
                    {formatINR(ledger.alternativeDiscount)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Resulting net illustration</dt>
                  <dd
                    data-testid="alternative-net-value"
                    className="tabular-figures font-semibold text-teal"
                  >
                    {formatINR(ledger.alternativeNetIllustration)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Distinction between gross amount, net illustration, and continuing obligations"
        className="rounded-sm border border-navy/15 border-l-4 border-l-navy bg-surface p-5 sm:p-7"
      >
        <h3 className="font-serif text-xl font-semibold text-navy">
          Keep Gross, Net Illustration, and Payment Obligations Distinct
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-sm border border-navy/10 bg-paper p-4">
            <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
              1. Gross Amount
            </p>
            <p className="tabular-figures mt-1 text-xl font-semibold text-navy">
              {formatINR(ledger.grossAmount)}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Pooled cycle figure ({ledger.tickets} × {formatINR(ledger.monthlyContributionPerTicket)}).
            </p>
          </div>
          <div className="rounded-sm border border-navy/10 bg-paper p-4">
            <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
              2. Net Illustration
            </p>
            <p className="tabular-figures mt-1 text-xl font-semibold text-teal">
              {formatINR(ledger.netIllustration)}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Arithmetic deduction only; excludes real agreement conditions or security checks.
            </p>
          </div>
          <div className="rounded-sm border border-navy/10 bg-paper p-4">
            <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
              3. Payment Obligations
            </p>
            <p className="tabular-figures mt-1 text-xl font-semibold text-navy">
              {formatINR(ledger.monthlyContributionPerTicket)} / month
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Scheduled across {ledger.months} months ({formatINR(ledger.totalTenureBaseContributions)}{' '}
              base total per ticket), continuing even after selection.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}