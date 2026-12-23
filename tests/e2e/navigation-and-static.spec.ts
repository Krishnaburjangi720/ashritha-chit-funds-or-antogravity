import { expect, test } from '@playwright/test'

const ALL_ROUTES = [
  '/',
  '/about/',
  '/how-it-works/',
  '/examples/',
  '/examples/example-a/',
  '/examples/example-b/',
  '/examples/example-c/',
  '/questions/',
  '/branches/',
  '/support/',
  '/visit-checklist/',
  '/disclosures/',
  '/privacy/',
]

test.describe('Static Export Routing, Navigation & Responsive Layout', () => {
  for (const route of ALL_ROUTES) {
    test(`renders ${route} cleanly without console or page errors`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (err) => errors.push(err.message))
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text())
      })

      const response = await page.goto(route)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toBeVisible()
      expect(errors).toEqual([])
    })
  }

  test('renders custom 404 page on unknown routes', async ({ page }) => {
    const response = await page.goto('/this-route-does-not-exist/')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: /could not be located/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Return to Home/i })).toBeVisible()
  })

  test('displays six primary links, prominent Help link, and six footer links on desktop', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    const primaryNav = page.getByRole('navigation', { name: 'Primary navigation' })
    for (const label of ['Home', 'About', 'How it works', 'Examples', 'Questions', 'Branches']) {
      await expect(primaryNav.getByRole('link', { name: label, exact: true })).toBeVisible()
    }
    await expect(
      primaryNav.getByRole('link', { name: /Help and Customer Support/i })
    ).toBeVisible()

    const footerNav = page.getByRole('navigation', { name: 'Footer navigation' })
    for (const label of [
      'About',
      'Customer support',
      'Visit checklist',
      'Disclosures',
      'Privacy',
      'Branch information',
    ]) {
      await expect(footerNav.getByRole('link', { name: label, exact: true })).toBeVisible()
    }

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    )
    expect(hasHorizontalOverflow).toBe(false)
  })

  test('mobile menu has visible Help shortcut and accessible close button', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')

    await expect(
      page.getByRole('banner').getByRole('link', { name: /Help and Customer Support/i })
    ).toBeVisible()

    const openBtn = page.getByRole('button', { name: 'Open navigation menu' })
    await openBtn.click()

    const drawer = page.locator('#mobile-nav-drawer')
    await expect(drawer).toBeVisible()
    await expect(drawer.getByRole('link', { name: 'Examples' })).toBeVisible()

    const closeBtn = drawer.getByRole('button', { name: 'Close navigation menu' })
    await closeBtn.click()
    await expect(drawer).toBeHidden()

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    )
    expect(hasHorizontalOverflow).toBe(false)
  })
})