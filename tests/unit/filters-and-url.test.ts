import { describe, expect, it } from 'vitest'
import { SAMPLE_BRANCHES } from '@/data/branches'
import { FAQ_ITEMS, GLOSSARY_TERMS } from '@/data/faqs'
import {
  buildComparisonQueryString,
  DEFAULT_COMPARISON,
  parseComparisonSearchParams,
  swapComparisonSelection,
} from '@/lib/comparison-url'
import { filterBranches, filterFaqs, filterGlossaryTerms } from '@/lib/filters'

describe('Comparison URL State Helpers', () => {
  it('parses left and right query params and falls back safely on invalid values', () => {
    const valid = parseComparisonSearchParams(new URLSearchParams('left=example-b&right=example-c'))
    expect(valid).toEqual({ left: 'example-b', right: 'example-c' })

    const aliases = parseComparisonSearchParams(new URLSearchParams('a=example-c&b=example-a'))
    expect(aliases).toEqual({ left: 'example-c', right: 'example-a' })

    const fallback = parseComparisonSearchParams(new URLSearchParams('left=unknown&right=bad'))
    expect(fallback).toEqual(DEFAULT_COMPARISON)
  })

  it('swaps and serializes comparison selections', () => {
    const swapped = swapComparisonSelection({ left: 'example-a', right: 'example-c' })
    expect(swapped).toEqual({ left: 'example-c', right: 'example-a' })
    expect(buildComparisonQueryString(swapped)).toBe('?left=example-c&right=example-a')
  })
})

describe('FAQ, Glossary & Branch Filters', () => {
  it('filters FAQs by category and search query', () => {
    const obligationFaqs = filterFaqs(FAQ_ITEMS, '', 'Continuing obligations')
    expect(obligationFaqs.length).toBeGreaterThanOrEqual(2)
    expect(obligationFaqs.every((f) => f.category === 'Continuing obligations')).toBe(true)

    const searched = filterFaqs(FAQ_ITEMS, 'foreman', 'All')
    expect(searched.some((f) => f.id === 'faq-terminology-foreman')).toBe(true)

    expect(filterFaqs(FAQ_ITEMS, 'xyznonexistentterm', 'All')).toHaveLength(0)
  })

  it('filters glossary terms by query', () => {
    const matches = filterGlossaryTerms(GLOSSARY_TERMS, 'Gross Amount')
    expect(matches.some((t) => t.id === 'glossary-gross-amount')).toBe(true)
    expect(filterGlossaryTerms(GLOSSARY_TERMS, 'unmatched-term-xyz')).toHaveLength(0)
  })

  it('filters branches by area and keyword', () => {
    expect(filterBranches(SAMPLE_BRANCHES, '', 'All areas')).toHaveLength(2)
    expect(filterBranches(SAMPLE_BRANCHES, '', 'Central Area (Sample)')).toHaveLength(1)
    expect(filterBranches(SAMPLE_BRANCHES, 'East', 'All areas')).toHaveLength(1)
    expect(filterBranches(SAMPLE_BRANCHES, 'NonExistentCity', 'All areas')).toHaveLength(0)
  })
})