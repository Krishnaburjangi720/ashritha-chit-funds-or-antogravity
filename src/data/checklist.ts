export interface PredefinedChecklistItem {
  readonly id: string
  readonly question: string
  readonly category: string
  readonly defaultSelected: boolean
}

export const PREDEFINED_CHECKLIST_QUESTIONS: readonly PredefinedChecklistItem[] = [
  {
    id: 'chk-entity-registration',
    question:
      'What is the verified legal entity name, registered office address, and statutory registration status of the chit company?',
    category: 'Documents and agreements',
    defaultSelected: true,
  },
  {
    id: 'chk-agreement-copy',
    question:
      'May I review a complete copy of the written chit agreement, including all schedules and fee clauses, before making any commitment?',
    category: 'Documents and agreements',
    defaultSelected: true,
  },
  {
    id: 'chk-continuing-obligations',
    question:
      'How do continuing monthly contribution obligations apply after a ticket is prized, and what happens if an instalment is delayed?',
    category: 'Continuing obligations',
    defaultSelected: true,
  },
  {
    id: 'chk-selection-rules',
    question:
      'How is the selection process conducted each month (auction rules, tie-breaking, or draw of lots), and how are cycle outcomes communicated?',
    category: 'Selection process',
    defaultSelected: false,
  },
  {
    id: 'chk-deductions-foreman',
    question:
      'What exact deductions, foreman charges, or documentation fees apply between the gross amount and the disbursed net amount?',
    category: 'Discounts and deductions',
    defaultSelected: false,
  },
  {
    id: 'chk-security-requirements',
    question:
      'What forms of security, sureties, or guarantors are required when a prized subscriber seeks disbursement?',
    category: 'Continuing obligations',
    defaultSelected: false,
  },
  {
    id: 'chk-payment-modes',
    question:
      'Which official payment channels and written receipt procedures are used for monthly contributions?',
    category: 'Contributions',
    defaultSelected: false,
  },
  {
    id: 'chk-grievance-redressal',
    question:
      'Who is the designated contact for complaints or grievance redressal, and what is the expected escalation timeline?',
    category: 'Customer assistance',
    defaultSelected: false,
  },
] as const