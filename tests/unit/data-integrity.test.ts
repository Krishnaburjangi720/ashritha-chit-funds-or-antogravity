import { describe, expect, it } from 'vitest'
import { SAMPLE_BRANCHES } from '@/data/branches'
import { EXAMPLE_MAP, FINANCIAL_EXAMPLES } from '@/data/examples'
import { FAQ_CATEGORIES, FAQ_ITEMS, GLOSSARY_TERMS } from '@/data/faqs'
import { FOOTER_LINKS, HELP_NAV_LINK, PRIMARY_NAV_LINKS, SITE_BRAND } from '@/data/site'
import { WALKTHROUGH_STEPS } from '@/data/walkthrough'

describe('Blueprint Data & Compliance Integrity', () => {
  it('matches approved brand and group identity', () => {
    expect(SITE_BRAND.name).toBe('Ashritha Chit Funds')
    expect(SITE_BRAND.groupIdentity).toBe('Part of Ashritha Group')
  })

  it('defines exact six primary nav links, prominent Help link, and six footer links', () => {
    expect(PRIMARY_NAV_LINKS.map((l) => l.label)).toEqual([
      'Home',
      'About',
      'How it works',
      'Examples',
      'Questions',
      'Branches',
    ])
    expect(HELP_NAV_LINK.label).toBe('Help')
    expect(HELP_NAV_LINK.href).toBe('/support')

    expect(FOOTER_LINKS.map((l) => l.label)).toEqual([
      'About',
      'Customer support',
      'Visit checklist',
      'Disclosures',
      'Privacy',
      'Branch information',
    ])
  })

  it('matches exact financial figures for Example A, B, and C', () => {
    expect(FINANCIAL_EXAMPLES).toHaveLength(3)

    expect(EXAMPLE_MAP['example-a']).toMatchObject({
      tickets: 20,
      months: 20,
      monthlyContributionPerTicket: 5000,
      grossAmount: 100000,
      illustrativeDiscount: 12000,
      illustrativeNetAmount: 88000,
    })

    expect(EXAMPLE_MAP['example-b']).toMatchObject({
      tickets: 25,
      months: 25,
      monthlyContributionPerTicket: 4000,
      grossAmount: 100000,
      illustrativeDiscount: 10000,
      illustrativeNetAmount: 90000,
    })

    expect(EXAMPLE_MAP['example-c']).toMatchObject({
      tickets: 20,
      months: 20,
      monthlyContributionPerTicket: 10000,
      grossAmount: 200000,
      illustrativeDiscount: 24000,
      illustrativeNetAmount: 176000,
    })
  })

  it('covers all 8 required FAQ categories and glossary terms', () => {
    expect(FAQ_CATEGORIES).toEqual([
      'General information',
      'Joining terminology',
      'Contributions',
      'Selection process',
      'Discounts and deductions',
      'Continuing obligations',
      'Documents and agreements',
      'Customer assistance',
    ])

    for (const category of FAQ_CATEGORIES) {
      expect(FAQ_ITEMS.some((item) => item.category === category)).toBe(true)
    }

    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(10)
  })

  it('contains exactly 2 fictional sample branch entries labeled as samples', () => {
    expect(SAMPLE_BRANCHES).toHaveLength(2)
    for (const branch of SAMPLE_BRANCHES) {
      expect(branch.sampleLabel.toLowerCase()).toContain('sample')
      expect(branch.addressPlaceholder.toLowerCase()).toContain('sample')
      expect(branch.contactPlaceholder.toLowerCase()).toContain('sample')
    }
  })

  it('includes 8 educational walkthrough steps in sequential order', () => {
    expect(WALKTHROUGH_STEPS).toHaveLength(8)
    expect(WALKTHROUGH_STEPS.map((s) => s.stepNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })
})