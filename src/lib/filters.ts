import type { SampleBranch } from '@/data/branches'
import type { FaqCategory, FaqItem, GlossaryTerm } from '@/data/faqs'

export function filterFaqs(
  items: readonly FaqItem[],
  query: string,
  category: FaqCategory | 'All'
): readonly FaqItem[] {
  const normalizedQuery = query.trim().toLowerCase()

  return items.filter((item) => {
    if (category !== 'All' && item.category !== category) {
      return false
    }
    if (!normalizedQuery) {
      return true
    }
    return (
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    )
  })
}

export function filterGlossaryTerms(
  terms: readonly GlossaryTerm[],
  query: string
): readonly GlossaryTerm[] {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) {
    return terms
  }

  return terms.filter(
    (entry) =>
      entry.term.toLowerCase().includes(normalizedQuery) ||
      entry.definition.toLowerCase().includes(normalizedQuery) ||
      entry.category.toLowerCase().includes(normalizedQuery)
  )
}

export function filterBranches(
  branches: readonly SampleBranch[],
  query: string,
  area: string
): readonly SampleBranch[] {
  const normalizedQuery = query.trim().toLowerCase()

  return branches.filter((branch) => {
    if (area !== 'All areas' && branch.localArea !== area) {
      return false
    }
    if (!normalizedQuery) {
      return true
    }

    const haystack = [
      branch.name,
      branch.localArea,
      branch.zoneLabel,
      branch.sampleLabel,
      ...branch.assistanceScope,
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(normalizedQuery)
  })
}