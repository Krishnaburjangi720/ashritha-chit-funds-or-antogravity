import { expect, test } from '@playwright/test'

test.describe('How It Works Walkthrough & Financial Examples', () => {
  test('navigates walkthrough with Next, Previous, Step Tabs, and Reset', async ({ page }) => {
    await page.goto('/how-it-works/')

    await expect(page.getByText('Step 1 of 8')).toBeVisible()
    await expect(
      page.getByRole('heading', { name: '1. Introduction to Chit Funds' })
    ).toBeVisible()

    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await expect(page.getByText('Step 2 of 8')).toBeVisible()
    await expect(
      page.getByRole('heading', { name: '2. Subscribers and Tickets' })
    ).toBeVisible()

    await page.getByRole('button', { name: 'Previous', exact: true }).click()
    await expect(page.getByText('Step 1 of 8')).toBeVisible()

    await page.getByRole('tab', { name: /Step 8:/i }).click()
    await expect(page.getByText('Step 8 of 8')).toBeVisible()
    await expect(
      page.getByRole('heading', { name: '8. Continuing Obligations' })
    ).toBeVisible()

    await page.getByRole('button', { name: 'Reset', exact: true }).click()
    await expect(page.getByText('Step 1 of 8')).toBeVisible()

    await expect(
      page.getByRole('heading', { name: 'Plain-Text Explanation of All Steps' })
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: /Step 8: Continuing Obligations/i })).toBeVisible()
  })

  test('supports editing illustrative discount, alternative discount, and reset on Example A', async ({
    page,
  }) => {
    await page.goto('/examples/example-a/')

    await expect(page.getByTestId('ledger-gross-amount')).toHaveText('₹1,00,000')
    await expect(page.getByTestId('ledger-discount-amount')).toHaveText('−₹12,000')
    await expect(page.getByTestId('ledger-net-amount')).toHaveText('₹88,000')
    await expect(page.getByTestId('alternative-discount-value')).toHaveText('₹6,000')

    const input = page.getByLabel(/Illustrative discount/i)
    await input.fill('20000')
    await expect(page.getByTestId('ledger-net-amount')).toHaveText('₹80,000')

    await page.getByRole('button', { name: /Apply alternative discount/i }).click()
    await expect(page.getByTestId('ledger-discount-amount')).toHaveText('−₹6,000')
    await expect(page.getByTestId('ledger-net-amount')).toHaveText('₹94,000')

    await page.getByRole('button', { name: /Reset to original/i }).click()
    await expect(page.getByTestId('ledger-discount-amount')).toHaveText('−₹12,000')
    await expect(page.getByTestId('ledger-net-amount')).toHaveText('₹88,000')
  })

  test('renders exact figures for Example B and Example C', async ({ page }) => {
    await page.goto('/examples/example-b/')
    await expect(page.getByTestId('ledger-gross-amount')).toHaveText('₹1,00,000')
    await expect(page.getByTestId('ledger-net-amount')).toHaveText('₹90,000')

    await page.goto('/examples/example-c/')
    await expect(page.getByTestId('ledger-gross-amount')).toHaveText('₹2,00,000')
    await expect(page.getByTestId('ledger-net-amount')).toHaveText('₹1,76,000')
  })

  test('compares examples, swaps, resets, and preserves URL query state', async ({ page }) => {
    await page.goto('/examples/?left=example-c&right=example-a')

    await expect(page.getByTestId('compare-left-Gross amount (Tickets × Monthly)')).toHaveText(
      '₹2,00,000'
    )
    await expect(page.getByTestId('compare-right-Gross amount (Tickets × Monthly)')).toHaveText(
      '₹1,00,000'
    )

    await page.getByRole('button', { name: 'Swap' }).click()
    await expect(page).toHaveURL(/left=example-a.*right=example-c/)
    await expect(page.getByTestId('compare-left-Gross amount (Tickets × Monthly)')).toHaveText(
      '₹1,00,000'
    )
    await expect(page.getByTestId('compare-right-Gross amount (Tickets × Monthly)')).toHaveText(
      '₹2,00,000'
    )

    await page.getByRole('button', { name: 'Reset', exact: true }).click()
    await expect(page).toHaveURL(/left=example-a.*right=example-b/)
    await expect(
      page.getByTestId('compare-right-Illustrative net amount (Gross − Discount)')
    ).toHaveText('₹90,000')
  })
})