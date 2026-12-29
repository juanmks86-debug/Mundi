import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Utensils, Mail, Lock, CircleHelp } from 'lucide-react'

const DEMO_USERNAME = '@juanflores29776'
const DEMO_PASSWORD = 'PatoFeliz12@'

function playMundiWelcomeSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    const master = context.createGain()
    master.gain.setValueAtTime(0.0001, context.currentTime)
    master.gain.exponentialRampToValueAtTime(0.16, context.currentTime + 0.18)
    master.gain.setValueAtTime(0.16, context.currentTime + 3.9)
    master.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 5)
    master.connect(context.destination)

    const notes = [
      { time: 0.05, frequency: 523.25, duration: 1.15 },
      { time: 0.62, frequency: 659.25, duration: 1.15 },
      { time: 1.25, frequency: 783.99, duration: 1.35 },
      { time: 2.05, frequency: 659.25, duration: 1.1 },
      { time: 2.72, frequency: 783.99, duration: 1.15 },
      { time: 3.38, frequency: 1046.5, duration: 1.45 },
    ]
    notes.forEach(({ time, frequency, duration }) => {
      const start = context.currentTime + time
      const tone = context.createOscillator()
      const volume = context.createGain()
      tone.type = 'sine'
      tone.frequency.setValueAtTime(frequency, start)
      volume.gain.setValueAtTime(0.0001, start)
      volume.gain.exponentialRampToValueAtTime(0.42, start + 0.035)
      volume.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      tone.connect(volume)
      volume.connect(master)
      tone.start(start)
      tone.stop(start + duration + 0.03)
    })
    window.setTimeout(() => context.close().catch(() => {}), 5400)
  } catch {
    // El sonido es decorativo: si el navegador lo bloquea, el ingreso continúa normalmente.
  }
}

