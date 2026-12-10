import { mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { caseStudyContent } from '../lib/case-study-content.ts'
import { projectInventory } from '../lib/portfolio-data.ts'
import { owner } from '../lib/workspace-data.ts'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputDirectory = path.join(root, 'public', 'og')
const projectOutputDirectory = path.join(outputDirectory, 'projects')
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]))

mkdirSync(projectOutputDirectory, { recursive: true })

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })

const styles = `
  * { box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; margin: 0; }
  body { background: #f7f5ef; color: #292824; font-family: Geist, Arial, sans-serif; }
  .card { width: 1200px; height: 630px; padding: 48px 64px 36px; display: flex; flex-direction: column; background: #f7f5ef; }
  .top, .bottom { display: flex; align-items: center; justify-content: space-between; }
  .top { border-bottom: 1px solid #dcd7cd; padding-bottom: 18px; font-size: 16px; font-weight: 650; letter-spacing: .08em; }
  .eyebrow { color: #b45537; font-size: 13px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; }
  .main { display: flex; flex: 1; align-items: center; gap: 48px; min-height: 0; padding: 20px 0; }
  .copy { width: 470px; flex: 0 0 470px; }
  .copy h1 { margin: 14px 0 16px; font-size: 48px; line-height: 1.05; letter-spacing: -.055em; font-weight: 680; text-wrap: balance; }
  .role { margin: 0 0 14px; font-size: 24px; line-height: 1.35; font-weight: 550; }
  .summary { margin: 0; color: #292824; font-size: 19px; line-height: 1.5; }
  .topics { display: flex; flex-wrap: wrap; gap: 10px 18px; margin-top: 24px; color: #292824; font-size: 14px; line-height: 1.5; }
  .topics span + span::before { content: '·'; color: #b45537; margin-right: 18px; }
  .screenshot { display: flex; flex: 1; align-items: center; justify-content: center; min-width: 0; height: 344px; overflow: hidden; background: #fff; border: 1px solid #dcd7cd; padding: 10px; }
  .screenshot img { display: block; max-width: 100%; max-height: 100%; object-fit: contain; }
  .bottom { border-top: 1px solid #dcd7cd; padding-top: 15px; font-size: 12px; line-height: 1.4; letter-spacing: .04em; }
  .bottom .accent { color: #b45537; font-weight: 650; }
  .default-card .copy { width: 650px; flex-basis: 650px; }
  .default-card .copy h1 { margin-top: 18px; font-size: 78px; }
  .default-card .main { gap: 58px; }
  .default-card .topics { display: grid; gap: 9px; margin: 0 0 0 auto; padding-left: 28px; border-left: 1px solid #dcd7cd; min-width: 280px; }
  .default-card .topics span + span::before { content: ''; margin: 0; }
  .default-card .summary { max-width: 560px; }
  .project-card .copy h1 { font-size: 44px; }
  .project-card .screenshot { height: 348px; }
`

function documentTemplate({ label, title, eyebrow, summary, imageData, defaultCard = false }) {
  const imageMarkup = imageData
    ? `<div class="screenshot"><img src="${imageData}" alt=""></div>`
    : `<div class="topics"><span>Applied AI</span><span>Backend systems</span><span>Product development</span></div>`
  const cardClass = defaultCard ? 'card default-card' : 'card project-card'
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${styles}</style></head><body><article class="${cardClass}"><header class="top"><span>AKSHAT RAJ</span><span class="eyebrow">${escapeHtml(label)}</span></header><main class="main"><section class="copy"><p class="eyebrow">${escapeHtml(eyebrow)}</p><h1>${escapeHtml(title)}</h1>${defaultCard ? `<p class="role">Software Engineer</p>` : ''}<p class="summary">${escapeHtml(summary)}</p></section>${imageMarkup}</main><footer class="bottom"><span class="accent">PERSONAL WORKSPACE</span><span>${defaultCard ? 'FULL-STACK · BACKEND · APPLIED AI' : 'CASE STUDY · PROJECTS'}</span></footer></article></body></html>`
}

async function render(outputPath, markup) {
  await page.setContent(markup, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: outputPath, type: 'png' })
}

await render(
  path.join(outputDirectory, 'default.png'),
  documentTemplate({
    label: 'Personal Workspace',
    title: owner.name,
    eyebrow: owner.role,
    summary: owner.introduction,
    defaultCard: true,
  }),
)

for (const project of projectInventory) {
  const content = caseStudyContent[project.caseStudyKey]
  if (content.approvalStatus !== project.caseStudyApprovalStatus) continue
  const sourcePath = path.join(root, 'public', project.thumbnail.slice(1))
  const source = readFileSync(sourcePath)
  const mediaType = project.thumbnail.endsWith('.webp') ? 'image/webp' : 'image/png'
  const imageData = `data:${mediaType};base64,${source.toString('base64')}`
  await render(
    path.join(projectOutputDirectory, `${project.slug}.png`),
    documentTemplate({
      label: 'Projects',
      title: content.title,
      eyebrow: project.primaryCategory,
      summary: content.summary,
      imageData,
    }),
  )
}

const iconSvg = readFileSync(path.join(root, 'public', 'icon.svg'), 'utf8')

async function renderIcon(outputPath, size, colorScheme) {
  const themedSvg = colorScheme === 'dark'
    ? iconSvg.replace('#FCFCFA', '#121211').replace('#1A1A18', '#EDEDE8').replace('#A8430F', '#F08A55')
    : iconSvg
  const iconData = `data:image/svg+xml;base64,${Buffer.from(themedSvg).toString('base64')}`
  await page.setViewportSize({ width: size, height: size })
  await page.emulateMedia({ colorScheme })
  await page.setContent(`<!doctype html><html><head><style>html,body{width:${size}px;height:${size}px;margin:0}img{display:block;width:100%;height:100%}</style></head><body><img src="${iconData}" alt=""></body></html>`, { waitUntil: 'load' })
  await page.screenshot({ path: outputPath, type: 'png' })
}

await renderIcon(path.join(root, 'public', 'apple-icon.png'), 180, 'light')
await renderIcon(path.join(root, 'public', 'icon-light-32x32.png'), 32, 'light')
await renderIcon(path.join(root, 'public', 'icon-dark-32x32.png'), 32, 'dark')

await browser.close()
process.stdout.write(`Generated matching site icons, one portfolio card, and ${projectInventory.length} project cards.\n`)
