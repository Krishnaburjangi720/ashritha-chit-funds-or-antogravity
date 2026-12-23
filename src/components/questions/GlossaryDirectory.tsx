'use client'

import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { GLOSSARY_TERMS } from '@/data/faqs'
import { filterGlossaryTerms } from '@/lib/filters'

export function GlossaryDirectory() {
  const [query, setQuery] = useState('')
  const filteredTerms = filterGlossaryTerms(GLOSSARY_TERMS, query)

  return (
    <section aria-label="Financial terminology glossary" className="space-y-6">
      <div className="rounded-sm border border-navy/15 bg-surface p-5 sm:p-6">
        <label htmlFor="glossary-search-input" className="block text-sm font-semibold text-navy">
          Search Financial Terminology
        </label>
        <div className="relative mt-1.5 max-w-xl">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="glossary-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search term or definition (e.g., foreman, prized, gross)"
            className="h-11 w-full rounded-sm border border-navy/25 bg-paper pr-10 pl-10 text-[15px] text-ink placeholder:text-ink-muted/75 focus:border-teal"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear glossary search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-1 text-ink-muted hover:text-navy"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <p className="mt-3 text-sm text-ink-muted" aria-live="polite">
          Showing <span className="tabular-figures font-semibold text-navy">{filteredTerms.length}</span>{' '}
          of <span className="tabular-figures font-semibold text-navy">{GLOSSARY_TERMS.length}</span>{' '}
          definitions
        </p>
      </div>

      {filteredTerms.length === 0 ? (
        <div className="rounded-sm border border-navy/15 bg-surface p-8 text-center">
          <h3 className="font-serif text-xl font-semibold text-navy">
            No glossary terms match your query
          </h3>
          <p className="mt-2 text-[15px] text-ink-muted">
            Clear the glossary filter to view all financial definitions.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
          >
            Show all definitions
          </button>
        </div>
      ) : (
        <dl className="grid gap-4 md:grid-cols-2">
          {filteredTerms.map((item) => (
            <div
              key={item.id}
              className="rounded-sm border border-navy/15 bg-surface p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-navy/10 pb-2.5">
                <dt className="font-serif text-lg font-semibold text-navy">{item.term}</dt>
                <span className="rounded-sm bg-surface-tint px-2 py-0.5 text-xs font-semibold text-navy">
                  {item.category}
                </span>
              </div>
              <dd className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                {item.definition}
                {item.exampleNote ? (
                  <span className="mt-2 block text-xs font-medium text-navy">
                    Reference: {item.exampleNote}
                  </span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}