// Match punctuation, hyphenation, diacritics and the two common ways of writing PM2.5.
export function normalize(value) {
  return String(value || '')
    .normalize('NFKD')
    .toLowerCase()
    .replace(/pm\s*2[. ]?5/g, 'pm25')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}
export function match(text, query) {
  const haystack = normalize(text)
  return normalize(query)
    .split(' ')
    .every((word) => haystack.includes(word))
}
export function rank(index, input) {
  const q = normalize(input)
  if (!q) return index.slice(0, 6)
  const words = q.split(' ')
  function score(r) {
    let points = r.title.startsWith(q) ? 90 : r.title.includes(q) ? 60 : r.tags.includes(q) ? 30 : 1
    for (const word of words) {
      if (r.title.includes(word)) points += 10
      else if (r.tags.includes(word)) points += 6
      else if (!r.text.includes(word)) return 0
    }
    return points
  }
  return index
    .map((row) => ({ row, score: score(row) }))
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((h) => h.row)
}
