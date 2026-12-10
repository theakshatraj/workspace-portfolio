import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { projectInventory, projects } from '../lib/portfolio-data.ts'
import { createSiteConfiguration, buildSiteUrl } from '../lib/site-config.ts'
import { navigation, owner } from '../lib/workspace-data.ts'
import { responsiveWebpSrcSet } from '../lib/responsive-images.ts'

const exportRoot = path.join(process.cwd(), 'out')
const siteConfig = createSiteConfiguration({
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  siteIndexable: process.env.SITE_INDEXABLE,
  vercelEnv: process.env.VERCEL_ENV,
})
const routes = [
  ...navigation.map(({ href }) => href),
  ...projectInventory.map(({ slug }) => `/projects/${slug}`),
]

function routeFile(route) {
  return path.join(exportRoot, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key.toLowerCase(), value]))
}

function metaContent(html, key, value) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag))
  return tags.find((tag) => tag[key] === value)?.content
}

function canonicalHref(html) {
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag))
  return links.find((tag) => tag.rel === 'canonical')?.href
}

function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(([, value]) => {
      const parsed = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : [parsed]
    })
}

test('the production export contains unique metadata for all thirteen content routes', () => {
  assert.equal(routes.length, 13)
  const pages = routes.map((route) => {
    const file = routeFile(route)
    assert.ok(existsSync(file), `export exists for ${route}`)
    const html = readFileSync(file, 'utf8')
    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]
    const description = metaContent(html, 'name', 'description')
    assert.ok(title, `${route} has a title`)
    assert.ok(description?.trim(), `${route} has a description`)
    assert.ok(metaContent(html, 'property', 'og:title'), `${route} has an Open Graph title`)
    assert.ok(metaContent(html, 'property', 'og:description'), `${route} has an Open Graph description`)
    assert.ok(metaContent(html, 'name', 'twitter:card'), `${route} has a social card type`)
    assert.doesNotMatch(html, /localhost|127\.0\.0\.1|\.example\.test|replace-me|your-domain/i, `${route} contains no placeholder host`)
    return { route, html, title, description }
  })

  assert.equal(new Set(pages.map(({ title }) => title)).size, 13, 'every route title is unique')
  assert.equal(new Set(pages.map(({ description }) => description)).size, 13, 'every route description is unique')

  for (const { route, html } of pages) {
    if (siteConfig.origin) {
      assert.equal(canonicalHref(html), buildSiteUrl(route), `${route} uses its configured canonical`)
    } else {
      assert.equal(canonicalHref(html), undefined, `${route} omits canonical URLs until an origin is configured`)
    }
    const robots = metaContent(html, 'name', 'robots')
    assert.ok(robots, `${route} declares a robots policy`)
    assert.match(robots, siteConfig.indexable ? /(?:^|,)\s*index(?:,|$)/ : /(?:^|,)\s*noindex(?:,|$)/)

  }

  const errorHtml = readFileSync(path.join(exportRoot, '404.html'), 'utf8')
  assert.match(metaContent(errorHtml, 'name', 'robots') ?? '', /noindex/)
})

test('the Projects and case-study exports preload only their own responsive hero image', () => {
  const routesWithPagePreloads = ['/projects', '/', '/projects/memegif-studio']
  const preloadImages = new Map(routesWithPagePreloads.map((route) => {
    const html = readFileSync(routeFile(route), 'utf8')
    const images = [...html.matchAll(/<link\b[^>]*>/g)]
      .map(([tag]) => attributes(tag))
      .filter((tag) => tag.rel === 'preload' && tag.as === 'image')
    return [route, images]
  }))

  const projectsPreload = preloadImages.get('/projects')
  assert.equal(projectsPreload?.length, 1)
  assert.equal(projectsPreload?.[0].imagesrcset, responsiveWebpSrcSet(projects[0].thumbnail, projects[0].thumbnailWidth))
  assert.ok(projectsPreload?.[0].imagesrcset.includes(`${projects[0].thumbnail} ${projects[0].thumbnailWidth}w`))
  assert.equal(projectsPreload?.[0].fetchpriority, 'high')
  assert.ok(projectsPreload?.[0].imagesizes)
  const projectHtml = readFileSync(routeFile('/projects'), 'utf8')
  const projectImages = [...projectHtml.matchAll(/<img\b[^>]*>/g)].map(([tag]) => attributes(tag))
  assert.equal(projectImages.length, projectInventory.length)
  const firstProjectImage = projectImages.find(({ src }) => src === projects[0].thumbnail)
  assert.ok(firstProjectImage, 'first Projects thumbnail is present in initial HTML')
  assert.ok(firstProjectImage.srcset.includes(`${projects[0].thumbnail} ${projects[0].thumbnailWidth}w`))
  assert.equal(firstProjectImage.fetchpriority, 'high')
  assert.equal(firstProjectImage.loading, 'eager')
  assert.deepEqual(preloadImages.get('/'), [])

  const memeGif = projectInventory.find(({ slug }) => slug === 'memegif-studio')
  const caseStudyPreload = preloadImages.get('/projects/memegif-studio')
  assert.equal(caseStudyPreload?.length, 1)
  assert.equal(caseStudyPreload?.[0].imagesrcset, responsiveWebpSrcSet(memeGif.thumbnail, memeGif.thumbnailWidth))
  assert.ok(caseStudyPreload?.[0].imagesrcset.includes(`${memeGif.thumbnail} ${memeGif.thumbnailWidth}w`))
  assert.ok(!caseStudyPreload?.some(({ imagesrcset }) => imagesrcset.includes(projects[0].thumbnail)))
})