async function hashPassword(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

export default function Login() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [help, setHelp] = useState(false)
  const [entering, setEntering] = useState(false)
  const [animationReady, setAnimationReady] = useState(false)
  const [animationFailed, setAnimationFailed] = useState(false)
  const animationContainer = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!entering) return undefined
    let animation
    let script
    let cancelled = false
    const startAnimation = () => {
      if (cancelled || !window.lottie || !animationContainer.current) return
      try {
        animation = window.lottie.loadAnimation({
          container: animationContainer.current,
          renderer: 'svg',
          loop: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          autoplay: true,
          path: '/animations/Food.json',
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        })
        animation.addEventListener('DOMLoaded', () => setAnimationReady(true))
        animation.addEventListener('data_failed', () => setAnimationFailed(true))
      } catch {
        setAnimationFailed(true)
      }
    }
    if (window.lottie) {
      startAnimation()
    } else {
      script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.13.0/lottie.min.js'
      script.async = true
      script.onload = startAnimation
      script.onerror = () => setAnimationFailed(true)
      document.head.appendChild(script)
    }
    return () => {
      cancelled = true
      if (animation) animation.destroy()
      if (script) script.onload = null
    }
  }, [entering])

  async function submit(event) {
    event.preventDefault()
    setError('')
    const normalized = identifier.trim().toLowerCase()
    let user = ''
    let name = ''
    if (normalized === DEMO_USERNAME.toLowerCase() && password === DEMO_PASSWORD) {
      user = DEMO_USERNAME
      name = 'Juan Flores'
    } else {
      try {
        const accounts = JSON.parse(localStorage.getItem('mundi-demo-accounts') || '[]')
        const account = accounts.find(item => item.email?.toLowerCase() === normalized)
        if (account && account.passwordHash === await hashPassword(password)) {
          user = account.email
          name = account.name
        }
      } catch {
        setError('No se pudieron leer las cuentas guardadas en este navegador.')
        return
      }
    }
    if (!user) {
      setError('El correo o la contraseña no son correctos. Revisá tus datos e intentá nuevamente.')
      return
    }
    sessionStorage.setItem('mundi-demo-user', user)
    sessionStorage.setItem('mundi-demo-name', name)
    if (remember) {
      localStorage.setItem('mundi-demo-user', user)
      localStorage.setItem('mundi-demo-name', name)
    } else {
      localStorage.removeItem('mundi-demo-user')
      localStorage.removeItem('mundi-demo-name')
    }
    playMundiWelcomeSound()
    setEntering(true)
    window.setTimeout(() => navigate('/inicio'), 5000)
  }

  return <>
  {entering && <div className="mundi-entry-screen" role="status" aria-live="polite">
    <div className="mundi-entry-content">
      <div className="mundi-entry-logo">mundi<span>.</span></div>
      <div className={"mundi-entry-animation" + (animationReady ? " is-ready" : "")} ref={animationContainer} aria-label="Animación gastronómica de MUNDI">{(!animationReady || animationFailed) && <span className="mundi-entry-fallback" aria-hidden="true">🍔　🍟　🥞</span>}</div>
      <p className="mundi-entry-kicker">TU MUNDO GASTRONÓMICO</p>
      <h1>¡Qué bueno tenerte de vuelta!</h1>
      <p className="mundi-entry-message">Estamos preparando algo rico para vos...</p>
      <div className="mundi-entry-progress" aria-hidden="true"><span /></div>
      <small>Entrando a MUNDI</small>
    </div>
  </div>}
  <main className="auth-layout">
    <Link to="/" className="auth-back"><ArrowLeft size={18} /> Volver</Link>
    <section className="auth-visual"><span className="brand-mark">mundi<span>.</span></span><div className="auth-visual-content"><span className="eyebrow">TU PRÓXIMO SABOR TE ESPERA</span><h1>Hay un mundo<br />por <em>descubrir.</em></h1><p>Restaurantes, sabores y experiencias para disfrutar cerca tuyo.</p><div className="auth-food-art"><span>🍝</span><span>🥗</span><span>🍰</span></div><div className="auth-visual-caption"><Utensils size={16} /> Explorá. Elegí. Disfrutá.</div></div><span className="auth-visual-footer">MUNDI · DESCUBRÍ TU LUGAR</span></section>
    <section className="auth-form-side"><div className="auth-form-wrap"><span className="auth-mobile-brand brand-mark">mundi<span>.</span></span><span className="eyebrow">QUÉ BUENO TENERTE DE VUELTA</span><h2>Iniciá sesión</h2><p className="auth-intro">Ingresá a tu cuenta y seguí descubriendo nuevos sabores.</p>
      <div className="demo-access"><strong>¿Querés probar MUNDI?</strong><span>Podés ingresar con la cuenta de demostración o crear tu propia cuenta.</span><button type="button" className="demo-fill-button" onClick={() => { setIdentifier(DEMO_USERNAME); setPassword(DEMO_PASSWORD); setError('') }}>Completar acceso de demostración</button></div>
      <form onSubmit={submit} className="auth-form"><label htmlFor="login-identifier">Correo electrónico</label><div className="auth-input-icon"><Mail size={18}/><input id="login-identifier" type="text" autoComplete="username" placeholder="nombre@correo.com o usuario demo" value={identifier} onChange={e => setIdentifier(e.target.value)} required /></div><label htmlFor="login-password">Contraseña</label><div className="auth-password"><Lock size={18} className="auth-password-icon"/><input id="login-password" type={visible ? 'text' : 'password'} autoComplete="current-password" placeholder="Ingresá tu contraseña" value={password} onChange={e => setPassword(e.target.value)} required /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button></div>
        <div className="auth-options"><label className="remember-option"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/> <span>Recordarme en este dispositivo</span></label><button type="button" className="auth-help-link" onClick={() => setHelp(!help)}>¿Olvidaste tu contraseña?</button></div>
        {help && <p className="auth-inline-note" role="status"><CircleHelp size={16}/> Esta versión de demostración no puede enviar enlaces de recuperación. Si olvidaste la clave, esa cuenta local no se puede recuperar.</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}<button className="primary-button auth-submit" type="submit" disabled={entering}>{entering ? "Preparando tu entrada…" : "Ingresar"} <ArrowLeft className="button-arrow" size={18} /></button></form>
      <p className="auth-switch">¿Todavía no tenés cuenta? <Link to="/registro">Crear cuenta</Link></p><p className="demo-note">Versión de demostración. Las cuentas y sesiones se guardan en este navegador; no se sincronizan con otros dispositivos.</p></div></section>
  </main>
  </>
}
