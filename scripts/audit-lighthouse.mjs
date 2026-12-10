import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { chromium } from '@playwright/test'

const args = process.argv.slice(2)
function option(name, fallback) {
  const index = args.indexOf(name)
  return index < 0 ? fallback : args[index + 1]
}

const outputDirectory = path.resolve(option('--outdir', '/tmp/portfolio-lighthouse'))
const baseUrl = option('--base-url', 'http://127.0.0.1:4173').replace(/\/$/, '')
const repetitions = Number(option('--primary-runs', '3'))
if (!Number.isInteger(repetitions) || repetitions < 1 || repetitions > 10) {
  throw new Error('--primary-runs must be an integer from 1 to 10.')
}

const routes = [
  { slug: 'overview', pathname: '/', primary: true },
  { slug: 'projects', pathname: '/projects', primary: true },
  { slug: 'memegif-studio', pathname: '/projects/memegif-studio', primary: true },
  { slug: 'uav-navigation', pathname: '/projects/learning-based-uav-navigation', primary: false },
  { slug: 'experience', pathname: '/experience', primary: false },
  { slug: 'about', pathname: '/about', primary: false },
]
const chromePath = option('--chrome-path', chromium.executablePath())
mkdirSync(outputDirectory, { recursive: true })

for (const route of routes) {
  for (const profile of ['mobile', 'desktop']) {
    const runs = route.primary ? repetitions : 1
    for (let run = 1; run <= runs; run += 1) {
      const outputPath = path.join(outputDirectory, `${route.slug}-${profile}-run${run}.json`)
      const lighthouseArgs = [
        'dlx', 'lighthouse@13.7.0', `${baseUrl}${route.pathname}`,
        `--chrome-path=${chromePath}`,
        '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage',
        ...(profile === 'desktop' ? ['--preset=desktop'] : []),
        '--only-categories=performance,accessibility,best-practices,seo',
        '--output=json', `--output-path=${outputPath}`, '--quiet',
      ]
      process.stdout.write(`Lighthouse ${route.pathname} · ${profile} · ${run}/${runs}\n`)
      execFileSync('pnpm', lighthouseArgs, { stdio: 'inherit' })
    }
  }
}
