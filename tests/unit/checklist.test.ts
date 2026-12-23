import { describe, expect, it } from 'vitest'
import { FAQ_ITEMS } from '@/data/faqs'
import {
  addFaqQuestionToChecklist,
  clearChecklistSelection,
  createInitialChecklist,
  formatSelectedChecklistForCopy,
  removeChecklistItem,
  selectAllChecklistItems,
  toggleChecklistItem,
} from '@/lib/checklist-storage'

describe('Visit Checklist Pure State Management', () => {
  it('initializes with predefined questions', () => {
    const initial = createInitialChecklist()
    expect(initial.length).toBeGreaterThanOrEqual(6)
    expect(initial.some((i) => i.selected)).toBe(true)
  })

  it('toggles, selects all, clears selection, and removes questions', () => {
    let list = createInitialChecklist()
    const first = list[0]!

    list = toggleChecklistItem(list, first.id)
    expect(list[0]!.selected).toBe(!first.selected)

    list = selectAllChecklistItems(list)
    expect(list.every((i) => i.selected)).toBe(true)

    list = clearChecklistSelection(list)
    expect(list.every((i) => !i.selected)).toBe(true)

    const countBefore = list.length
    list = removeChecklistItem(list, first.id)
    expect(list).toHaveLength(countBefore - 1)
    expect(list.some((i) => i.id === first.id)).toBe(false)
  })

  it('adds FAQ questions without duplicates and formats selected items for copying', () => {
    const initial = createInitialChecklist()
    const faq = FAQ_ITEMS[0]!

    const firstAdd = addFaqQuestionToChecklist(initial, faq)
    expect(firstAdd.added).toBe(true)
    expect(firstAdd.items[0]!.question).toBe(faq.question)
    expect(firstAdd.items[0]!.selected).toBe(true)

    const secondAdd = addFaqQuestionToChecklist(firstAdd.items, faq)
    expect(secondAdd.added).toBe(false)
    expect(secondAdd.items).toHaveLength(firstAdd.items.length)

    const text = formatSelectedChecklistForCopy(secondAdd.items)
    expect(text).toContain('Ashritha Chit Funds — Customer Visit Checklist')
    expect(text).toContain(faq.question)

    const cleared = clearChecklistSelection(secondAdd.items)
    expect(formatSelectedChecklistForCopy(cleared)).toBe('')
  })
})