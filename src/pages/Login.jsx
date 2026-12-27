import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Utensils } from 'lucide-react'

const DEMO_USERNAME = '@juanflores29776'
const DEMO_PASSWORD = 'PatoFeliz12@'

async function hashPassword(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(event) {
    event.preventDefault()
    const normalized = username.trim().toLowerCase()
    if (normalized === DEMO_USERNAME.toLowerCase() && password === DEMO_PASSWORD) {
      sessionStorage.setItem('mundi-demo-user', DEMO_USERNAME)
      sessionStorage.setItem('mundi-demo-name', 'Juan Flores')
      navigate('/inicio')
      return
    }
    try {
      const accounts = JSON.parse(localStorage.getItem('mundi-demo-accounts') || '[]')
      const account = accounts.find(item => item.email.toLowerCase() === normalized)
      if (account && account.passwordHash === await hashPassword(password)) {
        sessionStorage.setItem('mundi-demo-user', account.email)
        sessionStorage.setItem('mundi-demo-name', account.name)
        navigate('/inicio')
        return
      }
    } catch {
      setError('No se pudieron leer las cuentas guardadas en este navegador.')
      return
    }
    setError('El correo o la contraseña no son correctos. Revisá tus datos e intentá nuevamente.')
  }

  return <main className="auth-layout">
    <Link to="/" className="auth-back"><ArrowLeft size={18} /> Volver</Link>
    <section className="auth-visual"><span className="brand-mark">mundi<span>.</span></span><div className="auth-visual-content"><span className="eyebrow">TU PRÓXIMO SABOR TE ESPERA</span><h1>Hay un mundo<br />por <em>descubrir.</em></h1><p>Restaurantes, sabores y experiencias para disfrutar cerca tuyo.</p><div className="auth-food-art"><span>🍝</span><span>🥗</span><span>🍰</span></div><div className="auth-visual-caption"><Utensils size={16} /> Explorá. Elegí. Disfrutá.</div></div><span className="auth-visual-footer">MUNDI · DESCUBRÍ TU LUGAR</span></section>
    <section className="auth-form-side"><div className="auth-form-wrap"><span className="auth-mobile-brand brand-mark">mundi<span>.</span></span><span className="eyebrow">QUÉ BUENO TENERTE DE VUELTA</span><h2>Iniciá sesión</h2><p className="auth-intro">Ingresá con las credenciales de demostración para explorar MUNDI.</p><div className="demo-access"><strong>Acceso de demostración</strong><span>Usuario: <b>{DEMO_USERNAME}</b></span><span>Contraseña: <b>{DEMO_PASSWORD}</b></span></div><form onSubmit={submit} className="auth-form"><label htmlFor="login-username">Usuario</label><input id="login-username" type="text" autoComplete="username" placeholder="@tuusuario" value={username} onChange={e => setUsername(e.target.value)} required /><label htmlFor="login-password">Contraseña</label><div className="auth-password"><input id="login-password" type={visible ? 'text' : 'password'} autoComplete="current-password" placeholder="Ingresá tu contraseña" value={password} onChange={e => setPassword(e.target.value)} required /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button></div>{error && <p className="auth-error" role="alert">{error}</p>}<button className="primary-button auth-submit" type="submit">Ingresar <ArrowLeft className="button-arrow" size={18} /></button></form><p className="auth-switch">¿Todavía no tenés cuenta? <Link to="/registro">Crear cuenta</Link></p><p className="demo-note">MUNDI · Versión de demostración. El acceso no utiliza un servidor de autenticación.</p></div></section>
  </main>
}
