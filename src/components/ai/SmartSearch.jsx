import { catalog } from '../../ai/catalog'
import { parseQuery, searchProducts } from '../../ai/nlp/queryParser'
import { ProductRows } from '../ProductView'

export function SmartSearch({ query, products, onOpen }) {
  const intent = parseQuery(query)
  if (!intent.active) return null
  const results = searchProducts(intent, products, catalog)
  const chips = [...intent.include, ...intent.exclude.map(t => 'sin ' + t), intent.cheap && 'económico', intent.max && 'hasta $' + intent.max.toLocaleString('es-AR'), intent.zone && 'zona centro (demo)'].filter(Boolean)
  return <section className="smart-search" id="smart-results" aria-live="polite">
    <h2>Búsqueda inteligente</h2>
    {intent.blocked ? <p>No puedo filtrar eso: el catálogo no tiene datos de ingredientes ni de alérgenos. Consultá directamente al local.</p> : <>
      <p>Entendí: {chips.join(' · ')}</p>
      {results.length ? <ProductRows items={results} onOpen={onOpen} /> : <p>No encontré productos con todo eso.</p>}
    </>}
  </section>
}
