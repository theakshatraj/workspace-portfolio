import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const routes = [
  { path: '/', heading: "Hey, I'm Akshat.", navigation: 'Overview' },
  { path: '/projects', heading: 'Projects', navigation: 'Projects' },
  { path: '/experience', heading: 'Experience', navigation: 'Experience' },
  { path: '/about', heading: 'A little about me.', navigation: 'About' },
  { path: '/projects/memegif-studio', heading: 'MemeGIF Studio', navigation: 'Projects' },
  { path: '/projects/ecommerce-product-recommender', heading: 'E-commerce Product Recommender', navigation: 'Projects' },
  { path: '/projects/gridbricks', heading: 'Gridbricks', navigation: 'Projects' },
  { path: '/projects/coldstart', heading: 'ColdStart', navigation: 'Projects' },
  { path: '/projects/thinkbox', heading: 'Thinkbox', navigation: 'Projects' },
  { path: '/projects/starwave', heading: 'StarWave', navigation: 'Projects' },
  { path: '/projects/github-repository-searcher', heading: 'GitHub Repository Searcher', navigation: 'Projects' },
  { path: '/projects/fintrack', heading: 'Fintrack', navigation: 'Projects' },
  { path: '/projects/learning-based-uav-navigation', heading: 'Learning-Based UAV Navigation', navigation: 'Projects' },
]

const responsiveRoutes = routes.filter(({ path }) => [
  '/', '/projects', '/experience', '/about', '/projects/thinkbox',
].includes(path))

async function openPalette(page: import('@playwright/test').Page) {
  await page.getByRole('button', { name: /search anything\.\.\./i }).click()
  const dialog = page.getByRole('dialog', { name: 'Search the workspace' })
  await expect(dialog).toBeVisible()
  return dialog
}

async function expectNoAxeViolations(page: import('@playwright/test').Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(
    violations.map(({ id, help, nodes }) => [
      `${id}: ${help}`,
      ...nodes.map(({ target, failureSummary }) => `${target.join(', ')}: ${failureSummary ?? help}`),
    ].join('\n')).join('\n'),
    'Unexpected WCAG 2.1 A/AA accessibility violations',
  ).toBe('')
}

