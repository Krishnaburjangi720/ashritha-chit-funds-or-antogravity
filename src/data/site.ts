export interface NavLinkItem {
  readonly label: string
  readonly href: string
  readonly description?: string
}

export const SITE_BRAND = {
  name: 'Ashritha Chit Funds',
  groupIdentity: 'Part of Ashritha Group',
  tagline: 'Clear corporate information, structured educational examples, and transparent customer support guidance.',
  illustrativeNotice:
    'All financial figures shown on this website are fictional educational illustrations. They are not live schemes, solicitations, or promised payouts.',
  publicationNotice:
    'Pre-publication notice: Legal entity disclosures, statutory registration details, branch addresses, and official contact channels must be verified and approved before public release.',
} as const

export const PRIMARY_NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Examples', href: '/examples' },
  { label: 'Questions', href: '/questions' },
  { label: 'Branches', href: '/branches' },
] as const

export const HELP_NAV_LINK: NavLinkItem = {
  label: 'Help',
  href: '/support',
  description: 'Customer Support and Assistance',
}

export const FOOTER_LINKS: readonly NavLinkItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Customer support', href: '/support' },
  { label: 'Visit checklist', href: '/visit-checklist' },
  { label: 'Disclosures', href: '/disclosures' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Branch information', href: '/branches' },
] as const