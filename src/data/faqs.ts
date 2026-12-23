export const FAQ_CATEGORIES = [
  'General information',
  'Joining terminology',
  'Contributions',
  'Selection process',
  'Discounts and deductions',
  'Continuing obligations',
  'Documents and agreements',
  'Customer assistance',
] as const

export type FaqCategory = (typeof FAQ_CATEGORIES)[number]

export interface FaqItem {
  readonly id: string
  readonly category: FaqCategory
  readonly question: string
  readonly answer: string
  readonly relatedLabel: string
  readonly relatedHref: string
}

export interface GlossaryTerm {
  readonly id: string
  readonly term: string
  readonly category: string
  readonly definition: string
  readonly exampleNote?: string
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-general-purpose',
    category: 'General information',
    question: 'What is the purpose of this Ashritha Chit Funds website?',
    answer:
      'This corporate website introduces Ashritha Chit Funds (Part of Ashritha Group), explains foundational chit fund concepts in plain language, presents fictional educational financial examples, and guides visitors to disclosures, sample branch details, and customer support channels.',
    relatedLabel: 'About Ashritha Chit Funds',
    relatedHref: '/about',
  },
  {
    id: 'faq-general-illustrations',
    category: 'General information',
    question: 'Are the financial examples on this site live chit schemes or promised returns?',
    answer:
      'No. All financial examples (Example A, Example B, and Example C) are strictly fictional educational illustrations designed to explain arithmetic relationships between tickets, months, gross amounts, and illustrative discounts. They do not represent available schemes, offers, or guaranteed outcomes.',
    relatedLabel: 'View educational examples',
    relatedHref: '/examples',
  },
  {
    id: 'faq-terminology-subscriber-ticket',
    category: 'Joining terminology',
    question: 'What is the difference between a subscriber and a ticket?',
    answer:
      'A subscriber is the participating person or entity entering the chit agreement, whereas a ticket is a single unit of participation in the chit group. A subscriber may hold one or more tickets depending on eligibility and agreement rules, and each ticket carries its own contribution obligations.',
    relatedLabel: 'Walkthrough: Subscribers and Tickets',
    relatedHref: '/how-it-works',
  },
  {
    id: 'faq-terminology-foreman',
    category: 'Joining terminology',
    question: 'Who is the foreman in a chit fund arrangement?',
    answer:
      'The foreman is the party responsible for organizing, administering, conducting periodic selection cycles, maintaining records, collecting contributions, and disbursing prized amounts in accordance with the written chit agreement and applicable legal rules.',
    relatedLabel: 'Review draft disclosures',
    relatedHref: '/disclosures',
  },
  {
    id: 'faq-contributions-calculation',
    category: 'Contributions',
    question: 'How does the monthly contribution relate to the gross amount?',
    answer:
      'In a standard chit structure, the gross pool for a cycle equals the number of tickets multiplied by the monthly contribution per ticket. For instance, 20 tickets at ₹5,000 per month correspond to a ₹1,00,000 gross amount, while 25 tickets at ₹4,000 per month also correspond to ₹1,00,000.',
    relatedLabel: 'Compare Example A and Example B',
    relatedHref: '/examples?left=example-a&right=example-b',
  },
  {
    id: 'faq-contributions-schedule',
    category: 'Contributions',
    question: 'Are monthly contributions expected every month for the entire group duration?',
    answer:
      'Yes. Participation is structured across the full stated tenure in months. Whether a subscriber pays ₹5,000 over 20 months or ₹4,000 over 25 months in our fictional illustrations, maintaining timely instalments throughout the tenure is fundamental to the group arrangement.',
    relatedLabel: 'How Chit Funds Work',
    relatedHref: '/how-it-works',
  },
  {
    id: 'faq-selection-process',
    category: 'Selection process',
    question: 'How is a subscriber selected to receive the pooled amount in a given month?',
    answer:
      'Selection follows the mechanism defined in the written chit agreement, such as an auction process where eligible non-prized ticket holders participate or a draw of lots where applicable. Each ticket can only be prized once during the group tenure.',
    relatedLabel: 'Step 4: Selection Process',
    relatedHref: '/how-it-works',
  },
  {
    id: 'faq-selection-eligibility',
    category: 'Selection process',
    question: 'Can a ticket that was already prized be selected again in a later month?',
    answer:
      'No. Once a ticket is selected and prized in a cycle, that ticket becomes a prized ticket and is no longer eligible for selection in subsequent months, ensuring every remaining non-prized ticket has its turn over the full group duration.',
    relatedLabel: 'Explore the full walkthrough',
    relatedHref: '/how-it-works',
  },
  {
    id: 'faq-discounts-meaning',
    category: 'Discounts and deductions',
    question: 'What does the illustrative discount represent in the financial examples?',
    answer:
      'The illustrative discount shows a hypothetical reduction deducted from the gross amount to demonstrate how the illustrative net figure is derived (Net illustration = Gross − Illustrative discount). In actual chit agreements, permissible discount limits, dividends, and foreman commission are governed by specific agreement terms and statutory provisions.',
    relatedLabel: 'Test illustrative discounts in Example A',
    relatedHref: '/examples/example-a',
  },
  {
    id: 'faq-discounts-distinct',
    category: 'Discounts and deductions',
    question: 'Why do the examples separate gross amount, net illustration, and payment obligations?',
    answer:
      'Keeping these three figures separate prevents misunderstandings. Gross amount is the full pool, net illustration shows gross minus a hypothetical discount, and actual customer payment obligations represent the ongoing monthly contributions required over the full term plus any agreement-specified charges.',
    relatedLabel: 'Inspect Example C ledger',
    relatedHref: '/examples/example-c',
  },
  {
    id: 'faq-obligations-after-prized',
    category: 'Continuing obligations',
    question: 'Do monthly payments stop once a subscriber receives a net amount?',
    answer:
      'No. Receiving a prized amount does not end your participation. A prized subscriber remains obligated to pay all remaining monthly contributions through the final month of the chit group.',
    relatedLabel: 'Step 8: Continuing Obligations',
    relatedHref: '/how-it-works',
  },
  {
    id: 'faq-obligations-security',
    category: 'Continuing obligations',
    question: 'Why might security or sureties be required before disbursing a prized amount?',
    answer:
      'Because a subscriber who is selected early receives the pool before all future monthly contributions have been paid, chit agreements commonly require acceptable security, guarantors, or verification to protect the remaining subscribers in the group.',
    relatedLabel: 'Open Visit Checklist',
    relatedHref: '/visit-checklist',
  },
  {
    id: 'faq-documents-review',
    category: 'Documents and agreements',
    question: 'What documents should a prospective participant inspect before joining any chit group?',
    answer:
      'Before participating in any real chit fund, a prospective subscriber should carefully review the complete chit agreement, fee and commission clauses, security requirements for prized subscribers, payment schedule, default provisions, and official company registration and verification details.',
    relatedLabel: 'Read Disclosures (Draft)',
    relatedHref: '/disclosures',
  },
  {
    id: 'faq-documents-online-enrollment',
    category: 'Documents and agreements',
    question: 'Can I enrol, upload KYC documents, or make payments through this website?',
    answer:
      'No. This website is strictly informational and educational. It does not support member login, online enrolment, KYC uploads, online bidding, live draws, or payment processing.',
    relatedLabel: 'Read Privacy Notice (Draft)',
    relatedHref: '/privacy',
  },
  {
    id: 'faq-assistance-checklist',
    category: 'Customer assistance',
    question: 'How can I prepare questions before visiting a branch or speaking with support?',
    answer:
      'You can add any question from this page directly to your Visit Checklist, review predefined questions, select the items relevant to you, and copy or print your checklist for an in-person discussion. All checklist choices stay strictly on your device.',
    relatedLabel: 'Go to Visit Checklist',
    relatedHref: '/visit-checklist',
  },
  {
    id: 'faq-assistance-grievance',
    category: 'Customer assistance',
    question: 'Where do I find information on branch directories and grievance handling?',
    answer:
      'Our Customer Support page outlines general assistance, existing-member guidance, and grievance principles, while the Branch Directory displays two clearly labeled fictional sample branch entries pending publication of officially verified addresses and contact details.',
    relatedLabel: 'Customer Support Guidance',
    relatedHref: '/support',
  },
] as const

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    id: 'glossary-chit-group',
    term: 'Chit Group',
    category: 'Structure',
    definition:
      'A defined group of tickets and subscribers operating under a single written chit agreement for a specified number of months and instalment amount.',
  },
  {
    id: 'glossary-subscriber',
    term: 'Subscriber',
    category: 'Roles',
    definition:
      'An individual or entity participating in a chit group by holding one or more tickets and agreeing to pay periodic contributions.',
  },
  {
    id: 'glossary-ticket',
    term: 'Ticket',
    category: 'Roles',
    definition:
      'A single unit of membership within a chit group representing one monthly contribution stream and one selection opportunity over the tenure.',
    exampleNote: 'Example A uses 20 tickets over 20 months.',
  },
  {
    id: 'glossary-foreman',
    term: 'Foreman',
    category: 'Roles',
    definition:
      'The administrator responsible for organizing the chit group, conducting selection cycles, collecting instalments, maintaining records, and managing disbursals under the agreement.',
  },
  {
    id: 'glossary-monthly-contribution',
    term: 'Monthly Contribution',
    category: 'Contributions',
    definition:
      'The scheduled base instalment associated with each ticket for every period of the chit group tenure.',
    exampleNote: '₹5,000 per ticket per month in Example A.',
  },
  {
    id: 'glossary-gross-amount',
    term: 'Gross Amount',
    category: 'Calculations',
    definition:
      'The total pooled value for a cycle, calculated as ticket count multiplied by the monthly contribution per ticket before any discount or deduction.',
    exampleNote: '20 tickets × ₹5,000 = ₹1,00,000.',
  },
  {
    id: 'glossary-discount',
    term: 'Discount',
    category: 'Calculations',
    definition:
      'The amount deducted from the gross amount during a cycle selection, resulting in a lower net figure for that cycle.',
    exampleNote: '₹12,000 illustrative discount in Example A.',
  },
  {
    id: 'glossary-illustrative-net',
    term: 'Illustrative Net Amount',
    category: 'Calculations',
    definition:
      'An educational figure calculated as Gross Amount minus Illustrative Discount, shown solely to clarify arithmetic relationships.',
    exampleNote: '₹1,00,000 − ₹12,000 = ₹88,000.',
  },
  {
    id: 'glossary-prized-subscriber',
    term: 'Prized Subscriber',
    category: 'Lifecycle',
    definition:
      'A subscriber whose ticket has been selected in a cycle under the chit agreement and who remains obligated to pay all remaining monthly contributions.',
  },
  {
    id: 'glossary-non-prized-subscriber',
    term: 'Non-Prized Subscriber',
    category: 'Lifecycle',
    definition:
      'A subscriber holding a ticket that has not yet been selected in the chit group and remains eligible for future cycles.',
  },
  {
    id: 'glossary-continuing-obligation',
    term: 'Continuing Obligation',
    category: 'Lifecycle',
    definition:
      'The ongoing legal and contractual duty of every subscriber—including prized subscribers—to pay monthly instalments until the chit group concludes.',
  },
  {
    id: 'glossary-chit-agreement',
    term: 'Chit Agreement',
    category: 'Governance',
    definition:
      'The formal written contract governing ticket counts, duration, contribution schedule, selection rules, permissible deductions, security requirements, and dispute resolution.',
  },
] as const