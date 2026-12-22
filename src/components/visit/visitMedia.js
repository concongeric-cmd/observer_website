import { localPhoto } from './visitPhotos'
import { visitPhotoSets } from '../../data/visitPhotoSets'
import { schoolIllustrations } from './schoolIllustrations'
import { schoolCaseMedia } from '../../data/schoolCaseLayout'
import campus from '../../assets/visit/roof-loop.svg'
import tea from '../../assets/visit/tea-duty.svg'
import tree from '../../assets/visit/tree-house.svg'
import { bingDiagrams } from './bingDiagrams'

const previews = import.meta.env.DEV
  ? import.meta.glob('/*-preview.local/manifest.json', {
      eager: true,
      import: 'default',
    })
  : {}
const illustrations = {
  ...bingDiagrams,
  loop: {
    url: campus,
    caption: ['环形屋顶与庭院示意图', 'The rooftop loop · illustration'],
    source: 'campus',
  },
  tea: {
    url: tea,
    caption: ['倒麦茶用具示意图', 'Barley tea service · illustration'],
    source: 'life',
  },
  tree: {
    url: tree,
    caption: ['树屋示意图', 'Tree house · illustration'],
    source: 'campus',
  },
}
const [room, walk] = schoolCaseMedia['fuji-kindergarten']
function archival(item) {
  return {
    ...item,
    url: import.meta.env.BASE_URL + 'images/school-cases/' + item.file,
    caption: item.caption.map((s) => s + ' · 2007'),
    type: 'archive',
  }
}
const archive = { room: archival(room), walk: archival(walk) }
export function prepareVisit(visit) {
  const manifest = previews['/' + visit.previewFolder + '/manifest.json']
  const existing = new Set(
    import.meta.env.DEV
      ? schoolCaseMedia[visit.schoolId]?.map((photo) => photo.file)
      : [],
  )
  const review =
    import.meta.env.DEV &&
    (Array.isArray(manifest) ||
      Object.values(visit.media).some((item) => existing.has(item.file)))
  const visitMedia = Object.fromEntries(
    Object.entries(visit.media).map(([id, item]) => {
      if (existing.has(item.file))
        return [
          id,
          {
            url: import.meta.env.BASE_URL + 'images/school-cases/' + item.file,
            caption: item.photoCaption || item.caption,
            source: item.original,
            type: 'school',
          },
        ]
      if (review && item.file && manifest?.includes(id))
        return [
          id,
          {
            ...localPhoto(visit.previewFolder, item.file),
            caption: item.caption,
            source: item.original,
            type: 'school',
          },
        ]
      if (archive[item.fallback]) return [id, archive[item.fallback]]
      const art = schoolIllustrations[item.fallback]
      if (art)
        return [
          id,
          {
            url: art,
            caption: [
              item.caption[0] + ' · 示意图',
              item.caption[1] + ' · illustration',
            ],
            source: visit.sources[item.source].url,
            type: 'diagram',
          },
        ]
      const drawing = illustrations[item.fallback]
      return [
        id,
        {
          ...drawing,
          type: 'diagram',
          source: visit.sources[drawing.source].url,
        },
      ]
    }),
  )
  function unique(ids) {
    const seen = new Set()
    return ids.filter((id) => {
      const url = visitMedia[id].url
      if (seen.has(url)) return false
      seen.add(url)
      return true
    })
  }
  const set = visitPhotoSets[visit.schoolId]
  const photoUrl = set && visit.sources[set.official].url
  const photos = {}
  if (import.meta.env.DEV && set && Array.isArray(manifest)) {
    for (const [id, photo] of Object.entries(set.items)) {
      const key = 'photo-' + id
      if (!manifest.includes(key)) continue
      photos[id] = key
      visitMedia[key] = {
        ...localPhoto(visit.previewFolder, photo.file),
        source: visit.sources[photo.source].url,
        caption: photo.caption,
        type: 'school',
      }
    }
  }
  const available = (ids) => (ids || []).map((id) => photos[id]).filter(Boolean)
  const curated = available(set?.hero)
  const gallery = curated.length
    ? curated
    : unique(review ? visit.gallery : visit.publicGallery)
  const photoIndex = curated.length
    ? unique([...gallery, ...Object.values(photos)])
    : unique([...gallery, ...Object.keys(visitMedia)])
  const groups = Object.fromEntries(
    visit.places.map((place) => {
      const ids = available(set?.places[place.id])
      return [place.id, ids.length ? ids : [place.media]]
    }),
  )
  function forRow(kind, row) {
    return photos[set?.[kind]?.[row.id]] || row.media
  }
  if (curated.length) {
    // Keep an illustration available to enlarge if no verified photograph matches a row.
    const used = [
      ...Object.values(groups).flat(),
      ...['schedule', 'scenes'].flatMap((kind) =>
        visit[kind].map((row) => forRow(kind, row)),
      ),
    ]
    for (const id of used) if (!photoIndex.includes(id)) photoIndex.push(id)
  }
  return {
    visit,
    visitMedia,
    photoIndex,
    gallery,
    review,
    groups,
    forRow,
    photoUrl,
  }
}
