import type { FinancialExample } from '@/data/examples'

export interface ExampleLedgerResult {
  readonly tickets: number
  readonly months: number
  readonly monthlyContributionPerTicket: number
  readonly grossAmount: number
  readonly originalDiscount: number
  readonly appliedDiscount: number
  readonly netIllustration: number
  readonly alternativeDiscount: number
  readonly alternativeNetIllustration: number
  readonly totalTenureBaseContributions: number
  readonly discountSharePercent: number
  readonly isModified: boolean
}

/**
 * Formats an integer or finite number using the Indian numbering system (e.g. ₹1,00,000).
 */
export function formatINR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0
  const absFormatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.abs(safeAmount))

  return safeAmount < 0 ? `-₹${absFormatted}` : `₹${absFormatted}`
}

/**
 * Parses user-entered INR text (allowing commas, spaces, or rupee symbol) into a whole number.
 */
export function parseINRInput(raw: string): number | null {
  const cleaned = raw.replace(/[₹,\s]/g, '').trim()
  if (!cleaned) {
    return null
  }
  if (!/^\d+(\.\d+)?$/.test(cleaned)) {
    return null
  }
  const parsed = Number(cleaned)
  if (!Number.isFinite(parsed)) {
    return null
  }
  return Math.round(parsed)
}

/**
 * Calculates Gross Amount = ticket count × monthly contribution per ticket.
 */
export function calculateGrossAmount(tickets: number, monthlyContributionPerTicket: number): number {
  if (!Number.isFinite(tickets) || !Number.isFinite(monthlyContributionPerTicket)) {
    return 0
  }
  if (tickets <= 0 || monthlyContributionPerTicket <= 0) {
    return 0
  }
  return Math.round(tickets * monthlyContributionPerTicket)
}

/**
 * Clamps an illustrative discount to valid non-negative bounds [0, grossAmount].
 */
export function clampDiscount(discount: number, grossAmount: number): number {
  if (!Number.isFinite(discount) || !Number.isFinite(grossAmount) || grossAmount <= 0) {
    return 0
  }
  return Math.min(Math.max(Math.round(discount), 0), Math.round(grossAmount))
}

/**
 * Calculates Net Illustration = gross − illustrative discount.
 */
export function calculateNetIllustration(grossAmount: number, illustrativeDiscount: number): number {
  const safeGross = Number.isFinite(grossAmount) && grossAmount > 0 ? Math.round(grossAmount) : 0
  const clamped = clampDiscount(illustrativeDiscount, safeGross)
  return safeGross - clamped
}

/**
 * Calculates Alternative Discount = half of the original illustrative discount.
 */
export function calculateAlternativeDiscount(originalIllustrativeDiscount: number): number {
  if (!Number.isFinite(originalIllustrativeDiscount) || originalIllustrativeDiscount <= 0) {
    return 0
  }
  return Math.round(originalIllustrativeDiscount / 2)
}

/**
 * Calculates total base contributions per ticket across all months (distinct from gross/net illustration).
 */
export function calculateTotalTenureBaseContributions(
  months: number,
  monthlyContributionPerTicket: number
): number {
  if (!Number.isFinite(months) || !Number.isFinite(monthlyContributionPerTicket)) {
    return 0
  }
  if (months <= 0 || monthlyContributionPerTicket <= 0) {
    return 0
  }
  return Math.round(months * monthlyContributionPerTicket)
}

/**
 * Computes the complete annotated financial illustration ledger for an example.
 */
export function computeExampleLedger(
  example: FinancialExample,
  customDiscount?: number
): ExampleLedgerResult {
  const grossAmount = calculateGrossAmount(example.tickets, example.monthlyContributionPerTicket)
  const originalDiscount = clampDiscount(example.illustrativeDiscount, grossAmount)
  const appliedDiscount =
    customDiscount === undefined ? originalDiscount : clampDiscount(customDiscount, grossAmount)
  const netIllustration = calculateNetIllustration(grossAmount, appliedDiscount)
  const alternativeDiscount = calculateAlternativeDiscount(originalDiscount)
  const alternativeNetIllustration = calculateNetIllustration(grossAmount, alternativeDiscount)
  const totalTenureBaseContributions = calculateTotalTenureBaseContributions(
    example.months,
    example.monthlyContributionPerTicket
  )
  const discountSharePercent =
    grossAmount > 0 ? Number(((appliedDiscount / grossAmount) * 100).toFixed(1)) : 0

  return {
    tickets: example.tickets,
    months: example.months,
    monthlyContributionPerTicket: example.monthlyContributionPerTicket,
    grossAmount,
    originalDiscount,
    appliedDiscount,
    netIllustration,
    alternativeDiscount,
    alternativeNetIllustration,
    totalTenureBaseContributions,
    discountSharePercent,
    isModified: appliedDiscount !== originalDiscount,
  }
}