'use client'

import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'
import { Check, Copy, Printer, RotateCcw, Trash2 } from 'lucide-react'
import {
  clearChecklistSelection,
  createInitialChecklist,
  formatSelectedChecklistForCopy,
  getClientChecklistSnapshot,
  getServerChecklistSnapshot,
  removeChecklistItem,
  saveChecklistToDevice,
  selectAllChecklistItems,
  subscribeToChecklist,
  toggleChecklistItem,
  type ChecklistItem,
} from '@/lib/checklist-storage'

export function VisitChecklistManager() {
  const items = useSyncExternalStore(
    subscribeToChecklist,
    getClientChecklistSnapshot,
    getServerChecklistSnapshot
  )
  const [statusMessage, setStatusMessage] = useState('')
  const [copied, setCopied] = useState(false)

  function updateItems(nextItems: ChecklistItem[]) {
    saveChecklistToDevice(nextItems)
    setCopied(false)
  }

  const selectedCount = items.filter((item) => item.selected).length

  async function handleCopySelected() {
    const formatted = formatSelectedChecklistForCopy(items)
    if (!formatted) {
      setStatusMessage('Select at least one question before copying.')
      return
    }

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(formatted)
      }
      setCopied(true)
      setStatusMessage(`Copied ${selectedCount} selected questions to clipboard.`)
    } catch {
      setStatusMessage('Clipboard access was unavailable; please use Print Selected instead.')
    }
  }

  function handlePrintSelected() {
    if (selectedCount === 0) {
      setStatusMessage('Select at least one question before printing.')
      return
    }
    window.print()
  }

  function handleClearSelection() {
    updateItems(clearChecklistSelection(items))
    setStatusMessage('Cleared all question selections.')
  }

  function handleSelectAll() {
    updateItems(selectAllChecklistItems(items))
    setStatusMessage('Selected all questions in your checklist.')
  }

  function handleRestoreDefaults() {
    updateItems(createInitialChecklist())
    setStatusMessage('Restored default predefined visit checklist questions.')
  }

  return (
    <div className="space-y-6">
      <div className="print-only mb-6 border-b border-black pb-4">
        <h2 className="font-serif text-2xl font-bold text-black">
          Ashritha Chit Funds — Customer Visit Checklist
        </h2>
        <p className="mt-1 text-sm text-black">
          Part of Ashritha Group — Selected questions for in-person or support discussions.
        </p>
      </div>

      <section
        aria-label="Checklist controls"
        className="no-print rounded-sm border border-navy/15 bg-surface p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              Device-Only Visit Preparation
            </p>
            <p className="mt-1 text-base text-ink">
              <span data-testid="checklist-selected-count" className="tabular-figures font-semibold text-navy">
                {selectedCount}
              </span>{' '}
              of{' '}
              <span data-testid="checklist-total-count" className="tabular-figures font-semibold text-navy">
                {items.length}
              </span>{' '}
              questions selected
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopySelected}
              disabled={selectedCount === 0}
              className="inline-flex items-center gap-2 rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied selected' : 'Copy selected'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintSelected}
              disabled={selectedCount === 0}
              className="inline-flex items-center gap-2 rounded-sm border border-navy/25 bg-surface px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print selected</span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4 text-sm">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSelectAll}
              disabled={items.length === 0 || selectedCount === items.length}
              className="font-semibold text-navy underline underline-offset-4 hover:text-teal disabled:opacity-45"
            >
              Select all
            </button>
            <button
              type="button"
              onClick={handleClearSelection}
              disabled={selectedCount === 0}
              className="font-semibold text-navy underline underline-offset-4 hover:text-teal disabled:opacity-45"
            >
              Clear selection
            </button>
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="inline-flex items-center gap-1 font-semibold text-ink-muted underline underline-offset-4 hover:text-navy"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restore predefined defaults</span>
            </button>
          </div>

          <Link
            href="/questions"
            className="font-semibold text-teal underline underline-offset-4 hover:text-teal-hover"
          >
            Add more questions from FAQs
          </Link>
        </div>

        {statusMessage ? (
          <p
            role="status"
            aria-live="polite"
            className="mt-3 rounded-sm bg-surface-tint px-3.5 py-2 text-sm font-medium text-navy"
          >
            {statusMessage}
          </p>
        ) : null}
      </section>

      {items.length === 0 ? (
        <div className="rounded-sm border border-navy/15 bg-surface p-8 text-center">
          <h2 className="font-serif text-xl font-semibold text-navy">Your checklist is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-ink-muted">
            Restore the predefined questions or browse the FAQ &amp; Knowledge Centre to add items
            to your checklist.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              Restore predefined defaults
            </button>
            <Link
              href="/questions"
              className="rounded-sm border border-navy/25 bg-paper px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
            >
              Browse FAQs
            </Link>
          </div>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              data-testid={`checklist-item-${item.id}`}
              className={`print-card rounded-sm border border-navy/15 bg-surface p-4 sm:p-5 ${
                item.selected ? '' : 'print-hide-unselected opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <label className="flex flex-1 cursor-pointer items-start gap-3.5">
                  <input
                    type="checkbox"
                    checked={item.selected}
                    onChange={() => updateItems(toggleChecklistItem(items, item.id))}
                    className="no-print mt-1 h-5 w-5 shrink-0 accent-teal"
                  />
                  <span className="space-y-1.5">
                    <span className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="rounded-sm bg-surface-tint px-2 py-0.5 text-navy">
                        {item.category}
                      </span>
                      <span className="text-ink-muted">
                        {item.source === 'faq' ? 'Added from FAQ' : 'Predefined question'}
                      </span>
                    </span>
                    <span className="block text-base leading-relaxed font-medium text-navy">
                      {item.question}
                    </span>
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    updateItems(removeChecklistItem(items, item.id))
                    setStatusMessage('Removed question from your checklist.')
                  }}
                  aria-label={`Remove question: ${item.question}`}
                  className="no-print inline-flex shrink-0 items-center gap-1 rounded-sm border border-navy/20 px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-navy/40 hover:text-navy"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="print-only mt-8 border-t border-black pt-4 text-xs text-black">
        Note: Confirm verified legal entity details, official branch contact details, and the
        complete written chit agreement before making any financial decision.
      </div>
    </div>
  )
}