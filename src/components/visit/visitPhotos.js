import schoolPhotos from '../../data/schoolPhotos.json'

export function schoolPhoto(variant, file) {
  const entry = schoolPhotos[variant]?.[file]
  if (!entry) return null
  const base = import.meta.env.BASE_URL + 'images/schools/' + variant + '/'
  const [width, height, full] = entry.variants.at(-1)
  return {
    url: base + full,
    thumb: base + entry.thumb,
    width,
    height,
    srcSet: entry.variants
      .map(([w, , name]) => base + name + ' ' + w + 'w')
      .join(', '),
  }
}

// A landscape photo covering a tall opening panel needs more pixels than
// the panel width alone suggests. Avoid loading a wide original for a thumbnail.
export function pagePhoto(item, hero = false) {
  if (!item.srcSet) return { src: item.url }
  const ratio = item.width / item.height
  const slot = hero
    ? '(max-width: 740px) ' +
      Math.ceil(100 * Math.max(1, ratio / 1.46)) +
      'vw, max(46vw, ' +
      Math.ceil(534 * ratio) +
      'px)'
    : '(max-width: 900px) 100vw, (max-width: 1400px) 52vw, 800px'
  return { src: item.url, srcSet: item.srcSet, sizes: slot }
}
