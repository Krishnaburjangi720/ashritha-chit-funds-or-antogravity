import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SITE_BRAND } from '@/data/site'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: `${SITE_BRAND.name} | ${SITE_BRAND.groupIdentity}`,
    template: `%s | ${SITE_BRAND.name}`,
  },
  description:
    'Corporate information website for Ashritha Chit Funds (Part of Ashritha Group), featuring plain-language chit fund explanations, fictional educational financial examples, FAQs, sample branch guidance, and customer resources.',
  keywords: [
    'Ashritha Chit Funds',
    'Ashritha Group',
    'chit fund education',
    'chit fund examples',
    'financial illustration',
  ],
  openGraph: {
    title: `${SITE_BRAND.name} — ${SITE_BRAND.groupIdentity}`,
    description:
      'Corporate identity, educational walkthroughs, fictional illustrative financial examples, and customer support guidance.',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}