'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Building2, Clock, MapPin, Phone, Search, X } from 'lucide-react'
import { BRANCH_LOCAL_AREAS, SAMPLE_BRANCHES } from '@/data/branches'
import { filterBranches } from '@/lib/filters'

export function BranchDirectory() {
  const [query, setQuery] = useState('')
  const [selectedArea, setSelectedArea] = useState('All areas')

  const filteredBranches = filterBranches(SAMPLE_BRANCHES, query, selectedArea)

  function clearFilters() {
    setQuery('')
    setSelectedArea('All areas')
  }

  return (
    <section aria-label="Sample branch directory" className="space-y-6">
      <div className="rounded-sm border border-navy/15 bg-surface p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <label htmlFor="branch-search-input" className="block text-sm font-semibold text-navy">
              Search Sample Branches
            </label>
            <div className="relative mt-1.5">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="branch-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by sample area, branch label, or service scope"
                className="h-11 w-full rounded-sm border border-navy/25 bg-paper pr-10 pl-10 text-[15px] text-ink placeholder:text-ink-muted/75 focus:border-teal"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear branch search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-1 text-ink-muted hover:text-navy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="md:col-span-5">
            <label htmlFor="branch-area-filter" className="block text-sm font-semibold text-navy">
              Filter by Local Area
            </label>
            <select
              id="branch-area-filter"
              value={selectedArea}
              onChange={(event) => setSelectedArea(event.target.value)}
              className="mt-1.5 h-11 w-full rounded-sm border border-navy/25 bg-paper px-3 text-[15px] font-medium text-navy"
            >
              {BRANCH_LOCAL_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-4 border-t border-navy/10 pt-3 text-sm text-ink-muted" aria-live="polite">
          Showing{' '}
          <span className="tabular-figures font-semibold text-navy">{filteredBranches.length}</span>{' '}
          of <span className="tabular-figures font-semibold text-navy">{SAMPLE_BRANCHES.length}</span>{' '}
          fictional sample branch entries
        </p>
      </div>

      {filteredBranches.length === 0 ? (
        <div
          data-testid="branch-empty-state"
          className="rounded-sm border border-navy/15 bg-surface p-8 text-center"
        >
          <h3 className="font-serif text-xl font-semibold text-navy">
            No sample branch entries match your search
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-[15px] text-ink-muted">
            No entries matched &ldquo;{query || selectedArea}&rdquo;. Clear your search or area
            selection to view the two fictional sample branch entries, or visit Customer Support for
            general guidance.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              Clear filters
            </button>
            <Link
              href="/support"
              className="rounded-sm border border-navy/25 bg-paper px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
            >
              Go to Customer Support
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredBranches.map((branch) => (
            <article
              key={branch.id}
              data-testid={`branch-card-${branch.id}`}
              className="flex flex-col justify-between rounded-sm border border-navy/15 bg-surface p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-brass bg-surface-tint px-2.5 py-1 text-xs font-semibold tracking-wide text-navy uppercase">
                    {branch.sampleLabel}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">{branch.localArea}</span>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <Building2 className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-navy">{branch.name}</h2>
                    <p className="mt-1 text-sm font-medium text-ink-muted">{branch.zoneLabel}</p>
                  </div>
                </div>

                <dl className="mt-5 space-y-3.5 border-t border-navy/10 pt-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-navy">Address Status</dt>
                      <dd className="text-ink-muted">{branch.addressPlaceholder}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-navy">Contact Channel Status</dt>
                      <dd className="text-ink-muted">{branch.contactPlaceholder}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-navy">Illustrative Visiting Hours</dt>
                      <dd className="text-ink-muted">{branch.hoursPlaceholder}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 border-t border-navy/10 pt-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-navy uppercase">
                    Sample Assistance Scope
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                    {branch.assistanceScope.map((scope) => (
                      <li key={scope}>{scope}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-navy/15 pt-4">
                <p className="text-xs leading-relaxed text-ink-muted">{branch.verificationNote}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <Link
                    href="/support"
                    className="font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
                  >
                    Customer support guidance
                  </Link>
                  <Link
                    href="/visit-checklist"
                    className="font-semibold text-navy underline underline-offset-4 hover:text-teal"
                  >
                    Prepare visit checklist
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}