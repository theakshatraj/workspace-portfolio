import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { owner } from '../../lib/workspace-data'
import { caseStudyHref, projectInventory } from '../../lib/portfolio-data'

const sidebarContact = (page: Page) => page.locator('.sidebar').getByRole('link', { name: 'Contact', exact: true })
const contactDialog = (page: Page) => page.getByRole('dialog', { name: "Let's connect." })

test('opens Contact on every content route without navigating', async ({ page }) => {
  for (const path of ['/', '/about', '/experience', '/projects', ...projectInventory.map(caseStudyHref)]) {
    await page.goto(path!)
    const url = page.url()
    const opener = sidebarContact(page)
    await expect(opener).toHaveAttribute('href', '/about#contact')
    await opener.click()
    const dialog = contactDialog(page)
    await expect(dialog.getByRole('button', { name: 'Close contact' })).toBeFocused()
    await expect(page).toHaveURL(url)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(opener).toBeFocused()
  }
})

test('preserves the case study reading position and hands off from the palette', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/projects/thinkbox')
  await page.mouse.move(900, 500)
  await page.mouse.wheel(0, 640)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(400)
  const readingPosition = await page.evaluate(() => window.scrollY)
  await sidebarContact(page).click()
  const dialog = contactDialog(page)
  const root = page.locator('html')
  await expect(root).toHaveCSS('overflow-y', 'hidden')
  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('button', { name: 'Copy email address' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(dialog.getByRole('button', { name: 'Close contact' })).toBeFocused()
  await page.mouse.move(100, 500)
  await page.mouse.wheel(0, 570)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(readingPosition)
  await page.mouse.click(100, 300)
  await expect(dialog).toBeHidden()
  await expect(root).not.toHaveCSS('overflow-y', 'hidden')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(readingPosition)

  const search = page.locator('.sidebar .search-trigger')
  await search.click()
  const palette = page.getByRole('dialog', { name: 'Search the workspace' })
  await palette.getByRole('combobox').fill('contact')
  await palette.getByRole('combobox').press('Enter')
  await expect(palette).toBeHidden()
  await expect(dialog).toBeVisible()
  await expect(page.locator('dialog[open], .mobile-drawer')).toHaveCount(1)
  await dialog.getByRole('button', { name: 'Close contact' }).click()
  await expect(search).toBeFocused()
  await page.keyboard.press('Control+k')
  await expect(palette.getByRole('combobox')).toBeFocused()
  await page.keyboard.press('Escape')
  await page.locator('.sidebar').getByRole('link', { name: 'Experience', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Experience', exact: true })).toBeVisible()
})

test('restores focus after a case study image preview or a mobile handoff', async ({ page }) => {
  await page.goto('/projects/gridbricks')
  const image = page.locator('.cover-image-button')
  await image.click()
  const preview = page.getByRole('dialog', { name: /^Image:/ })
  await expect(preview).toBeVisible()
  await page.keyboard.press('Control+k')
  await expect(page.locator('dialog[open]')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(image).toBeFocused()
  await sidebarContact(page).click()
  const dialog = contactDialog(page)
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Close contact' }).click()
  await expect(sidebarContact(page)).toBeFocused()

  await page.setViewportSize({ width: 390, height: 500 })
  const menu = page.getByRole('button', { name: 'Open navigation' })
  await menu.click()
  const drawer = page.getByRole('dialog', { name: 'Workspace navigation' })
  await drawer.getByRole('link', { name: 'Contact', exact: true }).click()
  await expect(drawer).toBeHidden()
  await expect(dialog).toBeVisible()
  await expect(page.locator('dialog[open], .mobile-drawer')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
})

test('keeps canonical destinations, clipboard fallback and temporary composer data', async ({ page, context, browserName }) => {
  if (browserName !== 'chromium') test.skip()
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const outbound: string[] = []
  page.on('request', (request) => outbound.push(request.url() + (request.postData() ?? '')))

  await page.goto('/')
  await sidebarContact(page).click()
  const dialog = contactDialog(page)
  const copyEmail = dialog.getByRole('button', { name: 'Copy email address' })
  const emailStatus = dialog.locator('.contact-email').getByRole('status')
  const draftStatus = dialog.locator('.contact-composer').getByRole('status')
  const disclosure = dialog.getByRole('button', { name: 'Start a conversation' })
  const message = dialog.getByRole('textbox', { name: 'Message', exact: true })
  await expect(dialog.getByText(owner.contact, { exact: true })).toBeVisible()
  const sendEmail = dialog.getByRole('button', { name: 'Send an email' })
  await sendEmail.click()
  await expect(dialog.getByRole('link', { name: 'Default email application' })).toHaveAttribute('href', `mailto:${owner.contact}`)
  await page.keyboard.press('Escape')
  await expect(sendEmail).toBeFocused()
  for (const [label, href] of [['LinkedIn', owner.linkedin], ['GitHub', owner.github]]) {
    const link = dialog.getByRole('link', { name: new RegExp(label) })
    await expect(link).toHaveAttribute('href', href)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
  await copyEmail.click()
  await expect(emailStatus).toHaveText('Email address copied.')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(owner.contact)
  await expect(disclosure).toHaveAttribute('aria-expanded', 'false')
  await disclosure.click()
  const continueEmail = dialog.getByRole('button', { name: 'Continue to email' })
  await expect(continueEmail).toBeDisabled()
  await message.fill('   ')
  await expect(dialog.getByRole('button', { name: 'Copy draft' })).toBeDisabled()
  await dialog.getByLabel("What's on your mind?").selectOption('Collaboration')
  await dialog.getByRole('textbox', { name: 'Your name (optional)' }).fill('Jo')
  const privateText = 'ContactPrivacySample + é\nHello & goodbye?'
  await message.fill(privateText)
  await message.press('Control+k')
  await expect(message).toBeFocused()
  await continueEmail.click()
  const mailto = await dialog.getByRole('link', { name: 'Default email application' }).getAttribute('href')
  const url = new URL(mailto!)
  expect(url.pathname).toBe(owner.contact)
  expect(url.searchParams.get('subject')).toBe('Collaboration')
  expect(url.searchParams.get('body')).toBe('Hi Akshat,\r\n\r\nContactPrivacySample + é\r\nHello & goodbye?\r\n\r\nBest,\r\nJo')
  await dialog.getByRole('button', { name: 'Copy draft' }).click()
  await expect(dialog.getByRole('group', { name: 'Email options' })).toBeHidden()
  await expect(draftStatus).toHaveText('Email draft copied.')
  const copiedDraft = await page.evaluate(() => navigator.clipboard.readText())
  expect(copiedDraft.replaceAll('\r\n', '\n')).toBe(`Subject: Collaboration\n\nHi Akshat,\n\n${privateText}\n\nBest,\nJo`)

  await disclosure.click()
  await expect(message).toBeHidden()
  await disclosure.click()
  await dialog.getByRole('button', { name: 'Close contact' }).click()
  await sidebarContact(page).click()
  await expect(message).toHaveValue(privateText)
  const longDraft = 'é & '.repeat(480) + 'End'
  await message.fill(longDraft)
  await continueEmail.click()
  await expect(dialog.getByRole('button', { name: 'Default email application' })).toBeDisabled()
  await expect(dialog.getByRole('button', { name: 'Open in Gmail' })).toBeDisabled()
  await expect(dialog.getByRole('button', { name: 'Open in Outlook' })).toBeDisabled()
  await expect(dialog.getByText(/too long for some email links/)).toBeVisible()
  await dialog.getByRole('button', { name: 'Copy email draft' }).click()
  await expect(draftStatus).toHaveText('Email draft copied.')
  expect((await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r\n', '\n')).toBe(`Subject: Collaboration\n\nHi Akshat,\n\n${longDraft}\n\nBest,\nJo`)
  await expect(dialog.getByRole('button', { name: 'Copy draft' })).toBeEnabled()
  await dialog.getByRole('button', { name: 'Clear draft' }).click()
  await expect(message).toHaveValue('')
  await message.fill(privateText)
  await page.evaluate(() => Object.defineProperty(navigator.clipboard, 'writeText', {
    value: () => Promise.reject(new DOMException('Denied', 'NotAllowedError')),
  }))
  await copyEmail.click()
  await expect(emailStatus).toContainText('Could not copy the email address.')
  await dialog.getByRole('button', { name: 'Copy draft' }).click()
  await expect(draftStatus).toContainText('Could not copy the draft.')
  await page.reload()
  await sidebarContact(page).click()
  await disclosure.click()
  await expect(message).toHaveValue('')
  expect(outbound.every((request) => !request.includes('ContactPrivacySample'))).toBe(true)
})

test('opens each web provider from both actions with isolated new tabs', async ({ page, context }) => {
  // Keep automated fixtures at the provider boundary without starting a signed-in compose session.
  await context.route(/https:\/\/(mail\.google\.com|outlook\.live\.com)\//, (route) => route.fulfill({ body: 'Compose destination intercepted for verification' }))
  await page.goto('/experience')
  await sidebarContact(page).click()
  const dialog = contactDialog(page)
  const mailOptions = dialog.getByRole('group', { name: 'Email options' })
  const openWebProviders = async (triggerName: string, draft?: { subject: string; body: string }) => {
    for (const [label, origin, path] of [
      ['Open in Gmail', 'https://mail.google.com', '/mail/'],
      ['Open in Outlook', 'https://outlook.live.com', '/mail/0/deeplink/compose'],
    ]) {
      if (!await mailOptions.isVisible()) await dialog.getByRole('button', { name: triggerName }).click()
      const [popup] = await Promise.all([page.waitForEvent('popup'), mailOptions.getByRole('link', { name: new RegExp(label) }).click()])
      try {
        await expect(popup).toHaveURL(new RegExp(origin))
        const location = new URL(popup.url())
        expect([location.origin, location.pathname]).toEqual([origin, path])
        const gmail = label === 'Open in Gmail'
        expect(Object.fromEntries(location.searchParams)).toEqual({
          ...(gmail && { view: 'cm', fs: '1' }), to: owner.contact,
          ...(draft && { [gmail ? 'su' : 'subject']: draft.subject, body: draft.body }),
        })
        expect(await popup.evaluate(() => window.opener === null)).toBe(true)
      } finally {
        await popup.close()
      }
      await expect(page).toHaveURL(/\/experience$/)
    }
  }
  await openWebProviders('Send an email')
  await dialog.getByRole('button', { name: 'Start a conversation' }).click()
  await dialog.getByRole('textbox', { name: 'Message', exact: true }).fill('A + B & é?\nSecond line #2.')
  await openWebProviders('Continue to email', {
    subject: 'Job opportunity',
    body: 'Hi Akshat,\r\n\r\nA + B & é?\r\nSecond line #2.',
  })
  await dialog.getByRole('button', { name: 'Close contact' }).click()
  await expect(sidebarContact(page)).toBeFocused()
})

test('requests the default email protocol from a visible draft option', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Uses Chromium navigation instrumentation')
  const session = await context.newCDPSession(page)
  await session.send('Page.enable')
  await page.goto('/experience')
  await sidebarContact(page).click()
  const dialog = contactDialog(page)
  await dialog.getByRole('button', { name: 'Start a conversation' }).click()
  await dialog.getByRole('textbox', { name: 'Message', exact: true }).fill('One + two\nThird & fourth.')
  await dialog.getByRole('button', { name: 'Continue to email' }).click()
  const navigation = new Promise<string>((resolve) => {
    session.on('Page.frameRequestedNavigation', ({ url, reason }) => {
      if (reason === 'anchorClick' && url.startsWith('mailto:')) resolve(url)
    })
  })
  await dialog.getByRole('link', { name: 'Default email application' }).click()
  const location = new URL(await navigation)
  expect(location.pathname).toBe(owner.contact)
  expect(location.searchParams.get('subject')).toBe('Job opportunity')
  expect(location.searchParams.get('body')).toBe('Hi Akshat,\r\n\r\nOne + two\r\nThird & fourth.')
  await expect(page).toHaveURL(/\/experience$/)
})

test('supports keyboard focus and dismisses the chooser before the drawer', async ({ page, browserName }) => {
  await page.goto('/')
  await sidebarContact(page).click()
  const dialog = contactDialog(page)
  const send = dialog.getByRole('button', { name: 'Send an email' })
  await send.press('Enter')
  const options = dialog.getByRole('group', { name: 'Email options' })
  await expect(options).toBeVisible()
  if (browserName === 'chromium') {
    await page.keyboard.press('Tab')
    await expect(options.getByRole('link', { name: /Open in Gmail/ })).toBeFocused()
  }
  await page.keyboard.press('Escape')
  await expect(options).toBeHidden()
  await expect(send).toBeFocused()
  await send.click()
  await dialog.getByRole('heading', { name: "Let's connect." }).click()
  await expect(options).toBeHidden()
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(sidebarContact(page)).toBeFocused()
})

test('keeps the About contact fallback usable with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  try {
    const page = await context.newPage()
    await page.goto('/')
    await page.locator('.intro-contact').click()
    await expect(page).toHaveURL(/\/about#contact$/)
    await expect(page.locator('#contact-title')).toBeInViewport()
    await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute('href', `mailto:${owner.contact}`)
  } finally {
    await context.close()
  }
})

for (const width of [320, 375, 390, 430, 768, 690]) {
  test(`fits the contact sheet and composer at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 690 ? 360 : 640 })
    await page.goto('/')
    await page.locator('.intro-contact').click()
    const dialog = contactDialog(page)
    await dialog.getByRole('button', { name: 'Start a conversation' }).click()
    await dialog.getByRole('textbox', { name: 'Message', exact: true }).fill('Test draft')
    await dialog.getByRole('button', { name: 'Continue to email' }).click()
    const option = dialog.getByRole('button', { name: 'Copy email draft' })
    await option.scrollIntoViewIfNeeded()
    await expect(option).toBeInViewport({ ratio: 1 })
    await option.press('Escape')
    const copy = dialog.getByRole('button', { name: 'Copy draft' })
    await copy.scrollIntoViewIfNeeded()
    await expect(copy).toBeInViewport()
    await expect(dialog.getByRole('button', { name: 'Close contact' })).toBeInViewport()
    expect(await dialog.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true)
    await expect(dialog.getByText('to close', { exact: false })).toBeHidden()
  })
}

for (const theme of ['light', 'dark', 'system'] as const) {
  test(`has no axe violations in the expanded drawer in ${theme} appearance`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await page.getByRole('button', { name: `Use ${theme} theme` }).click()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    await sidebarContact(page).click()
    const dialog = contactDialog(page)
    await dialog.getByRole('button', { name: 'Start a conversation' }).click()
    await dialog.getByRole('textbox', { name: 'Message', exact: true }).fill('Theme check')
    await dialog.getByRole('button', { name: 'Continue to email' }).click()
    await expect(dialog.getByRole('group', { name: 'Email options' })).toBeVisible()
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(violations.map(({ id, nodes }) => [id, ...nodes.map(({ target }) => target)])).toEqual([])
  })
}