test('the static export references existing non-upscaled responsive cover derivatives', () => {
  for (const project of projectInventory) {
    const candidates = responsiveWebpSrcSet(project.thumbnail, project.thumbnailWidth).split(',').map((candidate) => {
      const [url, descriptor] = candidate.trim().split(/\s+/)
      const candidatePath = path.join(process.cwd(), 'public', url.replace(/^\//, ''))
      assert.ok(existsSync(candidatePath), `${url} resolves to an asset`)
      return Number.parseInt(descriptor, 10)
    })
    assert.ok(candidates.every((width) => width <= project.thumbnailWidth), `${project.slug} does not upscale candidates`)
  }

  const memeGif = projectInventory.find(({ slug }) => slug === 'memegif-studio')
  const caseStudyHtml = readFileSync(routeFile('/projects/memegif-studio'), 'utf8')
  const images = [...caseStudyHtml.matchAll(/<img\b[^>]*>/g)].map(([tag]) => attributes(tag))
  const cover = images.find(({ src }) => src === memeGif.thumbnail)
  assert.ok(cover, 'case-study hero retains the approved full-resolution source')
  assert.ok(cover?.srcset.includes(`${memeGif.thumbnail} ${memeGif.thumbnailWidth}w`))
  assert.ok(cover.sizes, 'case-study hero declares layout sizes')
})

test('indexable release output uses absolute social-image and structured-data URLs', () => {
  if (!siteConfig.indexable || !siteConfig.origin) return

  function expectFixtureUrl(value, context) {
    const url = new URL(value)
    assert.equal(url.protocol, 'https:', `${context} uses HTTPS`)
    assert.equal(url.origin, siteConfig.origin.origin, `${context} uses the isolated release fixture origin`)
  }

  for (const route of routes) {
    const html = readFileSync(routeFile(route), 'utf8')
    expectFixtureUrl(metaContent(html, 'property', 'og:image'), `${route} Open Graph image`)
    expectFixtureUrl(metaContent(html, 'name', 'twitter:image'), `${route} Twitter image`)

    for (const entry of jsonLd(html)) {
      for (const key of ['url', 'image']) {
        if (typeof entry[key] === 'string') expectFixtureUrl(entry[key], `${route} JSON-LD ${key}`)
      }
      for (const item of entry.itemListElement ?? []) {
        if (typeof item.item === 'string') expectFixtureUrl(item.item, `${route} JSON-LD breadcrumb`)
      }
    }
  }
})

test('robots and sitemap exports follow the independent indexing and origin policy', () => {
  const robots = readFileSync(path.join(exportRoot, 'robots.txt'), 'utf8')
  const sitemapPath = path.join(exportRoot, 'sitemap.xml')
  assert.ok(existsSync(sitemapPath), 'the static sitemap route is emitted')
  const sitemap = readFileSync(sitemapPath, 'utf8')
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url)

  if (siteConfig.indexable && siteConfig.origin) {
    assert.ok(robots.includes('Allow: /'))
    assert.ok(robots.includes(`${buildSiteUrl('/sitemap.xml')}`))
    assert.equal(sitemapUrls.length, 13)
    assert.equal(new Set(sitemapUrls).size, 13)
    assert.deepEqual(new Set(sitemapUrls), new Set(routes.map((route) => buildSiteUrl(route))))
    assert.ok(sitemapUrls.every((url) => !url.includes('?')))
    assert.doesNotMatch(sitemap, /localhost|127\.0\.0\.1|\.example\.test/i)
  } else {
    assert.ok(robots.includes('Disallow: /'))
    assert.doesNotMatch(robots, /Sitemap:/i)
    assert.deepEqual(sitemapUrls, [])
  }
})

test('JSON-LD is valid, owner-consistent, and excludes contact details', () => {
  const overview = jsonLd(readFileSync(routeFile('/'), 'utf8'))
  const person = overview.find((entry) => entry['@type'] === 'Person')
  assert.ok(person)
  assert.equal(person.name, owner.name)
  assert.deepEqual(person.sameAs, [owner.github, owner.linkedin])
  assert.equal('email' in person, false)
  assert.equal('telephone' in person, false)
  assert.equal('worksFor' in person, false)
  assert.equal(overview.some((entry) => entry['@type'] === 'WebSite'), Boolean(siteConfig.origin))

  if (siteConfig.origin) {
    const caseStudy = jsonLd(readFileSync(routeFile('/projects/learning-based-uav-navigation'), 'utf8'))
    const work = caseStudy.find((entry) => entry['@type'] === 'CreativeWork')
    const breadcrumbs = caseStudy.find((entry) => entry['@type'] === 'BreadcrumbList')
    assert.ok(work)
    assert.equal(work.name, 'Learning-Based UAV Navigation')
    assert.equal('author' in work, false, 'collaborative research is not represented as individually authored')
    assert.ok(work.url.startsWith(siteConfig.origin.origin))
    assert.equal(breadcrumbs.itemListElement.length, 3)
    assert.deepEqual(breadcrumbs.itemListElement.map(({ name }) => name), ['Overview', 'Projects', 'Learning-Based UAV Navigation'])
  } else {
    assert.ok(projectInventory.every((project) => jsonLd(readFileSync(routeFile(`/projects/${project.slug}`), 'utf8')).length === 0))
  }
})

test('site icons use the portfolio mark in referenced light and dark assets', () => {
  const publicRoot = path.join(process.cwd(), 'public')
  const exportedHome = readFileSync(routeFile('/'), 'utf8')
  const iconSvg = readFileSync(path.join(publicRoot, 'icon.svg'), 'utf8')
  assert.match(iconSvg, />AR<\/text>/)
  assert.doesNotMatch(iconSvg, /Vercel|v0/i)
  assert.ok(exportedHome.includes('/icon.svg'))
  assert.ok(exportedHome.includes('/apple-icon.png'))

  for (const icon of [
    { file: 'apple-icon.png', size: 180 },
    { file: 'icon-light-32x32.png', size: 32 },
    { file: 'icon-dark-32x32.png', size: 32 },
  ]) {
    const publicPath = path.join(publicRoot, icon.file)
    const exportedPath = path.join(exportRoot, icon.file)
    assert.ok(existsSync(publicPath), `${icon.file} exists in public assets`)
    assert.ok(existsSync(exportedPath), `${icon.file} is copied into the static export`)
    const png = readFileSync(publicPath)
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${icon.file} is a PNG`)
    assert.equal(png.readUInt32BE(16), icon.size, `${icon.file} width`)
    assert.equal(png.readUInt32BE(20), icon.size, `${icon.file} height`)
  }
})

test('all ten generated social images are valid 1200 by 630 PNG files', () => {
  const imagePaths = [
    '/og/default.png',
    ...projectInventory.map(({ slug }) => `/og/projects/${slug}.png`),
  ]

  assert.equal(imagePaths.length, 10)
  for (const imagePath of imagePaths) {
    const image = path.join(process.cwd(), 'public', imagePath.slice(1))
    assert.ok(existsSync(image), `${imagePath} exists`)
    const png = readFileSync(image)
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${imagePath} is a PNG`)
    assert.equal(png.readUInt32BE(16), 1200, `${imagePath} width`)
    assert.equal(png.readUInt32BE(20), 630, `${imagePath} height`)
    assert.ok(png.length < 1_500_000, `${imagePath} remains reasonably sized`)
  }
})
