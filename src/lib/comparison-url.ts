import { getExampleBySlug, type ExampleSlug } from '@/data/examples'

export interface ComparisonSelection {
  readonly left: ExampleSlug
  readonly right: ExampleSlug
}

export const DEFAULT_COMPARISON: ComparisonSelection = {
  left: 'example-a',
  right: 'example-b',
}

export function parseComparisonSearchParams(params: {
  get(name: string): string | null
}): ComparisonSelection {
  const rawLeft = params.get('left') ?? params.get('a') ?? ''
  const rawRight = params.get('right') ?? params.get('b') ?? ''

  const parsedLeft = getExampleBySlug(rawLeft)?.slug ?? DEFAULT_COMPARISON.left
  const parsedRight = getExampleBySlug(rawRight)?.slug ?? DEFAULT_COMPARISON.right

  return {
    left: parsedLeft,
    right: parsedRight,
  }
}

export function swapComparisonSelection(selection: ComparisonSelection): ComparisonSelection {
  return {
    left: selection.right,
    right: selection.left,
  }
}

export function buildComparisonQueryString(selection: ComparisonSelection): string {
  const search = new URLSearchParams()
  search.set('left', selection.left)
  search.set('right', selection.right)
  return `?${search.toString()}`
}