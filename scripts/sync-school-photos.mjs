// Export only indexed WebP files. Original photos and review folders stay local.
// Run after prepare-visit-photos.mjs. An optional school variant limits the export.
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { visits } from '../src/data/schoolVisits.js'
import { visitPhotoSets } from '../src/data/visitPhotoSets.js'

const indexPath = new URL('../src/data/schoolPhotos.json', import.meta.url)
const readJson = (url) => JSON.parse(readFileSync(url, 'utf8'))
const index = existsSync(indexPath) ? readJson(indexPath) : {}
const schools = Object.values(visits).filter(
  (v) => !process.argv[2] || v.variant === process.argv[2],
)
assert.ok(schools.length, 'Unknown school variant')
for (const visit of schools) {
  const source = new URL('../' + visit.previewFolder + '/', import.meta.url)
  const output = new URL(
    '../public/images/schools/' + visit.variant + '/',
    import.meta.url,
  )
  const manifest = readJson(new URL('manifest.json', source))
  const sizes = readJson(new URL('responsive.json', source))
  const entries = {}
  const images = new Map()
  function include(path) {
    assert.match(path, /^web\/[0-9a-f]{12}-[0-9]+\.webp$/)
    const bytes = readFileSync(new URL(path, source))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path)
    const name = path.slice(4)
    images.set(name, bytes)
    return name
  }
  for (const id of manifest) {
    const photo = id.startsWith('photo-')
      ? visitPhotoSets[visit.schoolId].items[id.slice(6)]
      : visit.media[id]
    const entry = sizes[photo.file]
    assert.ok(
      entry?.variants?.length,
      'Missing responsive sizes for ' + photo.file,
    )
    entries[photo.file] = {
      thumb: include(entry.thumb),
      variants: entry.variants.map(([w, h, path]) => [w, h, include(path)]),
    }
  }
  assert.ok(images.size, 'Empty collection: ' + visit.variant)
  mkdirSync(output, { recursive: true })
  for (const [name, bytes] of images)
    writeFileSync(new URL(name, output), bytes)
  index[visit.variant] = entries
  console.log(
    visit.variant,
    Object.keys(entries).length,
    'photos,',
    images.size,
    'WebP files',
  )
}
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n')
