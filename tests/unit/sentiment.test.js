import test from 'node:test'
import assert from 'node:assert/strict'
import { reviews } from '../../src/ai/sentiment/reviews.js'
import { aspects, classify, train } from '../../src/ai/sentiment/sentimentAnalyzer.js'

// Se aparta una de cada cinco reseñas: el modelo no las ve al entrenar.
const split = keep => Object.fromEntries(Object.entries(reviews).map(([k, v]) => [k, v.filter((_, i) => keep(i))]))
const model = train(split(i => i % 5 !== 4))
const cases = Object.entries(split(i => i % 5 === 4)).flatMap(([real, texts]) => texts.map(t => ({ real, guess: classify(model, t).label })))

test('métricas sobre reseñas no vistas', () => {
  const hits = cases.filter(c => c.real === c.guess).length
  console.log(`Accuracy: ${hits}/${cases.length}`)
  for (const label of Object.keys(reviews)) {
    const tp = cases.filter(c => c.real === label && c.guess === label).length
    const precision = tp / (cases.filter(c => c.guess === label).length || 1)
    const recall = tp / cases.filter(c => c.real === label).length
    console.log(`${label}: precision ${precision.toFixed(2)} recall ${recall.toFixed(2)} F1 ${(2 * precision * recall / (precision + recall || 1)).toFixed(2)}`)
  }
  assert.ok(hits / cases.length > 0.6, 'no debe empeorar')
})
test('frases claras', () => {
  const full = train(reviews)
  assert.equal(classify(full, 'La pizza estaba riquísima').label, 'positiva')
  assert.equal(classify(full, 'Pésimo servicio, todo frío').label, 'negativa')
})
test('detecta temas', () => assert.deepEqual(aspects('Muy caro y el mozo tardó'), ['atención', 'precio']))
