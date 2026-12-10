import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer, request as httpRequest } from 'node:http'
import { once } from 'node:events'
import { mkdtemp, realpath, rm, symlink, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { after, before, test } from 'node:test'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputRoot = path.join(projectRoot, 'out')
const serverScript = path.join(projectRoot, 'scripts', 'serve-static.mjs')
let serverProcess
let port
let outsideDirectory
let outsideLink

function getFreePort() {
  return new Promise((resolve, reject) => {
    const socket = createServer()
    socket.once('error', reject)
    socket.listen(0, '127.0.0.1', () => {
      const address = socket.address()
      if (!address || typeof address === 'string') {
        socket.close()
        reject(new Error('Could not reserve a local test port.'))
        return
      }
      socket.close((error) => error ? reject(error) : resolve(address.port))
    })
  })
}

function request(method, requestPath, headers) {
  return new Promise((resolve, reject) => {
    const outgoing = httpRequest({ host: '127.0.0.1', port, method, path: requestPath, headers }, (response) => {
      const chunks = []
      response.on('data', (chunk) => chunks.push(chunk))
      response.on('end', () => resolve({
        status: response.statusCode,
        headers: response.headers,
        body: Buffer.concat(chunks),
      }))
    })
    outgoing.once('error', reject)
    outgoing.end()
  })
}

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await request('GET', '/')
      if (response.status === 200) return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 25))
    }
  }
  throw new Error('Static export server did not become available.')
}

before(async () => {
  await realpath(path.join(outputRoot, 'index.html'))
  port = await getFreePort()
  outsideDirectory = await mkdtemp(path.join(os.tmpdir(), 'portfolio-static-test-'))
  const outsideFile = path.join(outsideDirectory, 'private.txt')
  await writeFile(outsideFile, 'outside the export root')
  outsideLink = path.join(outputRoot, `__outside-root-${process.pid}.txt`)
  await symlink(outsideFile, outsideLink)

  serverProcess = spawn(process.execPath, [serverScript], {
    cwd: projectRoot,
    env: { ...process.env, PLAYWRIGHT_PORT: String(port) },
    stdio: 'ignore',
  })
  await waitForServer()
})

after(async () => {
  if (serverProcess && serverProcess.exitCode === null) {
    const exited = once(serverProcess, 'exit')
    serverProcess.kill('SIGTERM')
    await exited
  }
  if (outsideLink) await rm(outsideLink, { force: true })
  if (outsideDirectory) await rm(outsideDirectory, { recursive: true, force: true })
})

test('serves the export root with an HTML MIME type', async () => {
  const response = await request('GET', '/')
  assert.equal(response.status, 200)
  assert.match(response.headers['content-type'], /^text\/html; charset=utf-8$/)
  assert.match(response.body.toString(), /<!DOCTYPE html>/i)
})

test('supports HEAD without returning a body', async () => {
  const response = await request('HEAD', '/')
  assert.equal(response.status, 200)
  assert.equal(response.body.length, 0)
})

test('serves App Router flight payloads for static navigation requests', async () => {
  for (const route of ['/', '/about', '/experience', '/projects', '/projects/thinkbox']) {
    const url = `${route}?_rsc=browser-test`
    const flight = await request('GET', url, { rsc: '1' })
    const payload = await request('GET', route === '/' ? '/index.txt' : `${route}.txt`)
    assert.equal(flight.status, 200, route)
    assert.match(flight.headers['content-type'], /^text\/plain; charset=utf-8$/)
    assert.deepEqual(flight.body, payload.body)

    const document = await request('GET', url)
    assert.equal(document.status, 200, route)
    assert.match(document.headers['content-type'], /^text\/html; charset=utf-8$/)
    assert.match(document.body.toString(), /<!DOCTYPE html>/i)
  }
})

test('rejects unsupported HTTP methods', async () => {
  const response = await request('POST', '/')
  assert.equal(response.status, 405)
  assert.equal(response.headers.allow, 'GET, HEAD')
})

test('returns 404 for missing and malformed paths', async () => {
  assert.equal((await request('GET', '/missing-route')).status, 404)
  assert.equal((await request('GET', '/%E0%A4%A')).status, 404)
})

test('does not resolve encoded traversal paths outside the export', async () => {
  const response = await request('GET', '/%2e%2e%2fprivate.txt')
  assert.equal(response.status, 404)
})

test('does not serve a symlink that resolves outside the export root', async () => {
  const response = await request('GET', `/${path.basename(outsideLink)}`)
  assert.equal(response.status, 404)
})

test('serves App Router segment prefetches emitted as nested files', async () => {
  for (const requestPath of [
    '/about/__next.about.__PAGE__.txt?_rsc=browser-test',
    '/projects/thinkbox/__next.projects.$d$slug.__PAGE__.txt?_rsc=browser-test',
  ]) {
    const response = await request('GET', requestPath)
    assert.equal(response.status, 200, requestPath)
    assert.match(response.headers['content-type'], /^text\/plain; charset=utf-8$/)
    assert.ok(response.body.length > 0)
  }
})


test('serves the browser fallback favicon', async () => {
  const response = await request('GET', '/favicon.ico')
  assert.equal(response.status, 200)
  assert.equal(response.headers['content-type'], 'image/x-icon')
  assert.equal(response.body.readUInt16LE(2), 1)
  assert.equal(response.body.readUInt16LE(4), 3)
})
