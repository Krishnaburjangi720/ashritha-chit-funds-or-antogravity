export type ExampleSlug = 'example-a' | 'example-b' | 'example-c'

export interface FinancialExample {
  readonly id: ExampleSlug
  readonly slug: ExampleSlug
  readonly name: string
  readonly shortCode: 'A' | 'B' | 'C'
  readonly subtitle: string
  readonly tickets: number
  readonly months: number
  readonly monthlyContributionPerTicket: number
  readonly grossAmount: number
  readonly illustrativeDiscount: number
  readonly illustrativeNetAmount: number
  readonly summary: string
  readonly structuralFocus: string
  readonly assumptions: readonly string[]
}

export const FINANCIAL_EXAMPLES: readonly FinancialExample[] = [
  {
    id: 'example-a',
    slug: 'example-a',
    name: 'Example A',
    shortCode: 'A',
    subtitle: '20-month illustrative structure at ₹5,000 per ticket',
    tickets: 20,
    months: 20,
    monthlyContributionPerTicket: 5000,
    grossAmount: 100000,
    illustrativeDiscount: 12000,
    illustrativeNetAmount: 88000,
    summary:
      'A 20-ticket, 20-month educational example showing how a ₹5,000 monthly contribution per ticket combines to a ₹1,00,000 gross pool and a ₹88,000 illustrative net figure when a ₹12,000 illustrative discount is applied.',
    structuralFocus: 'Standard 20-month cycle illustrating balanced monthly commitment and gross pool size.',
    assumptions: [
      'Fictional educational illustration only; does not represent an active chit group or offer.',
      'Gross amount equals 20 tickets × ₹5,000 monthly contribution per ticket = ₹1,00,000.',
      'Illustrative net amount equals ₹1,00,000 gross minus ₹12,000 illustrative discount = ₹88,000.',
      'Receiving a net amount in any real chit agreement does not cancel remaining monthly contribution obligations across all 20 months.',
      'Actual deductions, dividends, documentation, and security terms depend strictly on the executed written agreement.',
    ],
  },
  {
    id: 'example-b',
    slug: 'example-b',
    name: 'Example B',
    shortCode: 'B',
    subtitle: '25-month illustrative structure at ₹4,000 per ticket',
    tickets: 25,
    months: 25,
    monthlyContributionPerTicket: 4000,
    grossAmount: 100000,
    illustrativeDiscount: 10000,
    illustrativeNetAmount: 90000,
    summary:
      'A 25-ticket, 25-month educational example reaching the same ₹1,00,000 gross amount as Example A through a lower ₹4,000 monthly contribution spread over a longer 25-month duration.',
    structuralFocus: 'Longer tenure with lower monthly outlay per ticket for the same ₹1,00,000 gross illustration.',
    assumptions: [
      'Fictional educational illustration only; does not represent an active chit group or offer.',
      'Gross amount equals 25 tickets × ₹4,000 monthly contribution per ticket = ₹1,00,000.',
      'Illustrative net amount equals ₹1,00,000 gross minus ₹10,000 illustrative discount = ₹90,000.',
      'Lower monthly contribution per ticket extends the total obligation schedule to 25 months.',
      'Actual deductions, dividends, documentation, and security terms depend strictly on the executed written agreement.',
    ],
  },
  {
    id: 'example-c',
    slug: 'example-c',
    name: 'Example C',
    shortCode: 'C',
    subtitle: '20-month illustrative structure at ₹10,000 per ticket',
    tickets: 20,
    months: 20,
    monthlyContributionPerTicket: 10000,
    grossAmount: 200000,
    illustrativeDiscount: 24000,
    illustrativeNetAmount: 176000,
    summary:
      'A 20-ticket, 20-month educational example showing how doubling the monthly contribution per ticket to ₹10,000 scales the gross pool to ₹2,00,000 and the illustrative net figure to ₹1,76,000.',
    structuralFocus: 'Higher contribution per ticket demonstrating proportional scaling of gross pool and illustrative discount.',
    assumptions: [
      'Fictional educational illustration only; does not represent an active chit group or offer.',
      'Gross amount equals 20 tickets × ₹10,000 monthly contribution per ticket = ₹2,00,000.',
      'Illustrative net amount equals ₹2,00,000 gross minus ₹24,000 illustrative discount = ₹1,76,000.',
      'A higher gross amount also corresponds to a ₹10,000 monthly payment obligation per ticket across all 20 months.',
      'Actual deductions, dividends, documentation, and security terms depend strictly on the executed written agreement.',
    ],
  },
] as const

export const EXAMPLE_MAP: Record<ExampleSlug, FinancialExample> = {
  'example-a': FINANCIAL_EXAMPLES[0]!,
  'example-b': FINANCIAL_EXAMPLES[1]!,
  'example-c': FINANCIAL_EXAMPLES[2]!,
}

export function getExampleBySlug(slug: string): FinancialExample | undefined {
  if (slug === 'example-a' || slug === 'example-b' || slug === 'example-c') {
    return EXAMPLE_MAP[slug]
  }
  return undefined
}