test.describe('exported content routes', () => {
  for (const route of routes) {
    test(`${route.path} loads directly and survives refresh`, async ({ page }) => {
      const pageErrors: string[] = []
      page.on('pageerror', (error) => pageErrors.push(error.message))

      const response = await page.goto(route.path)
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible()
      await expect(
        page.getByRole('navigation', { name: 'Workspace navigation' })
          .getByRole('link', { name: route.navigation }),
      ).toHaveAttribute('aria-current', 'page')
      expect(pageErrors).toEqual([])

      const refreshedResponse = await page.reload()
      expect(refreshedResponse?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible()
      expect(pageErrors).toEqual([])
    })
  }
})

test.describe('project library interactions', () => {
  test('does not request the Projects LCP thumbnail from unrelated routes', async ({ page }) => {
    const thumbnailPath = '/projects/ecommerce-product-recommender/cover.webp'
    const thumbnailRequests: string[] = []
    page.on('request', (request) => {
      if (new URL(request.url()).pathname.startsWith(thumbnailPath.replace('.webp', ''))) thumbnailRequests.push(request.url())
    })

    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: "Hey, I'm Akshat." })).toBeVisible()
    await page.waitForLoadState('networkidle')
    expect(thumbnailRequests).toEqual([])

    await page.goto('/projects')
    await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible()
      const lcpImage = page.locator('.library-project-row img').first()
      await expect(lcpImage).toHaveAttribute('fetchpriority', 'high')
      await expect(lcpImage).toHaveAttribute('loading', 'eager')
      await expect(lcpImage).toHaveAttribute('srcset', /-768\.webp 768w/)
      await expect.poll(() => thumbnailRequests.length).toBeGreaterThan(0)

  })

  test('shows all nine projects and filters by category, title, technology, and combined query', async ({ page }) => {
    await page.goto('/projects')
    await expect(page.locator('.library-project-row')).toHaveCount(9)

    await page.getByRole('button', { name: /^Data Engineering/ }).click()
    await expect(page.locator('.library-project-row')).toHaveCount(1)
    await expect(page.getByRole('heading', { name: 'Gridbricks' })).toBeVisible()

    await page.getByRole('button', { name: 'All projects' }).click()
    const search = page.getByRole('textbox', { name: 'Search projects' })
    await search.fill('thinkbox')
    await expect(page.locator('.library-project-row')).toHaveCount(1)
    await expect(page.getByRole('heading', { name: 'Thinkbox' })).toBeVisible()

    await search.fill('Spring Boot')
    await expect(page.locator('.library-project-row')).toHaveCount(1)
    await expect(page.getByRole('heading', { name: 'GitHub Repository Searcher' })).toBeVisible()

    await page.getByRole('button', { name: /^Data Engineering/ }).click()
    await expect(page.locator('.library-project-row')).toHaveCount(0)
    await expect(page.getByText('No projects match those filters.')).toBeVisible()
  })

  test('trims searches, shows the empty state, and resets search and category together', async ({ page }) => {
    await page.goto('/projects')
    const search = page.getByRole('textbox', { name: 'Search projects' })
    await search.fill('   no such project   ')
    await expect(page.getByText('No projects match those filters.')).toBeVisible()
    await page.getByRole('button', { name: 'Clear search and filters' }).click()
    await expect(search).toHaveValue('')
    await expect(page.locator('.library-project-row')).toHaveCount(9)
  })

  test('category links from Overview open the matching project filter', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Browse project categories' })
      .getByRole('link', { name: /Data & Reliability/ }).click()
    await expect(page).toHaveURL(/\/projects\?category=/)
    await expect(page.locator('.library-project-row')).toHaveCount(2)
    await expect(page.getByRole('heading', { name: 'Gridbricks' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'ColdStart' })).toBeVisible()
  })

  test('selects density-appropriate static candidates on mobile and desktop', async ({ browser, baseURL }) => {
    for (const viewport of [
      { width: 390, height: 844, expectedCandidate: 'cover-768.webp' },
      { width: 1440, height: 900, expectedCandidate: 'cover-480.webp' },
    ]) {
      const context = await browser.newContext({
        baseURL,
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 2,
      })
      const page = await context.newPage()
      await page.goto('/projects')
      const image = page.locator('.library-project-row img').first()
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.currentSrc)).toContain(viewport.expectedCandidate)
      const geometry = await image.evaluate((element: HTMLImageElement) => ({
        displayedWidth: element.getBoundingClientRect().width,
        currentSrc: element.currentSrc,
        sizes: element.sizes,
        sourceWidth: Number(element.currentSrc.match(/cover(?:-(\d+))?\.webp$/)?.[1] ?? element.width),
        devicePixelRatio: window.devicePixelRatio,
        width: element.width,
        height: element.height,
      }))
      expect(geometry.sourceWidth).toBeGreaterThanOrEqual(geometry.displayedWidth * geometry.devicePixelRatio)
      expect(geometry.width).toBeGreaterThan(0)
      expect(geometry.height).toBeGreaterThan(0)
      await context.close()
    }
  })

  test('loads all project-library images and retains the privacy-cleaned Thinkbox image', async ({ page }) => {
    await page.goto('/projects')
    const images = page.locator('.library-project-row img')
    await expect(images).toHaveCount(9)
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true)
    }

    const thinkboxImage = page.locator('.library-project-row img[src="/projects/thinkbox/cover.webp"]')
    await expect(thinkboxImage).toHaveCount(1)
    await expect(thinkboxImage).toHaveAttribute('alt', /Thinkbox dashboard/)
    await expect.poll(() => thinkboxImage.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0)
  })
})

