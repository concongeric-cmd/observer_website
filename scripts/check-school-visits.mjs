import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { visitPhotoSets } from '../src/data/visitPhotoSets.js'
import { existsSync } from 'node:fs'
import { visits } from '../src/data/schoolVisits.js'

import { schoolIllustrations } from '../src/components/visit/schoolIllustrations.js'
const pair = (item, where) => {
  assert.ok(
    Array.isArray(item) &&
      item.length === 2 &&
      item.every((x) => typeof x === 'string' && x.trim()),
    'Bilingual pair needed at ' + where,
  )
}
function unique(rows, where) {
  const ids = rows.map((x) => x.id)
  assert.ok(
    ids.length && ids.every(Boolean) && new Set(ids).size === ids.length,
    'Missing or duplicate IDs at ' + where,
  )
  return new Set(ids)
}
function checkTime(row, where, point = false) {
  const clock = /^([01]\d|2[0-3]):[0-5]\d$/
  assert.ok(
    clock.test(row.start) &&
      ((point && row.end === '') ||
        (clock.test(row.end) && row.start < row.end)),
    'Invalid time at ' + where,
  )
}
const records = Object.values(visits)
assert.ok(records.length >= 6)
const schoolFile = readFileSync(
  new URL('../src/data/schools.js', import.meta.url),
  'utf8',
)
const enabled = [
  ...schoolFile.matchAll(/id:\s*'([^']+)',\s*guidedVisit:\s*true/g),
].map((match) => match[1])
assert.deepEqual(
  enabled.sort(),
  Object.keys(visits).sort(),
  'Directory and visit registry differ',
)
for (const visit of records) {
  const { schoolId, sources, media } = visit
  assert.ok(
    schoolFile.includes("id: '" + schoolId + "',"),
    schoolId + ' missing directory entry',
  )
  const checkSources = (ids, where) =>
    assert.ok(
      ids?.length && ids.every((id) => sources[id]),
      where + ' needs linked sources',
    )
  assert.deepEqual(
    Object.keys(visit).sort(),
    Object.keys(records[0]).sort(),
    schoolId + ' fields',
  )
  assert.deepEqual(
    visit.stops.map((x) => x.id),
    ['overview', 'campus', 'day', 'scenes', 'questions', 'after'],
  )
  assert.equal(visit.chapters.length, 3)
  for (const key of [
    'lead',
    'location',
    'institutionType',
    'address',
    'operator',
    'hoursNote',
    'scheduleNote',
    'policyNote',
    'detailsIntro',
    'limitations',
    'comparePrompt',
    'introLabel',
  ])
    pair(visit[key], schoolId + '.' + key)
  for (const [id, s] of Object.entries(sources)) {
    assert.equal(new URL(s.url).protocol, 'https:')
    assert.ok(
      /^\d{4}-\d{2}-\d{2}$/.test(s.checkedAt) &&
        Number.isFinite(Date.parse(s.checkedAt)),
      id + ' date',
    )
    pair(s.title, id)
  }
  for (const key of ['hoursSources', 'factsSources', 'policySources'])
    checkSources(visit[key], key)
  for (const stop of visit.stops) pair(stop.label, stop.id)
  for (const chapter of visit.chapters) {
    pair(chapter.title, 'chapter')
    pair(chapter.intro, 'introduction')
  }
  for (const link of visit.related) {
    assert.ok(link.to.startsWith('/'))
    pair(link.label, link.to)
  }
  for (const tip of visit.takeaways) pair(tip, 'takeaway')
  for (const [key, m] of Object.entries(media)) {
    pair(m.caption, key)
    if (m.photoCaption) pair(m.photoCaption, key + ' preview caption')
    if (m.fallback.startsWith(visit.variant + '-'))
      assert.ok(schoolIllustrations[m.fallback], m.fallback + ' needs artwork')
    if (
      m.file &&
      m.file.startsWith(visit.variant + '-') &&
      m.original === sources[m.source]?.url
    )
      assert.ok(
        readFileSync(
          new URL('../public/images/school-cases/' + m.file, import.meta.url),
        ).length > 0,
      )
    assert.ok(m.fallback && sources[m.source] && m.checkedAt, key + ' credit')
    if (m.rights === 'review-only') {
      assert.ok(m.file && m.original.startsWith('https://'), key)
    } else assert.equal(m.rights, 'original-diagram')
  }
  for (const ids of [visit.gallery, visit.publicGallery])
    assert.ok(ids.length > 1 && ids.every((id) => media[id]))
  const scenes = unique(visit.scenes, 'scenes')
  assert.ok(scenes.size >= 2 && scenes.size <= 3)
  unique(visit.places, 'places')
  unique(visit.schedule, 'schedule')
  for (const row of [...visit.schedule, ...visit.places, ...visit.scenes]) {
    pair(row.title, row.id)
    checkSources(row.sourceIds, row.id)
    assert.ok(media[row.media], row.id + ' missing media')
    if (row.sceneId) assert.ok(scenes.has(row.sceneId), row.id + ' scene link')
  }
  for (const row of [...visit.schedule, ...visit.places])
    pair(row.description, row.id)
  for (const scene of visit.scenes)
    for (const field of [
      'label',
      'children',
      'teachers',
      'environment',
      'question',
      'note',
    ])
      pair(scene[field], scene.id + '.' + field)
  for (const moment of visit.schedule) {
    if (moment.start === null) {
      assert.equal(moment.end, '', 'An untimed activity has no end time')
      continue
    }
    checkTime(moment, moment.id, true)
    assert.ok(
      moment.start >= visit.session.start &&
        (moment.end || moment.start) <= visit.session.end,
      moment.id + ' out of session',
    )
  }
  for (const hour of visit.hours) {
    checkTime(hour, hour.label[1])
    pair(hour.days, 'days')
    pair(hour.label, 'hours')
    assert.ok(['regular', 'extended'].includes(hour.kind))
    checkSources(hour.sourceIds, hour.kind)
  }
  const session = visit.session
  checkTime(session, schoolId)
  checkSources(session.sourceIds, 'session')
  assert.equal(visit.schedule[0].start, session.start)
  assert.equal(
    visit.schedule.at(-1).end || visit.schedule.at(-1).start,
    session.end,
  )
  for (const field of ['name', 'focus', 'days', 'note', 'period', 'bandNote'])
    pair(session[field], field)
  assert.equal(session.bands.length, 2)
  assert.ok(Array.isArray(session.lunchDays))
  for (const row of session.lunchDays) {
    assert.equal(row.length, 4)
    row.forEach((cell) => pair(cell, 'lunch calendar'))
  }
  assert.deepEqual(
    visit.questions.slice(0, 7).map((q) => q.id),
    ['admissions', 'size', 'staff', 'fees', 'care', 'settling', 'family'],
  )
  for (const band of session.bands) {
    checkTime(band, 'time chart')
    pair(band.label, 'time chart')
  }
  const questions = unique(visit.questions, 'questions')
  for (const id of [
    'admissions',
    'staff',
    'size',
    'fees',
    'care',
    'family',
    'settling',
  ])
    assert.ok(questions.has(id))
  for (const q of visit.questions) {
    pair(q.title, q.id)
    pair(q.answer, q.id)
    checkSources(q.sourceIds, q.id)
    for (const note of q.evidence) {
      pair(note.text, q.id)
      assert.ok(q.sourceIds.includes(note.source))
    }
  }
  assert.ok([1, 2].includes(visit.feeColumns.length))
  if (visit.feeColumns.length === 1)
    assert.ok(visit.fees.every((fee) => !fee.comparison))
  for (const title of visit.feeColumns) pair(title, 'fee column')
  for (const fee of visit.fees) {
    checkSources(fee.sourceIds, 'fees')
    pair(fee.label, 'fee')
    assert.ok(
      Number.isFinite(fee.value) &&
        fee.value >= 0 &&
        fee.period &&
        fee.unit &&
        fee.currency === visit.fees[0].currency,
    )
    if (fee.comparison)
      assert.ok(Number.isFinite(fee.comparison.value) && fee.comparison.period)
    else assert.notEqual(fee.comparisonStatus, 'listed')
  }
  console.log(
    schoolId,
    visit.schedule.length +
      ' time entries, ' +
      scenes.size +
      ' scenes, ' +
      Object.keys(sources).length +
      ' sources checked',
  )
}

