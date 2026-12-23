'use client'

import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'
import { Check, ChevronDown, ClipboardPlus, Search, X } from 'lucide-react'
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory, type FaqItem } from '@/data/faqs'
import {
  addFaqQuestionToChecklist,
  getClientChecklistSnapshot,
  getServerChecklistSnapshot,
  loadChecklistFromDevice,
  saveChecklistToDevice,
  subscribeToChecklist,
} from '@/lib/checklist-storage'
import { filterFaqs } from '@/lib/filters'

export function FaqKnowledgeCentre() {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | 'All'>('All')
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'faq-general-purpose': true,
  })
  const [liveStatus, setLiveStatus] = useState('')

  const checklistItems = useSyncExternalStore(
    subscribeToChecklist,
    getClientChecklistSnapshot,
    getServerChecklistSnapshot
  )

  const checklistFaqIds = new Set(
    checklistItems
      .filter((item) => item.source === 'faq' && item.id.startsWith('faq-'))
      .map((item) => item.id.slice(4))
  )

  const filteredFaqs = filterFaqs(FAQ_ITEMS, query, selectedCategory)

  function toggleFaq(id: string) {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  function handleAddToChecklist(faq: FaqItem) {
    const current = loadChecklistFromDevice()
    const result = addFaqQuestionToChecklist(current, faq)
    saveChecklistToDevice(result.items)
    setLiveStatus(
      result.added
        ? `Added "${faq.question}" to your device visit checklist.`
        : `"${faq.question}" is already selected in your visit checklist.`
    )
  }

  function resetFilters() {
    setQuery('')
    setSelectedCategory('All')
  }

  return (
    <section aria-label="Frequently asked questions">
      <div className="rounded-sm border border-navy/15 bg-surface p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <label htmlFor="faq-search-input" className="block text-sm font-semibold text-navy">
              Search Questions &amp; Topics
            </label>
            <div className="relative mt-1.5">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="faq-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search keywords (e.g., discount, ticket, obligation, agreement)"
                className="h-11 w-full rounded-sm border border-navy/25 bg-paper pr-10 pl-10 text-[15px] text-ink placeholder:text-ink-muted/75 focus:border-teal"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear question search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-1 text-ink-muted hover:text-navy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="md:col-span-5">
            <label htmlFor="faq-category-select" className="block text-sm font-semibold text-navy">
              Filter by Category
            </label>
            <select
              id="faq-category-select"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value as FaqCategory | 'All')}
              className="mt-1.5 h-11 w-full rounded-sm border border-navy/25 bg-paper px-3 text-[15px] font-medium text-navy"
            >
              <option value="All">All categories ({FAQ_ITEMS.length})</option>
              {FAQ_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="FAQ categories">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            aria-pressed={selectedCategory === 'All'}
            className={`rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === 'All'
                ? 'border-teal bg-teal text-white'
                : 'border-navy/20 bg-paper text-navy hover:bg-surface-tint'
            }`}
          >
            All
          </button>
          {FAQ_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-teal bg-teal text-white'
                    : 'border-navy/20 bg-paper text-navy hover:bg-surface-tint'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-3 text-sm text-ink-muted">
          <p aria-live="polite">
            Showing <span className="tabular-figures font-semibold text-navy">{filteredFaqs.length}</span>{' '}
            of <span className="tabular-figures font-semibold text-navy">{FAQ_ITEMS.length}</span>{' '}
            questions
          </p>
          <Link
            href="/visit-checklist"
            className="font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
          >
            Open Visit Checklist
          </Link>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {liveStatus}
      </p>

      {filteredFaqs.length === 0 ? (
        <div className="mt-6 rounded-sm border border-navy/15 bg-surface p-8 text-center">
          <h3 className="font-serif text-xl font-semibold text-navy">
            No matching questions found
          </h3>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-ink-muted">
            Try clearing your search terms or switching back to all categories to browse the full
            knowledge centre.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center justify-center rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
          >
            Reset search and category
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = Boolean(expandedIds[faq.id])
            const isAdded = checklistFaqIds.has(faq.id)
            const panelId = `faq-panel-${faq.id}`

            return (
              <article
                key={faq.id}
                className="rounded-sm border border-navy/15 bg-surface transition-colors"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-tint/40 sm:px-6"
                  >
                    <span className="space-y-1">
                      <span className="block text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                        {faq.category}
                      </span>
                      <span className="block font-serif text-lg leading-snug font-semibold text-navy sm:text-xl">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-navy transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen ? (
                  <div
                    id={panelId}
                    className="border-t border-navy/10 bg-paper/60 px-5 py-5 sm:px-6"
                  >
                    <p className="text-base leading-relaxed text-ink">{faq.answer}</p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
                      <Link
                        href={faq.relatedHref}
                        className="text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
                      >
                        Related: {faq.relatedLabel}
                      </Link>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleAddToChecklist(faq)}
                          className={`inline-flex items-center gap-1.5 rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors ${
                            isAdded
                              ? 'border-teal bg-teal/10 text-teal'
                              : 'border-navy/25 bg-surface text-navy hover:bg-surface-tint'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>In Visit Checklist</span>
                            </>
                          ) : (
                            <>
                              <ClipboardPlus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Add to Visit Checklist</span>
                            </>
                          )}
                        </button>
                        {isAdded ? (
                          <Link
                            href="/visit-checklist"
                            className="text-xs font-semibold text-navy underline underline-offset-4 hover:text-teal"
                          >
                            View checklist
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}