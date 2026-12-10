import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const projectRoot = path.resolve('public/projects')
const widths = [480, 768, 1200]

for (const directory of await readdir(projectRoot, { withFileTypes: true })) {
  if (!directory.isDirectory()) continue

  const source = path.join(projectRoot, directory.name, 'cover.webp')
  try {
    const sourceStat = await stat(source)
    const metadata = await sharp(source).metadata()
    if (!metadata.width || !metadata.height) throw new Error(`Missing dimensions: ${source}`)

    for (const width of widths.filter((candidate) => candidate < metadata.width)) {
      const output = source.replace(/\.webp$/i, `-${width}.webp`)
      await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82, effort: 6 })
        .toFile(output)
      const outputStat = await stat(output)
      process.stdout.write(`${path.relative(projectRoot, output)} ${width}px ${sourceStat.size} -> ${outputStat.size} bytes\n`)
    }
  } catch (error) {
    if (error?.code === 'ENOENT') throw new Error(`Missing approved project cover: ${source}`)
    throw error
  }
}