test.describe('command palette', () => {
  test('opens from the desktop trigger with focused search and filters multiple terms', async ({ page }) => {
    await page.goto('/')
    const dialog = await openPalette(page)
    const search = dialog.getByRole('combobox', { name: 'Search anything' })
    await expect(search).toBeFocused()
    await search.fill('spring boot')
    await expect(dialog.getByRole('option', { name: /GitHub Repository Searcher/ })).toBeVisible()
    await expect(dialog.getByRole('option')).toHaveCount(1)
  })

  test('opens with Ctrl+K and with Meta+K', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', /^(light|dark|system)$/)
    await page.keyboard.press('Control+k')
    await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toHaveCount(0)
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', /^(light|dark|system)$/)
    // Linux reserves the OS Meta key, so dispatch its DOM event to cover the macOS branch.
    await page.evaluate(() => document.body.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'k',
      metaKey: true,
      bubbles: true,
      cancelable: true,
    })))
    await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toBeVisible()
  })

  test('uses arrow keys and Enter to navigate, then reopens without duplicate dialogs', async ({ page }) => {
    await page.goto('/')
    const dialog = await openPalette(page)
    const search = dialog.getByRole('combobox', { name: 'Search anything' })
    await search.fill('page')
    await expect(dialog.getByRole('option')).toHaveCount(4)
    for (let step = 0; step < 3; step += 1) await search.press('ArrowDown')
    await expect(dialog.getByRole('option', { name: /About About page/ })).toHaveAttribute('aria-selected', 'true')
    await search.press('Enter')
    await expect(page).toHaveURL(/\/about$/)
    await expect(page.getByRole('heading', { level: 1, name: 'A little about me.' })).toBeVisible()
    await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toHaveCount(0)

    await page.keyboard.press('Control+k')
    await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toBeVisible()
    await expect(page.getByRole('dialog')).toHaveCount(1)
  })

  test('clears input, reports no matches, and dismisses on outside click', async ({ page }) => {
    await page.goto('/')
    const dialog = await openPalette(page)
    const search = dialog.getByRole('combobox', { name: 'Search anything' })
    await search.fill('no matching command exists')
    await expect(dialog.getByRole('status')).toContainText('No matching results.')
    await dialog.locator('.command-clear').click()
    await expect(search).toHaveValue('')
    await page.mouse.click(8, 8)
    await expect(dialog).toHaveCount(0)
  })

  test('restores focus and closes after repeated open and Escape cycles', async ({ page }) => {
    await page.goto('/')
    const trigger = page.getByRole('button', { name: /search anything\.\.\./i })
    const dialog = page.getByRole('dialog', { name: 'Search the workspace' })
    for (let iteration = 0; iteration < 3; iteration += 1) {
      await trigger.click()
      await expect(dialog).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(dialog).toHaveCount(0)
      await expect(trigger).toBeFocused()
    }
  })

  test('theme commands stay synchronized with theme controls and persist across routes and refresh', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Use dark theme' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.goto('/projects')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    const dialog = await openPalette(page)
    await dialog.getByRole('combobox', { name: 'Search anything' }).fill('Light theme')
    await dialog.getByRole('option', { name: /Light theme/ }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.getByRole('button', { name: 'Use light theme' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('system appearance follows emulated operating-system color-scheme changes', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Use system theme' }).click()
    await page.emulateMedia({ colorScheme: 'light' })
    const lightBackground = await page.locator('html').evaluate((element) => getComputedStyle(element).getPropertyValue('--background').trim())
    await page.emulateMedia({ colorScheme: 'dark' })
    const darkBackground = await page.locator('html').evaluate((element) => getComputedStyle(element).getPropertyValue('--background').trim())
    expect(await page.locator('html').getAttribute('data-theme')).toBe('system')
    expect(darkBackground).not.toBe(lightBackground)
  })

  test('does not open over an editable field', async ({ page }) => {
    await page.goto('/projects')
    await page.getByRole('textbox', { name: 'Search projects' }).focus()
    await page.keyboard.press('Control+k')
    await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toHaveCount(0)
  })
})

test.describe('clipboard actions', () => {
  test('copies the canonical contact address and confirms successful write and readback', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/about')
    const contactHref = await page.locator('a[href^="mailto:"]').first().getAttribute('href')
    expect(contactHref).toMatch(/^mailto:.+@.+/)
    const email = contactHref?.slice('mailto:'.length)

    await page.goto('/')
    const dialog = await openPalette(page)
    await dialog.getByRole('combobox', { name: 'Search anything' }).fill('Copy email address')
    await dialog.getByRole('option', { name: /Copy email address/ }).click()
    await expect(page.getByRole('status').filter({ hasText: 'Copied' })).toContainText(`Copied ${email} to clipboard.`)
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email)
  })

  test('shows failure feedback without reporting a successful copy', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async () => { throw new Error('Clipboard unavailable') } },
      })
    })
    await page.goto('/')
    const dialog = await openPalette(page)
    await dialog.getByRole('combobox', { name: 'Search anything' }).fill('Copy email address')
    await dialog.getByRole('option', { name: /Copy email address/ }).click()
    await expect(page.getByRole('status').filter({ hasText: 'Could not copy the email address.' })).toBeVisible()
    await expect(page.getByRole('status').filter({ hasText: 'Copied' })).toHaveCount(0)
  })
})

