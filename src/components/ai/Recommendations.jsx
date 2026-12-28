import { useEffect, useState } from 'react'
import { catalog } from '../../ai/catalog'
import { parseQuery } from '../../ai/nlp/queryParser'
import { recommend } from '../../ai/recommendations/recommender'
import { ProductRows } from '../ProductView'

const KEY = 'mundi-ai-history'
const empty = { viewed: [], searched: [] }
function read() {
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return empty }
}

export function Recommendations({ products, favorites, cart, openId, query, onOpen }) {
  const [history, setHistory] = useState(read)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(history)) } catch { /* sin almacenamiento */ } }, [history])
  useEffect(() => {
    if (!openId) return
    const timer = setTimeout(() => setHistory(h => ({ ...h, viewed: [...h.viewed, openId].slice(-20) })))
    return () => clearTimeout(timer)
  }, [openId])
  useEffect(() => {
    const tags = parseQuery(query).include
    if (!tags.length) return
    const timer = setTimeout(() => setHistory(h => ({ ...h, searched: [...h.searched, ...tags].slice(-20) })), 1200)
    return () => clearTimeout(timer)
  }, [query])

  const items = recommend({ ...history, favorites, cart: cart.map(c => c.id) }, products, catalog)
  if (!items.length) return null
  return <section className="smart-search" id="recommendations">
    <h2>Recomendado para vos ✨</h2>
    <p>Según tus favoritos, carrito, búsquedas y productos vistos en este navegador.</p>
    <ProductRows items={items.map(p => ({ ...p, place: p.place + ' · por tu interés en ' + p.reason }))} onOpen={onOpen} />
    <button className="pv-toggle" onClick={() => setHistory(empty)}>Borrar mi historial</button>
  </section>
}
