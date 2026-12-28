import test from 'node:test'
import assert from 'node:assert/strict'
import { parseQuery, searchProducts } from '../../src/ai/nlp/queryParser.js'
import { catalog } from '../../src/ai/catalog.js'

const products = [{ id: 'hot-1', price: '$ 11.000' }, { id: 'hot-3', price: '$ 7.200' }, { id: 'rec-4', price: '$ 6.900' }]
const ids = text => searchProducts(parseQuery(text), products, catalog).map(p => p.id)

test('economico, en el centro y sin pizza', () => assert.deepEqual(ids('quiero algo económico, cerca del centro y que no sea pizza'), ['hot-3']))
test('precio maximo', () => assert.equal(parseQuery('hasta 9 mil').max, 9000))
test('menos de no es una exclusion', () => assert.deepEqual(parseQuery('pizza por menos de $10.000').include, ['pizza']))
test('varias exclusiones', () => assert.deepEqual(parseQuery('sin pizza ni milanesa').exclude.sort(), ['milanesa', 'pizza']))
test('no ignora restricciones que no puede cumplir', () => {
  for (const text of ['pizza sin gluten', 'algo vegetariano', 'hamburguesa sin cebolla']) assert.deepEqual(ids(text), [])
})
test('un texto comun no activa el panel', () => assert.equal(parseQuery('La Bonanza').active, false))