test.describe('native image dialogs and mobile navigation', () => {
  test('opens the HowITrain image dialog, closes with Escape, and isolates palette shortcuts', async ({ page }) => {
    await page.goto('/experience')
    const enlargeButton = page.locator('.client-preview button[aria-label^="Enlarge image: HowITrain"]')
    await enlargeButton.click()
    const imageDialog = page.locator('dialog.case-study-image-dialog')
    await expect(imageDialog).toBeVisible()
    await expect(imageDialog).toHaveAccessibleName(/^Image: HowITrain/)
    await page.keyboard.press('Control+k')
    await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toHaveCount(0)
    await page.keyboard.press('Escape')
    await expect(imageDialog).toBeHidden()
    await expect(enlargeButton).toBeFocused()
  })

  test('enlarges a secondary project screenshot', async ({ page }) => {
    await page.goto('/projects/ecommerce-product-recommender')
    const enlargeButton = page.getByRole('button', { name: /Enlarge image: Product catalog interface/ })
    await enlargeButton.scrollIntoViewIfNeeded()
    await enlargeButton.click()
    const imageDialog = page.locator('dialog[aria-label^="Image: Product catalog interface"]')
    await expect(imageDialog).toBeVisible()
    await expect(imageDialog.locator('img')).toHaveAttribute('alt', /Product catalog interface/)
    await page.keyboard.press('Escape')
    await expect(imageDialog).toBeHidden()
  })

  test('opens the mobile navigation, traps keyboard focus, and restores focus on close', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const openButton = page.getByRole('button', { name: 'Open navigation' })
    await openButton.click()
    const drawer = page.getByRole('dialog', { name: 'Workspace navigation' })
    await expect(drawer).toBeVisible()
    const closeButton = drawer.getByRole('button', { name: 'Close navigation' })
    await expect(closeButton).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(drawer.getByRole('link', { name: /AR Akshat Raj Personal workspace/ })).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await expect(closeButton).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(drawer).toHaveCount(0)
    await expect(openButton).toBeFocused()
  })
})

