// Búsqueda en lenguaje natural basada en reglas (no es un modelo entrenado).
const WORDS = {
  pizza: 'pizzas?', hamburguesa: 'hamburguesas?|burgers?', milanesa: 'milanesas?|milas?', empanada: 'empanadas?',
  lomito: 'lomitos?', parrilla: 'parrilla(?:da)?s?|asado', wok: 'wok', tarta: 'tartas?', ensalada: 'ensaladas?',
  pollo: 'pollo', verdura: 'verduras?', carne: 'carnes?',
}
const NEGATION = /\b(?:sin|excepto|salvo|menos|nada de|ni|no(?: sea| sean| quiero(?: comer)?| me gustan?)?)\s+(?:(?:la|el|las|los|una|un|ni)\s+)?$/
const SENSITIVE = /gluten|tacc|celiac|vegetarian|vegan|lactosa|alergi|\bmani\b|diabet/

export const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export function parseQuery(text) {
  const q = normalize(text)
  const found = Object.entries(WORDS)
    .flatMap(([tag, words]) => [...q.matchAll(new RegExp(`\\b(?:${words})\\b`, 'g'))].map(m => ({ tag, start: m.index, end: m.index + m[0].length })))
    .sort((a, b) => a.start - b.start)
  const include = new Set(), exclude = new Set()
  let previous = null
  for (const item of found) {
    const chained = previous?.negated && /^\s*(?:,|o|ni)\s+$/.test(q.slice(previous.end, item.start))
    item.negated = NEGATION.test(q.slice(0, item.start)) || Boolean(chained)
    ;(item.negated ? exclude : include).add(item.tag)
    previous = item
  }
  const price = q.match(/(?:menos de|hasta|maximo|no mas de|por debajo de)\s*\$?\s*(\d[\d.]*)\s*(mil\b|k\b)?/)
  const max = price ? Number(price[1].replace(/\./g, '')) * (price[2] ? 1000 : 1) : null
  const cheap = /\b(?:economic[oa]s?|barat[oa]s?|poca plata)\b/.test(q)
  const zone = /\bcentro\b/.test(q) ? 'centro' : null
  const known = new RegExp(`^(?:${Object.values(WORDS).join('|')})$`)
  const unknown = [...q.matchAll(/\b(?:sin|nada de|no sea|no quiero)\s+(?:(?:la|el|las|los|una|un|ni)\s+)?([a-zñ]+)/g)]
    .map(m => m[1]).filter(word => !known.test(word) && !['comer', 'gastar'].includes(word))
  const blocked = SENSITIVE.test(q) || unknown.length > 0
  const active = Boolean(found.length || max || cheap || zone || blocked)
  return { include: [...include], exclude: [...exclude], max, cheap, zone, blocked, active }
}

export function searchProducts(intent, products, catalog) {
  if (!intent.active || intent.blocked) return []
  const value = p => Number(p.price.replace(/\D/g, ''))
  const sorted = products.map(value).sort((a, b) => a - b)
  const cheapLimit = sorted[Math.floor((sorted.length - 1) / 2)]
  return products.filter(p => {
    const info = catalog[p.id]
    if (!info) return false
    if (intent.include.length && !intent.include.some(tag => info.tags.includes(tag))) return false
    if (intent.exclude.some(tag => info.tags.includes(tag))) return false
    if (intent.max && value(p) > intent.max) return false
    if (intent.cheap && value(p) > cheapLimit) return false
    return !intent.zone || info.zone === intent.zone
  }).sort((a, b) => value(a) - value(b))
}
