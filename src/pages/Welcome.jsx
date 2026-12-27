import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const screens = [
  { src: '/login/login%201.jpg', alt: 'Primera pantalla de bienvenida de MUNDI' },
  { src: '/login/login%202.jpg', alt: 'Segunda pantalla de bienvenida de MUNDI' },
  { src: '/login/login%203.jpg', alt: 'Tercera pantalla de bienvenida de MUNDI' },
]

export default function Welcome() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const last = step === screens.length - 1

  function next() {
    if (last) {
      navigate('/login')
      return
    }
    setStep((current) => current + 1)
  }

  return (
    <main className="welcome-flow">
      <img
        className="welcome-reference"
        src={screens[step].src}
        alt={screens[step].alt}
        draggable="false"
      />
      <div className="welcome-controls">
        <div className="welcome-progress" aria-label={`Pantalla ${step + 1} de 3`}>
          {screens.map((screen, index) => (
            <span key={screen.src} className={index === step ? 'active' : ''} />
          ))}
        </div>
        <button className="welcome-next" onClick={next}>
          {last ? 'Entrar al mundo Morfy' : 'Continuar'}
          <ArrowRight size={19} />
        </button>
        {step > 0 && (
          <button className="welcome-back" onClick={() => setStep((current) => current - 1)}>
            Volver
          </button>
        )}
      </div>
    </main>
  )
}
