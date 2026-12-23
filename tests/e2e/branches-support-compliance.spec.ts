import { expect, test } from '@playwright/test'

test.describe('Branches, Customer Support & Compliance Pages', () => {
  test('renders two sample branch entries, supports area filtering, and shows empty state', async ({
    page,
  }) => {
    await page.goto('/branches/')

    await expect(page.getByTestId('branch-card-sample-branch-central')).toBeVisible()
    await expect(page.getByTestId('branch-card-sample-branch-east')).toBeVisible()
    await expect(page.getByText('Fictional Sample Entry').first()).toBeVisible()

    await page.getByLabel('Filter by Local Area').selectOption('Central Area (Sample)')
    await expect(page.getByTestId('branch-card-sample-branch-central')).toBeVisible()
    await expect(page.getByTestId('branch-card-sample-branch-east')).toBeHidden()

    await page.getByLabel('Search Sample Branches').fill('NonExistentBranchXYZ')
    await expect(page.getByTestId('branch-empty-state')).toBeVisible()

    await page.getByRole('button', { name: 'Clear filters' }).click()
    await expect(page.getByTestId('branch-card-sample-branch-central')).toBeVisible()
    await expect(page.getByTestId('branch-card-sample-branch-east')).toBeVisible()
  })

  test('verifies support has no contact forms and disclosures/privacy remain marked as draft', async ({
    page,
  }) => {
    await page.goto('/support/')
    await expect(page.locator('form')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: /Customer Support Guidance/i })).toBeVisible()

    await page.goto('/disclosures/')
    await expect(page.getByText('Draft Copy')).toBeVisible()
    await expect(page.getByText(/Pending Official Approval/i)).toBeVisible()

    await page.goto('/privacy/')
    await expect(page.getByText('Draft Copy')).toBeVisible()
    await expect(page.getByText(/No Personal Data Transmitted/i)).toBeVisible()
    await expect(page.getByText(/No Analytics or Advertising Pixels/i)).toBeVisible()
  })
})