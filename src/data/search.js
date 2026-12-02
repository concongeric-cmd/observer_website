function normalizeSearchText(value) {
  return value.normalize('NFKC').toLowerCase().trim()
}

export function searchTerms(query) {
  return normalizeSearchText(query).split(/\s+/u).filter(Boolean)
}

export function matchesSearch(fields, terms) {
  if (!terms.length) return true
  const searchable = fields.filter(Boolean).map(normalizeSearchText)
  return terms.every((term) => searchable.some((field) => field.includes(term)))
}
