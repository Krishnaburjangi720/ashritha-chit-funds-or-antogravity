# Ashritha Chit Funds — Corporate Website

**Ashritha Chit Funds** (*Part of Ashritha Group*) is a frontend-only, static-exported Next.js App Router corporate website providing plain-language chit fund explanations, fictional educational financial examples, categorized FAQs, a financial terminology glossary, sample branch directory entries, customer support guidance, and a device-only visit checklist.

## Compliance & Publication Notice

- All financial examples (`Example A`, `Example B`, `Example C`) are **fictional educational illustrations** only and do not represent live schemes, solicitations, or promised payouts.
- Branch entries on `/branches` are **two clearly labeled fictional sample entries**.
- Policy copy on `/disclosures` and `/privacy` remains marked as **Draft — Pending Official Approval**.
- Publication requires verification of legal entity particulars, applicable statutory requirements, approved disclosures, and official contact details.
- This website collects no personal information, includes no backend APIs, and runs no tracking or analytics.

## Tech Stack

- **Framework:** Next.js 16 (App Router, `output: 'export'`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with CSS design tokens (`#132C46` Navy, `#FAF8F2` Paper, `#00695F` Teal, `#B68C47` Brass, `#202C38` Ink)
- **Typography:** Playfair Display (headings) & Inter with `tabular-nums` (body & figures), bundled via `next/font/google`
- **Icons:** `lucide-react`
- **Unit Testing:** Vitest
- **Browser Testing:** Playwright (running against the built static `out/` export)

## Routes Implemented

| Route | Purpose |
| --- | --- |
| `/` | Corporate homepage, brand intro, featured Example A, education highlights, FAQ preview, branch assistance |
| `/about` | Brand identity, Ashritha Group affiliation, purpose, pre-publication notice, disclosure/support links |
| `/how-it-works` | Interactive 8-step walkthrough (`Previous`, `Next`, `Reset`) and plain-text step explanations |
| `/examples` | Example overview and side-by-side comparison (`Select`, `Swap`, `Reset`, URL query state) |
| `/examples/example-a` | Example A annotated ledger, editable discount, 50% alternative discount, and reset |
| `/examples/example-b` | Example B annotated ledger, editable discount, 50% alternative discount, and reset |
| `/examples/example-c` | Example C annotated ledger, editable discount, 50% alternative discount, and reset |
| `/questions` | Searchable 8-category FAQs, financial glossary search, and add-to-checklist actions |
| `/branches` | Branch directory with two fictional sample entries, keyword search, area filter, and empty state |
| `/support` | Informational customer support guidance (no lead or contact submission forms) |
| `/visit-checklist` | Predefined + FAQ-added questions with select/deselect, remove, clear, copy, and print support |
| `/disclosures` | Draft educational disclaimers, company disclosure placeholders, and legal placeholders |
| `/privacy` | Draft privacy notice detailing device-only storage, zero personal data transmission, and zero tracking |

## Getting Started

### Prerequisites

- Node.js 22+ (developed with Node.js 24 LTS)
- npm 10+

### Installation

```bash
npm install
npx playwright install chromium
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Static Export Build

```bash
npm run build
```

This runs Next.js static export (`output: 'export'`) and emits the complete static site into `out/`.

To preview the static `out/` directory locally:

```bash
npm run preview
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Testing & Verification

```bash
# TypeScript strict typecheck
npm run typecheck

# ESLint check
npm run lint

# Vitest unit tests (calculations, INR formatting, data integrity, filters, URL helpers, checklist)
npm run test

# Build static export (out/) and run Playwright browser tests against out/
npm run build
npm run test:e2e

# Run the entire verification pipeline
npm run test:all
```

## Deployment

Because `next.config.ts` sets `output: 'export'` and `trailingSlash: true`, the generated `out/` folder can be deployed directly to Vercel or any static file host (Nginx, S3, Cloudflare Pages, Netlify, or Apache) without a Node.js runtime server.