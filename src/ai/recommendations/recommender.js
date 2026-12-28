// Filtrado basado en contenido: similitud del coseno entre tus intereses y las etiquetas de cada producto.
const WEIGHTS = { favorite: 3, cart: 2, viewed: 1, searched: 1 }

export function buildProfile({ favorites = [], cart = [], viewed = [], searched = [] }, catalog) {
  const profile = {}
  const add = (tags, weight) => tags.forEach(tag => { profile[tag] = (profile[tag] || 0) + weight })
  favorites.forEach(id => add(catalog[id]?.tags || [], WEIGHTS.favorite))
  cart.forEach(id => add(catalog[id]?.tags || [], WEIGHTS.cart))
  viewed.forEach(id => add(catalog[id]?.tags || [], WEIGHTS.viewed))
  add(searched, WEIGHTS.searched)
  return profile
}

export function recommend(signals, products, catalog, limit = 4) {
  const profile = buildProfile(signals, catalog)
  const length = Math.hypot(...Object.values(profile))
  if (!length) return []
  const chosen = new Set([...(signals.favorites || []), ...(signals.cart || [])])
  return products
    .filter(p => !chosen.has(p.id) && catalog[p.id])
    .map(p => {
      const { tags } = catalog[p.id]
      const score = tags.reduce((sum, t) => sum + (profile[t] || 0), 0) / (length * Math.sqrt(tags.length))
      const reason = [...tags].sort((a, b) => (profile[b] || 0) - (profile[a] || 0))[0]
      return { ...p, score, reason }
    })
    .filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
