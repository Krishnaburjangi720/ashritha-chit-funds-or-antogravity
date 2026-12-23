export interface SampleBranch {
  readonly id: string
  readonly name: string
  readonly sampleLabel: string
  readonly localArea: string
  readonly zoneLabel: string
  readonly addressPlaceholder: string
  readonly contactPlaceholder: string
  readonly hoursPlaceholder: string
  readonly assistanceScope: readonly string[]
  readonly verificationNote: string
}

export const SAMPLE_BRANCHES: readonly SampleBranch[] = [
  {
    id: 'sample-branch-central',
    name: 'Central Area Sample Office',
    sampleLabel: 'Fictional Sample Entry',
    localArea: 'Central Area (Sample)',
    zoneLabel: 'Sample Area 01 — Illustrative Card Only',
    addressPlaceholder:
      'Sample placeholder only: No street address is published yet. Official verified branch address details are required prior to publication.',
    contactPlaceholder:
      'Sample placeholder only: Official telephone and email channels must be verified and approved before public release.',
    hoursPlaceholder: 'Sample visiting hours placeholder (to be confirmed with official verification).',
    assistanceScope: [
      'General chit fund structure explanations',
      'Review of educational financial examples and visit checklists',
      'Guidance on official disclosures and documentation inspection',
    ],
    verificationNote:
      'This card is a fictional sample layout entry. Do not rely on it as an active physical address or contact channel.',
  },
  {
    id: 'sample-branch-east',
    name: 'East Area Sample Office',
    sampleLabel: 'Fictional Sample Entry',
    localArea: 'East Area (Sample)',
    zoneLabel: 'Sample Area 02 — Illustrative Card Only',
    addressPlaceholder:
      'Sample placeholder only: No street address is published yet. Official verified branch address details are required prior to publication.',
    contactPlaceholder:
      'Sample placeholder only: Official telephone and email channels must be verified and approved before public release.',
    hoursPlaceholder: 'Sample visiting hours placeholder (to be confirmed with official verification).',
    assistanceScope: [
      'Existing-member assistance guidance',
      'Checklist-based pre-visit document enquiries',
      'Escalation and grievance procedure information',
    ],
    verificationNote:
      'This card is a fictional sample layout entry. Do not rely on it as an active physical address or contact channel.',
  },
] as const

export const BRANCH_LOCAL_AREAS: readonly string[] = [
  'All areas',
  ...Array.from(new Set(SAMPLE_BRANCHES.map((branch) => branch.localArea))),
]