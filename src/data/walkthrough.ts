export interface WalkthroughStep {
  readonly id: string
  readonly stepNumber: number
  readonly title: string
  readonly conceptLabel: string
  readonly summary: string
  readonly plainTextExplanation: string
  readonly keyTakeaway: string
  readonly relatedLink: {
    readonly label: string
    readonly href: string
  }
}

export const WALKTHROUGH_STEPS: readonly WalkthroughStep[] = [
  {
    id: 'introduction',
    stepNumber: 1,
    title: 'Introduction to Chit Funds',
    conceptLabel: 'Core Structure',
    summary:
      'A chit fund is a group arrangement in which a defined number of subscribers commit to periodic contributions over a fixed duration under a written agreement.',
    plainTextExplanation:
      'In a chit fund arrangement, a group of subscribers agrees to contribute a specified amount at regular intervals—typically monthly—for a fixed number of periods. Each period generates a pooled gross amount, and one subscriber is selected according to the rules laid out in the chit agreement. The arrangement is administrative and contractual in nature, governed by written terms rather than guaranteed return promises.',
    keyTakeaway:
      'Every chit group has a fixed ticket count, fixed tenure in months, and written rules governing contributions and selection.',
    relatedLink: { label: 'Read introductory FAQs', href: '/questions' },
  },
  {
    id: 'subscribers-and-tickets',
    stepNumber: 2,
    title: 'Subscribers and Tickets',
    conceptLabel: 'Participation Units',
    summary:
      'A ticket is a single unit of participation inside a chit group. The number of tickets equals the number of scheduled monthly cycles in standard examples.',
    plainTextExplanation:
      'Each chit group consists of a stated number of tickets—for example, 20 or 25 tickets. A subscriber is a participant who holds one or more tickets under the agreement. Each ticket carries its own monthly contribution commitment and its own eligibility during the selection cycle.',
    keyTakeaway:
      'Think of a ticket as one membership unit with its own monthly instalment and single selection entitlement over the group term.',
    relatedLink: { label: 'Compare ticket counts in Examples', href: '/examples' },
  },
  {
    id: 'monthly-contribution',
    stepNumber: 3,
    title: 'Monthly Contribution',
    conceptLabel: 'Periodic Instalment',
    summary:
      'Each ticket holder pays a defined monthly contribution per ticket across the scheduled duration of the group.',
    plainTextExplanation:
      'Every month, each ticket requires a base monthly contribution—such as ₹5,000 in Example A or ₹4,000 in Example B. When multiplied by the total number of tickets in the group, these contributions form the gross pool for that cycle. Depending on the terms of a real chit agreement, periodic dividends or adjustments may be accounted for as stated in that agreement.',
    keyTakeaway:
      'Monthly contribution per ticket determines both the gross pool size and the subscriber’s recurring commitment.',
    relatedLink: { label: 'Inspect Example A (₹5,000/month)', href: '/examples/example-a' },
  },
  {
    id: 'selection-process',
    stepNumber: 4,
    title: 'Selection Process Under the Agreement',
    conceptLabel: 'Cycle Allocation',
    summary:
      'In each cycle, an eligible non-prized subscriber is selected according to the transparent mechanism written in the chit agreement.',
    plainTextExplanation:
      'The chit agreement specifies how a subscriber is selected in each monthly cycle—commonly through a structured auction or bid process, or by draw of lots when multiple subscribers tie or under specific agreement rules. Only a ticket that has not yet been prized in an earlier cycle can be selected as the prized ticket for that cycle.',
    keyTakeaway:
      'Each ticket can be selected only once during the group’s lifetime, strictly following the written chit agreement.',
    relatedLink: { label: 'View Selection Process FAQs', href: '/questions' },
  },
  {
    id: 'gross-amount',
    stepNumber: 5,
    title: 'Gross Amount',
    conceptLabel: 'Pool Calculation',
    summary:
      'The gross amount is the full pooled value of the cycle: ticket count multiplied by the monthly contribution per ticket.',
    plainTextExplanation:
      'Gross amount is a straightforward arithmetic figure: Ticket Count × Monthly Contribution per Ticket. For example, 20 tickets contributing ₹5,000 each produce a gross amount of ₹1,00,000, while 20 tickets contributing ₹10,000 each produce ₹2,00,000. Gross amount represents the headline pool value before any discount or agreement deductions.',
    keyTakeaway:
      'Gross amount is the starting reference figure, not the net payout received after a discount.',
    relatedLink: { label: 'See calculation ledger', href: '/examples/example-a' },
  },
  {
    id: 'discount',
    stepNumber: 6,
    title: 'Illustrative Discount',
    conceptLabel: 'Gross-to-Net Adjustment',
    summary:
      'A discount is the reduction from the gross amount arising during the cycle selection process.',
    plainTextExplanation:
      'When a ticket is selected under a bidding or discount mechanism, the discount is the amount foregone from the gross pool. In the educational examples on this site, illustrative discounts (such as ₹12,000 on ₹1,00,000) show how a higher or lower discount changes the illustrative net figure. In actual operations, agreement rules also govern how discounts, dividends, and foreman charges are treated.',
    keyTakeaway:
      'A larger discount reduces the immediate net illustration; a smaller discount keeps the net illustration closer to the gross amount.',
    relatedLink: { label: 'Adjust discount in Example A', href: '/examples/example-a' },
  },
  {
    id: 'net-amount',
    stepNumber: 7,
    title: 'Illustrative Net Amount',
    conceptLabel: 'Resulting Illustration',
    summary:
      'The illustrative net amount equals the gross amount minus the illustrative discount.',
    plainTextExplanation:
      'In our simplified educational ledger, Illustrative Net Amount = Gross Amount − Illustrative Discount. For instance, ₹1,00,000 gross minus a ₹12,000 illustrative discount yields an ₹88,000 net illustration. This figure must be kept conceptually separate from actual take-home disbursement under a live agreement (where statutory deductions or documentation conditions may apply) and separate from total monthly payments.',
    keyTakeaway:
      'Always distinguish between Gross Amount, Net Illustration, and any terms or deductions in an actual agreement.',
    relatedLink: { label: 'Compare two examples side by side', href: '/examples' },
  },
  {
    id: 'continuing-obligations',
    stepNumber: 8,
    title: 'Continuing Obligations',
    conceptLabel: 'Full-Term Responsibility',
    summary:
      'Being selected as a prized subscriber does not end the subscriber’s monthly payment commitment for the remaining tenure.',
    plainTextExplanation:
      'A crucial responsibility in any chit fund is that a prized subscriber must continue paying all remaining monthly contributions until the final month of the group. Because the prized subscriber has already received funds prior to the end of the tenure, agreements typically require verified documentation, security, or sureties before disbursal. Failing to maintain continuing contributions can lead to default consequences defined in the agreement.',
    keyTakeaway:
      'Monthly contribution obligations continue for the full duration of the chit group regardless of which month a ticket is selected.',
    relatedLink: { label: 'Prepare your visit checklist', href: '/visit-checklist' },
  },
] as const