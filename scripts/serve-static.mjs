import { createServer } from 'node:http'
import { access, readFile, realpath, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'out')
const host = '127.0.0.1'
const port = Number(process.env.PLAYWRIGHT_PORT ?? 4173)
const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.webp', 'image/webp'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2'],
])

if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error(`PLAYWRIGHT_PORT must be a valid TCP port; received ${process.env.PLAYWRIGHT_PORT}.`)
}

await access(root)
const canonicalRoot = await realpath(root)
// Apply the same pre-filesystem Flight rewrites as the Vercel deployment.
const { routes } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
const flightRoutes = routes.map((route) => ({ ...route, pattern: new RegExp(route.src) }))

function getExportedPath(url, request) {
  const route = flightRoutes.find(({ pattern, methods, has }) =>
    pattern.test(url.pathname) && methods.includes(request.method) &&
    has.every(({ type, key, value }) => type === 'query'
      ? url.searchParams.has(key)
      : request.headers[key] === value))

  return route ? url.pathname.replace(route.pattern, route.dest) : url.pathname
}

async function findExportedFile(requestPath) {
  let decodedPath
  try {
    decodedPath = decodeURIComponent(requestPath)
  } catch {
    return undefined
  }

  const normalizedPath = path.posix.normalize(`/${decodedPath.replaceAll('\\', '/')}`)
  const routeFile = path.resolve(root, `.${normalizedPath}`)
  const candidates = normalizedPath === '/'
    ? [path.join(root, 'index.html')]
    : [
        routeFile,
        ...(path.extname(routeFile) ? [] : [`${routeFile}.html`, path.join(routeFile, 'index.html')]),
      ]
  // Next can emit dotted segment requests as nested paths in the static export.
  const segment = /\/(__next\.[\w$@-]+)((?:\.[\w$@-]+)+)\.txt$/.exec(normalizedPath)
  if (segment) {
    const nestedPath = normalizedPath.slice(0, segment.index) + '/' + segment[1] + segment[2].replaceAll('.', '/') + '.txt'
    candidates.push(path.resolve(root, `.${nestedPath}`))
  }

  const rootPrefix = `${root}${path.sep}`

  for (const candidate of candidates) {
    if (candidate !== root && !candidate.startsWith(rootPrefix)) continue
    try {
      const canonicalCandidate = await realpath(candidate)
      if (canonicalCandidate !== canonicalRoot && !canonicalCandidate.startsWith(`${canonicalRoot}${path.sep}`)) continue
      if ((await stat(canonicalCandidate)).isFile()) return canonicalCandidate
    } catch {
      continue
    }
  }
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { allow: 'GET, HEAD' }).end()
    return
  }

  const requestUrl = new URL(request.url ?? '/', `http://${host}:${port}`)
  const filePath = await findExportedFile(getExportedPath(requestUrl, request))
  if (!filePath) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found')
    return
  }

  const headers = {
    'cache-control': 'no-store',
    'content-type': contentTypes.get(path.extname(filePath)) ?? 'application/octet-stream',
  }
  response.writeHead(200, headers)
  if (request.method === 'HEAD') {
    response.end()
    return
  }

  const { createReadStream } = await import('node:fs')
  createReadStream(filePath).pipe(response)
})

server.listen(port, host, () => {
  process.stdout.write(`Serving static export from ${root} at http://${host}:${port}\n`)
})
