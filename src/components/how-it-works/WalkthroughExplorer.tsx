'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { WALKTHROUGH_STEPS } from '@/data/walkthrough'

export function WalkthroughExplorer() {
  const [stepIndex, setStepIndex] = useState(0)
  const totalSteps = WALKTHROUGH_STEPS.length
  const currentStep = WALKTHROUGH_STEPS[stepIndex] ?? WALKTHROUGH_STEPS[0]!

  const isFirst = stepIndex === 0
  const isLast = stepIndex === totalSteps - 1

  return (
    <section
      aria-label="Interactive Chit Fund Walkthrough"
      className="rounded-sm border border-navy/15 bg-surface shadow-xs"
    >
      <div className="border-b border-navy/15 bg-surface-tint/60 px-5 py-4 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
              Interactive Educational Walkthrough
            </p>
            <p className="mt-0.5 text-sm text-ink-muted" aria-live="polite">
              Step <span className="tabular-figures font-semibold text-navy">{currentStep.stepNumber}</span>{' '}
              of <span className="tabular-figures font-semibold text-navy">{totalSteps}</span> —{' '}
              {currentStep.conceptLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 rounded-sm border border-navy/25 bg-surface px-3 py-1.5 text-sm font-medium text-navy transition-colors hover:bg-surface-tint disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Walkthrough steps"
          className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-8"
        >
          {WALKTHROUGH_STEPS.map((step, index) => {
            const active = index === stepIndex
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Step ${step.stepNumber}: ${step.title}`}
                onClick={() => setStepIndex(index)}
                className={`rounded-sm border px-2 py-2 text-center text-xs font-semibold transition-colors ${
                  active
                    ? 'border-teal bg-teal text-white'
                    : 'border-navy/15 bg-surface text-navy hover:border-navy/35 hover:bg-surface-tint'
                }`}
              >
                <span className="tabular-figures">0{step.stepNumber}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-5 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-navy uppercase">
          <span className="inline-block h-[1px] w-6 bg-brass" aria-hidden="true" />
          <span>{currentStep.conceptLabel}</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
          {currentStep.stepNumber}. {currentStep.title}
        </h3>

        <p className="mt-4 text-lg leading-relaxed font-medium text-ink">
          {currentStep.summary}
        </p>

        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          {currentStep.plainTextExplanation}
        </p>

        <div className="mt-6 rounded-sm border border-navy/15 border-l-4 border-l-teal bg-paper px-4 py-3.5">
          <p className="text-xs font-semibold tracking-[0.12em] text-navy uppercase">
            Key Point
          </p>
          <p className="mt-1 text-[15px] leading-relaxed text-ink">
            {currentStep.keyTakeaway}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-navy/15 pt-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              disabled={isFirst}
              className="inline-flex items-center gap-2 rounded-sm border border-navy/25 bg-surface px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1))}
              disabled={isLast}
              className="inline-flex items-center gap-2 rounded-sm bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <Link
            href={currentStep.relatedLink.href}
            className="text-sm font-semibold text-teal underline underline-offset-4 transition-colors hover:text-teal-hover"
          >
            {currentStep.relatedLink.label}
          </Link>
        </div>
      </div>
    </section>
  )
}