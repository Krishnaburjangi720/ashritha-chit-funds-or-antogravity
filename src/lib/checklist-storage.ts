import { PREDEFINED_CHECKLIST_QUESTIONS } from '@/data/checklist'
import type { FaqItem } from '@/data/faqs'

export interface ChecklistItem {
  readonly id: string
  readonly question: string
  readonly category: string
  readonly source: 'predefined' | 'faq'
  readonly selected: boolean
}

export const CHECKLIST_STORAGE_KEY = 'ashritha_visit_checklist_v1'
const CHECKLIST_EVENT = 'ashritha-checklist-updated'

export function createInitialChecklist(): ChecklistItem[] {
  return PREDEFINED_CHECKLIST_QUESTIONS.map((item) => ({
    id: item.id,
    question: item.question,
    category: item.category,
    source: 'predefined',
    selected: item.defaultSelected,
  }))
}

const SERVER_CHECKLIST_SNAPSHOT: ChecklistItem[] = createInitialChecklist()
let cachedRaw: string | null | undefined = undefined
let cachedSnapshot: ChecklistItem[] = SERVER_CHECKLIST_SNAPSHOT

export function toggleChecklistItem(items: readonly ChecklistItem[], id: string): ChecklistItem[] {
  return items.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item))
}

export function removeChecklistItem(items: readonly ChecklistItem[], id: string): ChecklistItem[] {
  return items.filter((item) => item.id !== id)
}

export function clearChecklistSelection(items: readonly ChecklistItem[]): ChecklistItem[] {
  return items.map((item) => ({ ...item, selected: false }))
}

export function selectAllChecklistItems(items: readonly ChecklistItem[]): ChecklistItem[] {
  return items.map((item) => ({ ...item, selected: true }))
}

export function addFaqQuestionToChecklist(
  items: readonly ChecklistItem[],
  faq: Pick<FaqItem, 'id' | 'question' | 'category'>
): { items: ChecklistItem[]; added: boolean } {
  const faqItemId = `faq-${faq.id}`
  const existing = items.find((item) => item.id === faqItemId)

  if (existing) {
    return {
      items: items.map((item) => (item.id === faqItemId ? { ...item, selected: true } : item)),
      added: false,
    }
  }

  const nextItem: ChecklistItem = {
    id: faqItemId,
    question: faq.question,
    category: faq.category,
    source: 'faq',
    selected: true,
  }

  return {
    items: [nextItem, ...items],
    added: true,
  }
}

export function formatSelectedChecklistForCopy(items: readonly ChecklistItem[]): string {
  const selected = items.filter((item) => item.selected)
  if (selected.length === 0) {
    return ''
  }

  const lines = selected.map(
    (item, index) => `${index + 1}. [${item.category}] ${item.question}`
  )

  return [
    'Ashritha Chit Funds — Customer Visit Checklist',
    'Part of Ashritha Group (Device-only educational preparation list)',
    '',
    ...lines,
    '',
    'Note: Verify all official registration details, written chit agreements, and terms prior to participation.',
  ].join('\n')
}

function isChecklistItem(value: unknown): value is ChecklistItem {
  if (!value || typeof value !== 'object') {
    return false
  }
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.question === 'string' &&
    typeof candidate.category === 'string' &&
    (candidate.source === 'predefined' || candidate.source === 'faq') &&
    typeof candidate.selected === 'boolean'
  )
}

export function getServerChecklistSnapshot(): ChecklistItem[] {
  return SERVER_CHECKLIST_SNAPSHOT
}

export function getClientChecklistSnapshot(): ChecklistItem[] {
  if (typeof window === 'undefined') {
    return SERVER_CHECKLIST_SNAPSHOT
  }

  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY)
    if (raw === cachedRaw) {
      return cachedSnapshot
    }
    cachedRaw = raw
    if (!raw) {
      cachedSnapshot = SERVER_CHECKLIST_SNAPSHOT
      return cachedSnapshot
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      cachedSnapshot = SERVER_CHECKLIST_SNAPSHOT
      return cachedSnapshot
    }
    const valid = parsed.filter(isChecklistItem)
    cachedSnapshot =
      valid.length > 0 || parsed.length === 0 ? valid : SERVER_CHECKLIST_SNAPSHOT
    return cachedSnapshot
  } catch {
    return SERVER_CHECKLIST_SNAPSHOT
  }
}

export function subscribeToChecklist(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }

  const handler = () => {
    cachedRaw = undefined
    onStoreChange()
  }

  window.addEventListener('storage', handler)
  window.addEventListener(CHECKLIST_EVENT, handler)

  return () => {
    window.removeEventListener('storage', handler)
    window.removeEventListener(CHECKLIST_EVENT, handler)
  }
}

export function loadChecklistFromDevice(): ChecklistItem[] {
  return getClientChecklistSnapshot()
}

export function saveChecklistToDevice(items: readonly ChecklistItem[]): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    const serialized = JSON.stringify(items)
    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, serialized)
    cachedRaw = serialized
    cachedSnapshot = [...items]
    window.dispatchEvent(new CustomEvent(CHECKLIST_EVENT))
  } catch {
    // Ignore storage quota or private browsing errors cleanly on client devices.
  }
}