// Read the native width from the image header without decoding the pixels.
function photoWidth(bytes) {
  if (bytes.toString('ascii', 1, 4) === 'PNG') return bytes.readUInt32BE(16)
  if (bytes.readUInt16BE(0) !== 0xffd8) return 0
  let p = 2
  while (p + 9 < bytes.length && bytes[p] === 0xff) {
    const marker = bytes[p + 1]
    if (marker === 0xda || marker === 0xd9) break
    if (marker === 0xff) {
      p++
      continue
    }
    if ([0xc0, 0xc1, 0xc2, 0xc3].includes(marker))
      return bytes.readUInt16BE(p + 7)
    const length = bytes.readUInt16BE(p + 2)
    if (length < 2) break
    p += length + 2
  }
  return 0
}

for (const [schoolId, set] of Object.entries(visitPhotoSets)) {
  const record = visits[schoolId]
  assert.ok(record && record.schoolId === set.schoolId)
  assert.equal(set.rights, 'review-only')
  assert.ok(record.sources[set.official])
  const folder = new URL('../' + record.previewFolder + '/', import.meta.url)
  const manifest = new URL('manifest.json', folder)
  const local = existsSync(manifest)
    ? JSON.parse(readFileSync(manifest, 'utf8'))
    : null
  const ids = Object.keys(set.items)
  for (const id of ids) {
    const photo = set.items[id]
    pair(photo.caption, schoolId + ' ' + id)
    assert.ok(
      record.sources[photo.source] &&
        /^[a-z]+-\d+\.(jpg|png)$/.test(photo.file),
      photo.file,
    )
    if (local) {
      assert.ok(
        local.includes('photo-' + id),
        id + ' missing from local gallery',
      )
      const bytes = readFileSync(new URL(photo.file, folder))
      assert.ok(bytes.length > 0)
      if (set.minimumWidth)
        assert.ok(
          photoWidth(bytes) >= set.minimumWidth,
          photo.file +
            ' needs a larger original (minimum ' +
            set.minimumWidth +
            ' px wide)',
        )
    }
  }
  for (const group of ['places', 'scenes', 'schedule']) {
    for (const [row, value] of Object.entries(set[group])) {
      assert.ok(
        record[group].find((r) => r.id === row),
        row + ' not in ' + group,
      )
      assert.ok(
        [value].flat().every((id) => ids.includes(id)),
        row + ' missing picture',
      )
    }
  }
  assert.ok(set.hero.every((id) => ids.includes(id)))
  console.log(
    schoolId,
    ids.length +
      ' captioned images, ' +
      (local ? 'local files checked' : 'public fallback'),
  )
}

