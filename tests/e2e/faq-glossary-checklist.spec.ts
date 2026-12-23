import { expect, test } from '@playwright/test'

test.describe('FAQ, Glossary & Visit Checklist Flows', () => {
  test('searches FAQs, filters categories, searches glossary, and adds FAQ to Visit Checklist', async ({
    page,
  }) => {
    await page.goto('/questions/')

    await page.getByLabel('Search Questions & Topics').fill('foreman')
    await expect(
      page.getByRole('button', { name: /Who is the foreman in a chit fund arrangement/i })
    ).toBeVisible()

    await page.getByLabel('Search Questions & Topics').fill('')
    await page.getByRole('button', { name: 'Continuing obligations', exact: true }).click()

    const continuingFaqBtn = page.getByRole('button', {
      name: /Do monthly payments stop once a subscriber receives a net amount/i,
    })
    await expect(continuingFaqBtn).toBeVisible()
    await continuingFaqBtn.click()
    await expect(continuingFaqBtn).toHaveAttribute('aria-expanded', 'true')

    await page.getByRole('button', { name: /Add to Visit Checklist/i }).click()
    await expect(page.getByRole('button', { name: /In Visit Checklist/i })).toBeVisible()

    await page.getByLabel('Search Financial Terminology').fill('Prized Subscriber')
    await expect(page.getByText('Prized Subscriber', { exact: true })).toBeVisible()

    await page.getByRole('link', { name: 'View checklist' }).click()
    await expect(page).toHaveURL(/\/visit-checklist\/?/)
    await expect(
      page.getByText('Do monthly payments stop once a subscriber receives a net amount?')
    ).toBeVisible()
  })

  test('supports selecting, deselecting, removing, clearing, copying, and printing checklist items', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/visit-checklist/')

    await page.evaluate(() => {
      window.__printCalled = false
      window.print = () => {
        window.__printCalled = true
      }
    })

    await expect(page.getByTestId('checklist-selected-count')).toHaveText('3')

    await page.getByRole('button', { name: 'Copy selected' }).click()
    await expect(page.getByText(/Copied 3 selected questions to clipboard/i)).toBeVisible()

    await page.getByRole('button', { name: 'Print selected' }).click()
    const printCalled = await page.evaluate(() => Boolean(window.__printCalled))
    expect(printCalled).toBe(true)

    await page.getByRole('button', { name: 'Clear selection' }).click()
    await expect(page.getByTestId('checklist-selected-count')).toHaveText('0')

    await page.getByRole('button', { name: 'Select all' }).click()
    await expect(page.getByTestId('checklist-selected-count')).toHaveText('8')

    await page
      .getByRole('button', { name: /Remove question: What is the verified legal entity name/i })
      .click()
    await expect(page.getByTestId('checklist-total-count')).toHaveText('7')
  })
})

declare global {
  interface Window {
    __printCalled?: boolean
  }
}