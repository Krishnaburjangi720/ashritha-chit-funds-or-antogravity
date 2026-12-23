'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LifeBuoy, Menu, X } from 'lucide-react'
import { HELP_NAV_LINK, PRIMARY_NAV_LINKS, SITE_BRAND } from '@/data/site'

function normalizePath(path: string): string {
  if (path === '/') return '/'
  return path.replace(/\/+$/, '') || '/'
}

function isRouteActive(pathname: string, href: string): boolean {
  const current = normalizePath(pathname)
  const target = normalizePath(href)
  if (target === '/') {
    return current === '/'
  }
  return current === target || current.startsWith(`${target}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [openForPathname, setOpenForPathname] = useState<string | null>(null)
  const mobileMenuOpen = openForPathname === pathname

  useEffect(() => {
    if (!mobileMenuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenForPathname(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const helpActive = isRouteActive(pathname, HELP_NAV_LINK.href)

  function toggleMobileMenu() {
    setOpenForPathname((prev) => (prev === pathname ? null : pathname))
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-brass/50 bg-navy text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-paper focus-visible:outline-paper"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-brass/70 bg-navy-deep"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 3L4 20H7.5L12 10L16.5 20H20L12 3Z"
                stroke="#B68C47"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path d="M8.5 15.5H15.5" stroke="#FAF8F2" strokeWidth="1.5" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-tight text-paper sm:text-xl">
              {SITE_BRAND.name}
            </span>
            <span className="text-[11px] font-medium tracking-[0.14em] text-paper/80 uppercase">
              {SITE_BRAND.groupIdentity}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_LINKS.map((item) => {
            const active = isRouteActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  active
                    ? 'text-paper after:absolute after:right-3.5 after:bottom-1 after:left-3.5 after:h-[2px] after:bg-brass'
                    : 'text-paper/80 hover:text-paper'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
          <Link
            href={HELP_NAV_LINK.href}
            aria-label="Help and Customer Support"
            aria-current={helpActive ? 'page' : undefined}
            className={`ml-3 inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-[15px] font-semibold transition-colors ${
              helpActive
                ? 'border-brass bg-teal-hover text-white'
                : 'border-white/25 bg-teal text-white hover:bg-teal-hover'
            }`}
          >
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            <span>{HELP_NAV_LINK.label}</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={HELP_NAV_LINK.href}
            aria-label="Help and Customer Support"
            aria-current={helpActive ? 'page' : undefined}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 bg-teal px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
          >
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            <span>{HELP_NAV_LINK.label}</span>
          </Link>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={toggleMobileMenu}
            className="inline-flex items-center justify-center rounded-sm border border-paper/30 p-2 text-paper transition-colors hover:bg-white/10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-paper/15 bg-navy-deep px-4 py-4 lg:hidden"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-3 flex items-center justify-between border-b border-paper/15 pb-3">
              <span className="text-xs font-semibold tracking-[0.14em] text-paper/75 uppercase">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setOpenForPathname(null)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-1.5 rounded-sm border border-paper/30 px-2.5 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {PRIMARY_NAV_LINKS.map((item) => {
                const active = isRouteActive(pathname, item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpenForPathname(null)}
                    className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? 'border-l-2 border-brass bg-white/10 text-paper'
                        : 'text-paper/85 hover:bg-white/5 hover:text-paper'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="text-xs font-normal text-paper/75">Current</span>
                    ) : null}
                  </Link>
                )
              })}
              <Link
                href={HELP_NAV_LINK.href}
                onClick={() => setOpenForPathname(null)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-teal px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-teal-hover"
              >
                <LifeBuoy className="h-4 w-4" aria-hidden="true" />
                <span>Customer Support ({HELP_NAV_LINK.label})</span>
              </Link>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  )
}