// Check local delivery files when present. A public checkout has no review images.
for (const visit of Object.values(visits)) {
  const folder = new URL('../' + visit.previewFolder + '/', import.meta.url)
  const sizes = new URL('responsive.json', folder)
  if (!existsSync(sizes)) continue
  const files = JSON.parse(readFileSync(sizes, 'utf8'))
  const ids = JSON.parse(readFileSync(new URL('manifest.json', folder), 'utf8'))
  const set = visitPhotoSets[visit.schoolId]
  const covers = set ? set.hero.map((id) => 'photo-' + id) : visit.gallery
  for (const id of ids) {
    const photo = id.startsWith('photo-')
      ? set.items[id.slice(6)]
      : visit.media[id]
    const file = photo.file
    const native = photoWidth(readFileSync(new URL(file, folder)))
    if (covers.includes(id))
      assert.ok(native >= 900, file + ' needs a larger opening photo')
    const record = files[file]
    assert.ok(record?.variants?.length, file + ' needs optimized copies')
    assert.ok(
      readFileSync(new URL(record.thumb, folder)).length <= 16000,
      file + ' thumbnail exceeds 16 KB',
    )
    let lastWidth = 0
    for (const [width, height, path] of record.variants) {
      const bytes = readFileSync(new URL(path, folder))
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path)
      assert.ok(
        width > lastWidth && width <= Math.min(1600, native) && height <= 1920,
        file,
      )
      assert.ok(
        bytes.length <= (width <= 1080 ? 320000 : 650000),
        path + ' exceeds image budget',
      )
      lastWidth = width
    }
  }
  console.log(visit.schoolId, ids.length, 'responsive photos checked')
}
