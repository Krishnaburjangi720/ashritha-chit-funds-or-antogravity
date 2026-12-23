import { expect, test } from '@playwright/test'

test.describe('Tablet Responsive, Keyboard Escape, Dropdown Comparison & Print Styles', () => {
  test('supports tablet viewport without horizontal overflow and closes mobile drawer on Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/')

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    )
    expect(overflow).toBe(false)

    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(page.locator('#mobile-nav-drawer')).toBeHidden()
  })

  test('updates URL query params when selecting comparison examples via dropdowns', async ({
    page,
  }) => {
    await page.goto('/examples/')
    await page.getByLabel('First Example').selectOption('example-c')
    await expect(page).toHaveURL(/left=example-c/)
    await expect(page.getByTestId('compare-left-Gross amount (Tickets × Monthly)')).toHaveText(
      '₹2,00,000'
    )
  })

  test('hides unselected checklist items and page chrome under print media', async ({ page }) => {
    await page.goto('/visit-checklist/')
    await page.emulateMedia({ media: 'print' })

    // Default checklist selects first 3 predefined items and leaves the rest unselected
    await expect(page.getByTestId('checklist-item-chk-entity-registration')).toBeVisible()
    await expect(page.getByTestId('checklist-item-chk-selection-rules')).toBeHidden()
    await expect(page.getByRole('banner')).toBeHidden()
  })
})