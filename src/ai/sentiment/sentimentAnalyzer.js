// Clasificador Naive Bayes multinomial con suavizado de Laplace.
const STOP = new Set('el la los las un una unos unas de del al a y o en con que se es son fue me nos lo le su por para este esta todo muy'.split(' '))
const ASPECTS = {
  atención: /atencion|atendi|mozo|servicio|personal|amable|trataron|grosero|esper|tarda/,
  precio: /precio|caro|barato|cobr|pag|cuesta|peso|estafa/,
  calidad: /rico|rica|sabor|calidad|fresc|fri[oa]|quemad|crud|delicios|salad|tiern|dur[oa]/,
}
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export function tokenize(text) {
  let negated = false
  return normalize(text).split(/([.,;!?])|\s+/).filter(Boolean).flatMap(word => {
    if (/^[.,;!?]$/.test(word)) { negated = false; return [] }
    if (['no', 'ni', 'nunca', 'sin'].includes(word)) { negated = true; return [word] }
    if (STOP.has(word)) return []
    const root = word.length > 5 ? word.slice(0, 5) : word // agrupa palabras parecidas
    return [negated ? 'NO_' + root : root]
  })
}

export function train(data) {
  const vocabulary = new Set()
  const total = Object.values(data).reduce((sum, texts) => sum + texts.length, 0)
  const classes = Object.entries(data).map(([label, texts]) => {
    const counts = new Map()
    let words = 0
    texts.flatMap(tokenize).forEach(w => { counts.set(w, (counts.get(w) || 0) + 1); vocabulary.add(w); words++ })
    return { label, counts, words, prior: texts.length / total }
  })
  return { classes, vocabulary }
}

export function classify(model, text) {
  const words = tokenize(text).filter(w => model.vocabulary.has(w))
  if (!words.length) return { label: null, confidence: 0 }
  const scores = model.classes.map(c => ({ label: c.label, log: words.reduce((sum, w) => sum + Math.log(((c.counts.get(w) || 0) + 1) / (c.words + model.vocabulary.size)), Math.log(c.prior)) }))
  const top = scores.reduce((a, b) => (b.log > a.log ? b : a))
  const confidence = 1 / scores.reduce((sum, s) => sum + Math.exp(s.log - top.log), 0)
  return { label: top.label, confidence }
}

export const aspects = text => Object.entries(ASPECTS).filter(([, pattern]) => pattern.test(normalize(text))).map(([name]) => name)
