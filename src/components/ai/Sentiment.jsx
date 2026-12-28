import { reviews } from '../../ai/sentiment/reviews'
import { aspects, classify, train } from '../../ai/sentiment/sentimentAnalyzer'

const model = train(reviews)
const FACE = { positiva: '🙂', neutral: '😐', negativa: '🙁' }

export function SentimentNotice() {
  return <p className="sentiment-tag">Clasificación automática experimental: puede equivocarse. Leé siempre la opinión completa.</p>
}

export function SentimentTag({ text }) {
  const { label } = classify(model, text)
  const topics = aspects(text)
  return <p className="sentiment-tag">{label ? FACE[label] + ' Opinión ' + label : 'Sin datos para clasificar'}{topics.length > 0 && ' · habla de ' + topics.join(', ')} <small>(estimado)</small></p>
}
