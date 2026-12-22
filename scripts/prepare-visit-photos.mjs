// Optional local review tool. See docs/school-visits.md. No production dependency.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { visits } from '../src/data/schoolVisits.js'
import { visitPhotoSets } from '../src/data/visitPhotoSets.js'

async function optimize(folder, file) {
  const bytes = readFileSync(new URL(file, folder))
  const original = sharp(bytes).autoOrient()
  const { width, height } = (await original.metadata()).autoOrient
  const max = Math.min(width, 1600, Math.round((1920 * width) / height))
  const widths = [720, max < 1240 ? 900 : 1080]
    .filter((n) => n < max * 0.88)
    .concat(max)
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
  const sizes = {}
  for (const w of [176, ...widths]) {
    const thumb = w === 176
    const name = 'web/' + hash + '-' + w + '.webp'
    const dest = fileURLToPath(new URL(name, folder))
    // Keep the full composition. Never enlarge a small original.
    const image = original
      .clone()
      .resize({ width: w, withoutEnlargement: true })
    const budget = thumb
      ? 12000
      : w <= 760
        ? 140000
        : w <= 1152
          ? 225000
          : 420000
    let info
    for (const quality of thumb ? [76, 68] : [86, 82, 78, 74]) {
      info = await image.clone().webp({ quality, effort: 4 }).toFile(dest)
      if (info.size <= budget) break
    }
    if (thumb) sizes.thumb = name
    else (sizes.variants ??= []).push([info.width, info.height, name])
  }
  return sizes
}

for (const visit of Object.values(visits)) {
  if (process.argv[2] && visit.variant !== process.argv[2]) continue
  const folder = new URL('../' + visit.previewFolder + '/', import.meta.url)
  const manifest = new URL('manifest.json', folder)
  if (!existsSync(manifest)) continue
  const ids = JSON.parse(readFileSync(manifest, 'utf8'))
  const set = visitPhotoSets[visit.schoolId]
  const files = {}
  mkdirSync(new URL('web/', folder), { recursive: true })
  for (const id of ids) {
    const photo = id.startsWith('photo-')
      ? set.items[id.slice(6)]
      : visit.media[id]
    files[photo.file] = await optimize(folder, photo.file)
  }
  writeFileSync(
    new URL('responsive.json', folder),
    JSON.stringify(files) + '\n',
  )
  console.log(visit.schoolId, ids.length, 'photos prepared')
}