test.describe('responsive layouts', () => {
  for (const width of [320, 390, 768, 1440]) {
    test(`keeps representative pages within ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const route of responsiveRoutes) {
        await page.goto(route.path)
        await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible()
        const dimensions = await page.evaluate(() => ({
          document: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
        }))
        expect(dimensions.document, `${route.path} should not overflow horizontally at ${width}px`).toBeLessThanOrEqual(dimensions.viewport)

        if (route.path === '/projects') {
          const actionsFit = await page.locator('.library-project-actions a').evaluateAll((links) =>
            links.every((link) => {
              const bounds = link.getBoundingClientRect()
              return bounds.left >= 0 && bounds.right <= window.innerWidth + 1
            }),
          )
          expect(actionsFit).toBe(true)
        }
      }
      if (width <= 390) await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
    })
  }
})

test.describe('automated accessibility checks', () => {
  for (const route of [
    { path: '/', label: 'Overview' },
    { path: '/projects', label: 'Projects' },
    { path: '/projects/thinkbox', label: 'Representative case study' },
    { path: '/experience', label: 'Experience' },
    { path: '/about', label: 'About' },
  ]) {
    test(`${route.label} has no WCAG 2.1 A/AA axe violations`, async ({ page }) => {
      await page.goto(route.path)
      await expectNoAxeViolations(page)
    })
  }

  test('open command palette has no WCAG 2.1 A/AA axe violations', async ({ page }) => {
    await page.goto('/')
    await openPalette(page)
    await expectNoAxeViolations(page)
  })

  test('open image dialog has no WCAG 2.1 A/AA axe violations', async ({ page }) => {
    await page.goto('/experience')
    await page.locator('.client-preview .case-study-image-button').click()
    await expectNoAxeViolations(page)
  })

  test('open mobile navigation has no WCAG 2.1 A/AA axe violations', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Open navigation' }).click()
    await expectNoAxeViolations(page)
  })

  for (const theme of ['light', 'dark'] as const) {
    test(`${theme} appearance has no WCAG 2.1 A/AA axe violations`, async ({ page }) => {
      await page.goto('/')
      await page.getByRole('button', { name: theme === 'light' ? 'Use light theme' : 'Use dark theme' }).click()
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expectNoAxeViolations(page)
    })
  }
})

test.describe('Contact and appearance regressions', () => {
  test('reaches Contact from a short mobile drawer and closes it', async ({ page }) => {
    await page.setViewportSize({ width: 690, height: 360 })
    await page.goto('/about')
    await page.getByRole('button', { name: 'Open navigation' }).click()
    const drawer = page.getByRole('dialog', { name: 'Workspace navigation' })
    await drawer.getByRole('link', { name: 'Contact', exact: true }).click()
    await expect(page).toHaveURL(/\/about$/)
    await expect(drawer).toBeHidden()
    const contact = page.getByRole('dialog', { name: "Let's connect." })
    await expect(contact.getByRole('button', { name: 'Close contact' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(contact).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused()
  })

  test('preserves a directly loaded Contact anchor when opening the drawer', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/about#contact')
    const heading = page.locator('#contact-title')
    const link = page.locator('.sidebar').getByRole('link', { name: 'Contact', exact: true })

    await expect(heading).toBeInViewport()
    await page.reload()
    await expect(heading).toBeInViewport()
    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(heading).not.toBeInViewport()
    await link.click()
    await expect(page).toHaveURL(/\/about#contact$/)
    const contact = page.getByRole('dialog', { name: "Let's connect." })
    await expect(contact).toBeVisible()
    await contact.getByRole('button', { name: 'Close contact' }).click()
    await expect(link).toBeFocused()
    await expect(heading).not.toBeInViewport()

    const palette = await openPalette(page)
    await palette.locator('#command-option-action-contact').click()
    await expect(palette).toBeHidden()
    await expect(contact).toBeVisible()
    await expect(page).toHaveURL(/\/about#contact$/)
    await page.keyboard.press('Escape')
    await expect(contact).toBeHidden()
    await expect(heading).not.toBeInViewport()
  })

  test('keeps the workspace usable when appearance storage is denied', async ({ page }) => {
    const exceptions: string[] = []
    page.on('pageerror', (error) => exceptions.push(error.message))
    await page.addInitScript(() => {
      const deny = () => { throw new DOMException('Browser storage is unavailable', 'SecurityError') }
      Storage.prototype.getItem = deny
      Storage.prototype.setItem = deny
    })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.getByRole('button', { name: 'Use dark theme' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.getByRole('link', { name: 'Experience', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Experience', exact: true })).toBeVisible()
    expect(exceptions).toEqual([])
  })
})


test('locks background scrolling while the mobile drawer or palette is open', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/projects')
  const root = page.locator('html')

  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(root).toHaveCSS('overflow-y', 'hidden')
  await page.locator('.mobile-drawer .search-trigger').click()
  await expect(page.getByRole('dialog', { name: 'Search the workspace' })).toBeVisible()
  await expect(page.locator('.mobile-drawer')).toHaveCount(0)
  await expect(root).toHaveCSS('overflow-y', 'hidden')
  await page.keyboard.press('Escape')
  await expect(root).not.toHaveCSS('overflow-y', 'hidden')
  await expect(page.locator('.topbar-search')).toBeFocused()
})

test('keeps Contact reachable in the sidebar just above the mobile breakpoint', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.goto('/about')
  await page.locator('.sidebar').getByRole('link', { name: 'Contact', exact: true }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.getByRole('dialog', { name: "Let's connect." })).toBeVisible()
})

test.describe('final recruiter refinements', () => {
  test.use({ deviceScaleFactor: 1 })

  test('opens Experience and Contact from the Overview introduction', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const actions = page.locator('.intro-actions')
    await expect(actions.getByRole('link', { name: 'Explore projects' })).toBeInViewport()
    await actions.getByRole('link', { name: 'View experience' }).click()
    await expect(page).toHaveURL(/\/experience$/)
    await page.goto('/')
    await actions.getByRole('link', { name: 'Contact' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.getByRole('dialog', { name: "Let's connect." })).toBeVisible()
  })

  test('focuses the Experience education anchor and keeps its heading below the top bar', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.getByRole('link', { name: 'View education details' }).click()
    await expect(page).toHaveURL(/\/experience#education$/)
    const target = page.locator('#education')
    for (const reload of [false, true]) {
      if (reload) await page.reload()
      await expect(target).toBeFocused()
      await expect(target.getByRole('heading')).toBeInViewport()
      await expect.poll(async () => {
        const bar = await page.locator('.topbar').boundingBox()
        const heading = await target.getByRole('heading').boundingBox()
        return !!bar && !!heading && heading.y >= bar.y + bar.height
      }).toBe(true)
    }
  })

  const entries = [
    { name: 'HowITrain', id: 'freelance-developer' },
    { name: 'Persist Ventures', id: 'persist-ventures' },
    { name: 'Daira Edtech', id: 'daira-edtech' },
  ]

  for (const { name, id } of entries) {
    test(`opens and refocuses the ${name} experience entry from the palette`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/projects')
      const target = page.locator(`#${id}`)
      for (const repeated of [false, true]) {
        if (repeated) {
          await page.evaluate((atTop) => window.scrollTo(0, atTop ? 0 : document.documentElement.scrollHeight), id !== 'freelance-developer')
          await expect(target.getByRole('heading')).not.toBeInViewport()
        }
        const palette = await openPalette(page)
        await palette.getByRole('combobox').fill(name)
        await palette.getByRole('option', { name: new RegExp(name, 'i') }).first().click()
        await expect(palette).toBeHidden()
        await expect(page).toHaveURL(new RegExp(`/experience#${id}$`))
        await expect(target).toBeFocused()
        await expect(target.getByRole('heading')).toBeInViewport()
      }
      await page.reload()
      await expect(target).toBeFocused()
      await expect(target.getByRole('heading')).toBeInViewport()
      const palette = await openPalette(page)
      await palette.getByRole('combobox').fill('Experience')
      await palette.getByRole('option', { name: /^Experience Experience page/ }).click()
      await expect(page).toHaveURL(/\/experience$/)
    })
  }

  for (const route of routes.filter(({ path }) => path.startsWith('/projects/'))) {
    test(`opens the original cover on demand at ${route.path}`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      const requests: string[] = []
      page.on('request', (request) => requests.push(new URL(request.url()).pathname))
      await page.goto(route.path)
      const opener = page.locator('.case-study-cover').getByRole('button', { name: /Enlarge image/ })
      const responsive = opener.locator('img')
      const original = await responsive.getAttribute('src')
      expect(original).toBeTruthy()
      await expect.poll(() => responsive.evaluate((image: HTMLImageElement) =>
        image.complete && image.naturalWidth > 0 && image.currentSrc.endsWith('cover-480.webp'),
      )).toBe(true)
      expect(requests).not.toContain(original)
      await opener.focus()
      await page.keyboard.press('Enter')
      const dialog = page.getByRole('dialog', { name: /^Image:/ })
      await expect(dialog).toBeVisible()
      await expect(dialog.locator('img')).toHaveAttribute('src', original!)
      await expect.poll(() => dialog.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(480)
      expect(requests).toContain(original)
      await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden')
      await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
      await expect(opener).toBeFocused()
    })
  }

  test('allows full-size inspection and backdrop dismissal in a short viewport', async ({ page }) => {
    await page.setViewportSize({ width: 690, height: 350 })
    await page.goto('/projects/gridbricks')
    const opener = page.locator('.case-study-cover').getByRole('button', { name: /Enlarge image/ })
    await opener.click()
    const dialog = page.getByRole('dialog', { name: /^Image:/ })
    const toggle = dialog.getByRole('button', { name: 'Actual size' })
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    const viewport = dialog.getByRole('region', { name: 'Scrollable full-size image' })
    await expect.poll(() => viewport.evaluate((el) => el.scrollWidth > el.clientWidth && el.scrollHeight > el.clientHeight)).toBe(true)
    await expect(dialog.getByRole('button', { name: 'Close image' })).toBeInViewport()
    await page.mouse.click(3, 3)
    await expect(dialog).toBeHidden()
    await expect(opener).toBeFocused()
    await opener.click()
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await dialog.getByRole('button', { name: 'Close image' }).click()
    await expect(dialog).toBeHidden()
    await expect(opener).toBeFocused()
  })

  test('keeps mobile project controls compact and card clicks open a case study', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/projects')
    const card = page.locator('.library-project-main').first()
    await expect.poll(async () => (await card.boundingBox())?.y ?? Infinity).toBeLessThan(530)
    const filters = page.getByRole('group', { name: 'Filter by primary category' })
    await expect(filters.getByRole('button')).toHaveCount(8)
    await filters.getByRole('button', { name: /Data Engineering/ }).click()
    const search = page.getByRole('textbox', { name: 'Search projects' })
    await search.fill('gridbricks')
    await expect(page.locator('.library-project-row')).toHaveCount(1)
    await page.getByRole('button', { name: 'Clear search' }).click()
    await expect(search).toHaveValue('')
    await card.locator('img').click()
    await expect(page).toHaveURL(/\/projects\/gridbricks$/)
    await expect(page.getByRole('dialog', { name: /^Image:/ })).toHaveCount(0)
  })
})

