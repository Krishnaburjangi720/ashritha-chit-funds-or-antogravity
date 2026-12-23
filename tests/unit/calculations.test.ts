import { describe, expect, it } from 'vitest'
import { EXAMPLE_MAP } from '@/data/examples'
import {
  calculateAlternativeDiscount,
  calculateGrossAmount,
  calculateNetIllustration,
  calculateTotalTenureBaseContributions,
  clampDiscount,
  computeExampleLedger,
  formatINR,
  parseINRInput,
} from '@/lib/calculations'

describe('Indian Rupee Formatting & Parsing', () => {
  it('formats amounts using Indian numbering system', () => {
    expect(formatINR(0)).toBe('₹0')
    expect(formatINR(5000)).toBe('₹5,000')
    expect(formatINR(88000)).toBe('₹88,000')
    expect(formatINR(100000)).toBe('₹1,00,000')
    expect(formatINR(176000)).toBe('₹1,76,000')
    expect(formatINR(200000)).toBe('₹2,00,000')
    expect(formatINR(1234567)).toBe('₹12,34,567')
    expect(formatINR(-5000)).toBe('-₹5,000')
  })

  it('guards against non-finite amounts', () => {
    expect(formatINR(Number.NaN)).toBe('₹0')
    expect(formatINR(Number.POSITIVE_INFINITY)).toBe('₹0')
  })

  it('parses formatted INR inputs safely', () => {
    expect(parseINRInput('12,000')).toBe(12000)
    expect(parseINRInput('₹24,000')).toBe(24000)
    expect(parseINRInput(' 6000 ')).toBe(6000)
    expect(parseINRInput('')).toBeNull()
    expect(parseINRInput('abc')).toBeNull()
    expect(parseINRInput('-500')).toBeNull()
  })
})

describe('Centralised Chit Calculation Rules', () => {
  it('calculates gross amount as tickets * monthly contribution per ticket', () => {
    expect(calculateGrossAmount(20, 5000)).toBe(100000)
    expect(calculateGrossAmount(25, 4000)).toBe(100000)
    expect(calculateGrossAmount(20, 10000)).toBe(200000)
    expect(calculateGrossAmount(0, 5000)).toBe(0)
    expect(calculateGrossAmount(-5, 5000)).toBe(0)
  })

  it('clamps discount between 0 and gross amount', () => {
    expect(clampDiscount(-100, 100000)).toBe(0)
    expect(clampDiscount(12000, 100000)).toBe(12000)
    expect(clampDiscount(250000, 100000)).toBe(100000)
    expect(clampDiscount(Number.NaN, 100000)).toBe(0)
  })

  it('calculates net illustration as gross minus illustrative discount', () => {
    expect(calculateNetIllustration(100000, 12000)).toBe(88000)
    expect(calculateNetIllustration(100000, 10000)).toBe(90000)
    expect(calculateNetIllustration(200000, 24000)).toBe(176000)
  })

  it('calculates alternative discount as half of original illustrative discount', () => {
    expect(calculateAlternativeDiscount(12000)).toBe(6000)
    expect(calculateAlternativeDiscount(10000)).toBe(5000)
    expect(calculateAlternativeDiscount(24000)).toBe(12000)
    expect(calculateAlternativeDiscount(0)).toBe(0)
  })

  it('calculates total tenure base contributions separately from net illustration', () => {
    expect(calculateTotalTenureBaseContributions(20, 5000)).toBe(100000)
    expect(calculateTotalTenureBaseContributions(25, 4000)).toBe(100000)
    expect(calculateTotalTenureBaseContributions(20, 10000)).toBe(200000)
  })

  it('computes complete ledger for Example A, B, and C accurately', () => {
    const ledgerA = computeExampleLedger(EXAMPLE_MAP['example-a'])
    expect(ledgerA.grossAmount).toBe(100000)
    expect(ledgerA.appliedDiscount).toBe(12000)
    expect(ledgerA.netIllustration).toBe(88000)
    expect(ledgerA.alternativeDiscount).toBe(6000)
    expect(ledgerA.alternativeNetIllustration).toBe(94000)
    expect(ledgerA.isModified).toBe(false)

    const ledgerB = computeExampleLedger(EXAMPLE_MAP['example-b'])
    expect(ledgerB.grossAmount).toBe(100000)
    expect(ledgerB.appliedDiscount).toBe(10000)
    expect(ledgerB.netIllustration).toBe(90000)
    expect(ledgerB.alternativeDiscount).toBe(5000)
    expect(ledgerB.alternativeNetIllustration).toBe(95000)

    const ledgerC = computeExampleLedger(EXAMPLE_MAP['example-c'])
    expect(ledgerC.grossAmount).toBe(200000)
    expect(ledgerC.appliedDiscount).toBe(24000)
    expect(ledgerC.netIllustration).toBe(176000)
    expect(ledgerC.alternativeDiscount).toBe(12000)
    expect(ledgerC.alternativeNetIllustration).toBe(188000)
  })

  it('supports editing discount and restoring baseline figures cleanly', () => {
    const edited = computeExampleLedger(EXAMPLE_MAP['example-a'], 6000)
    expect(edited.appliedDiscount).toBe(6000)
    expect(edited.netIllustration).toBe(94000)
    expect(edited.isModified).toBe(true)

    const reset = computeExampleLedger(EXAMPLE_MAP['example-a'])
    expect(reset.appliedDiscount).toBe(12000)
    expect(reset.netIllustration).toBe(88000)
    expect(reset.isModified).toBe(false)
  })
})