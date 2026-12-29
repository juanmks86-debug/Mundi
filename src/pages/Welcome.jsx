import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, MapPin, Heart, Sparkles, Utensils, ChevronLeft } from 'lucide-react'
import './onboarding-effects.css'

const slides = [
  { eyebrow: 'DESCUBRÍ', title: 'Todo lo rico,\n cerca tuyo.', description: 'Encontrá esos lugares que todavía no conocés y guardá tus favoritos para volver cuando quieras.', icon: Utensils, tag: 'Nuevos sabores cada día', art: 'welcome-art-one' },
  { eyebrow: 'EXPLORÁ', title: 'Tu próxima comida\n empieza acá.', description: 'Explorá propuestas, mirá opciones y elegí qué comer según tus ganas.', icon: MapPin, tag: 'Restaurantes de tu ciudad', art: 'welcome-art-two' },
  { eyebrow: 'DISFRUTÁ', title: 'Los mejores planes\n tienen sabor.', description: 'Descubrí promociones y experiencias gastronómicas en un solo lugar.', icon: Heart, tag: 'Tu mundo gastronómico', art: 'welcome-art-three' },
]

export default function Welcome() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const slide = slides[step]
  const Icon = slide.icon

  return (
    <main className={"onboarding onboarding-step-" + (step + 1)}>
      <header className="onboarding-top"><span className="brand-mark">mundi<span>.</span></span><button className="skip-link" onClick={() => navigate('/login')}>Saltar</button></header>
      <section className="onboarding-content">
        <div key={'art-' + step} className={'onboarding-art ' + slide.art} aria-hidden="true">
          <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
          <div className="food-card food-card-main"><span className="food-emoji">{step === 1 ? '🍕' : step === 2 ? '🍔' : '🥑'}</span><span className="food-card-title">{step === 1 ? 'Pizza artesanal' : step === 2 ? 'Burger & friends' : 'Comé rico, viví mejor'}</span><span className="food-card-sub">{step === 1 ? 'Una buena elección' : step === 2 ? 'Un plan para hoy' : 'Descubrí algo nuevo'}</span><span className="food-rating">★ 4.9</span></div>
          <div className="floating-chip chip-one"><Sparkles size={15} /> Favoritos</div>
          <div className="floating-chip chip-two"><MapPin size={15} /> Cerca tuyo</div>
          <div className="art-icon"><Icon size={24} /></div>
        </div>
        <div key={'copy-' + step} className="onboarding-copy"><span className="eyebrow">{slide.eyebrow}</span><h1>{slide.title.split('\n').map((line, i) => <span key={line} className={'onboarding-title-line' + (i > 0 ? ' is-accent' : '')}>{i > 0 && <br />}{line.split(' ').map((word, wordIndex) => <span key={word + wordIndex} className="onboarding-word" style={{ animationDelay: (wordIndex + i * 3) * 75 + 'ms' }}>{word}{wordIndex < line.split(' ').length - 1 ? '\u00a0' : ''}</span>)}</span>)}</h1><p>{slide.description}</p><span className="onboarding-tag"><Sparkles size={14} /> {slide.tag}</span></div>
        <div key={'footer-' + step} className="onboarding-footer"><div className="onboarding-dots">{slides.map((item, i) => <button key={item.eyebrow} aria-label={'Ir a pantalla ' + (i + 1)} aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)} className={i === step ? 'active' : ''} />)}</div><div className="onboarding-actions">{step > 0 && <button className="back-round" onClick={() => setStep(step - 1)} aria-label="Volver"><ChevronLeft /></button>}<button className="primary-button onboarding-next" onClick={() => step === 2 ? navigate('/login') : setStep(step + 1)}>{step === 2 ? 'Entrar al mundo MUNDI' : 'Continuar'} <ArrowRight size={18} /></button></div></div>
      </section>
      <p className="onboarding-note">Una nueva forma de descubrir dónde comer.</p>
    </main>
  )
}
