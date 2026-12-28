import test from 'node:test'
import assert from 'node:assert/strict'
import { recommend } from '../../src/ai/recommendations/recommender.js'
import { catalog } from '../../src/ai/catalog.js'

const products = Object.keys(catalog).map(id => ({ id }))
const ids = signals => recommend(signals, products, catalog).map(p => p.id)

test('sin intereses no recomienda', () => assert.deepEqual(ids({}), []))
test('un favorito recomienda algo similar sin repetirlo', () => assert.deepEqual(ids({ favorites: ['hot-1'] }), ['rec-1']))
test('lo que mas interesa va primero', () => assert.equal(ids({ favorites: ['hot-2'], searched: ['pizza'] })[0], 'rec-0'))
