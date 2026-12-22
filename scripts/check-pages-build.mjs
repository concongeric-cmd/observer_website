import { visits } from '../src/data/schoolVisits.js'
import { visitPhotoSets } from '../src/data/visitPhotoSets.js'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'

const output = new URL('../dist/', import.meta.url)
const html = await readFile(new URL('index.html', output), 'utf8')
assert.ok(
  !html.includes('/src/') && !html.includes('main.jsx'),
  'Deploy the built dist directory, not the source index.html',
)
const urls = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(
  (match) => match[1],
)
assert.ok(
  urls.some((url) => /\/assets\/.*\.js$/.test(url)),
  'Missing production JavaScript bundle',
)
for (const url of urls) {
  if (/^https?:/.test(url)) continue
  assert.ok(
    url.startsWith('/observer_website/'),
    'Wrong GitHub Pages asset base: ' + url,
  )
  await access(new URL(url.slice('/observer_website/'.length), output))
}
assert.equal(
  await readFile(new URL('404.html', output), 'utf8'),
  html,
  'Missing or outdated route fallback',
)
await access(new URL('.nojekyll', output))
console.log(
  'GitHub Pages files verified: production bundle, repository asset paths and route fallback.',
)

// Verify the files in dist, including on GitHub Actions where there are no local originals.
const photoIndex = JSON.parse(
  await readFile(
    new URL('../src/data/schoolPhotos.json', import.meta.url),
    'utf8',
  ),
)
let photoCount = 0
const variants = new Set()
for (const visit of Object.values(visits)) {
  const photos = photoIndex[visit.variant]
  assert.ok(
    photos && Object.keys(photos).length,
    'Missing photos for ' + visit.schoolId,
  )
  const expected = visitPhotoSets[visit.schoolId]?.items || visit.media
  for (const { file } of Object.values(expected)) {
    if (file)
      assert.ok(
        photos[file],
        'Missing school photo: ' + visit.variant + '/' + file,
      )
  }
  for (const entry of Object.values(photos)) {
    ++photoCount
    assert.ok(entry.variants.length > 0)
    for (const file of [entry.thumb, ...entry.variants.map((v) => v[2])]) {
      assert.match(file, /^[0-9a-f]{12}-[0-9]+\.webp$/)
      const path = 'images/schools/' + visit.variant + '/' + file
      const bytes = await readFile(new URL(path, output))
      assert.ok(
        bytes.toString('ascii', 0, 4) === 'RIFF' &&
          bytes.toString('ascii', 8, 12) === 'WEBP',
        path,
      )
      variants.add(path)
    }
  }
}
console.log(
  'Verified',
  photoCount,
  'school photos and',
  variants.size,
  'optimized files in the Pages build.',
)
