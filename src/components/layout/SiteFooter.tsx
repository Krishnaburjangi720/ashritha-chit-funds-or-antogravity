import Link from 'next/link'
import { FOOTER_LINKS, SITE_BRAND } from '@/data/site'

export function SiteFooter() {
  return (
    <footer className="no-print border-t-2 border-brass/70 bg-navy text-paper">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-paper/15 pb-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-6">
            <p className="font-serif text-xl font-semibold text-paper">{SITE_BRAND.name}</p>
            <p className="text-xs font-semibold tracking-[0.14em] text-paper/75 uppercase">
              {SITE_BRAND.groupIdentity}
            </p>
            <p className="max-w-lg text-[15px] leading-relaxed text-paper/80">
              {SITE_BRAND.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="md:col-span-6 md:flex md:flex-col md:items-end"
          >
            <div className="w-full md:max-w-md">
              <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-paper/75 uppercase">
                Corporate &amp; Customer Resources
              </p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-[15px]">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-paper/85 underline-offset-4 transition-colors hover:text-paper hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-8 space-y-2 text-xs leading-relaxed text-paper/75">
          <p>{SITE_BRAND.illustrativeNotice}</p>
          <p>{SITE_BRAND.publicationNotice}</p>
        </div>
      </div>
    </footer>
  )
}