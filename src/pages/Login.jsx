import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Utensils } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    if (!email.trim() || password.length < 4) {
      setError('Ingresá un correo y una contraseña de al menos 4 caracteres.')
      return
    }
    sessionStorage.setItem('mundi-demo-user', email.trim())
    navigate('/inicio')
  }

  return <main className="auth-layout">
    <Link to="/" className="auth-back"><ArrowLeft size={18} /> Volver</Link>
    <section className="auth-visual"><span className="brand-mark">mundi<span>.</span></span><div className="auth-visual-content"><span className="eyebrow">TU PRÓXIMO SABOR TE ESPERA</span><h1>Hay un mundo<br />por <em>descubrir.</em></h1><p>Restaurantes, sabores y experiencias para disfrutar cerca tuyo.</p><div className="auth-food-art"><span>🍝</span><span>🥗</span><span>🍰</span></div><div className="auth-visual-caption"><Utensils size={16} /> Explorá. Elegí. Disfrutá.</div></div><span className="auth-visual-footer">MUNDI · DESCUBRÍ TU LUGAR</span></section>
    <section className="auth-form-side"><div className="auth-form-wrap"><span className="auth-mobile-brand brand-mark">mundi<span>.</span></span><span className="eyebrow">QUÉ BUENO TENERTE DE VUELTA</span><h2>Iniciá sesión</h2><p className="auth-intro">Ingresá a tu cuenta y seguí descubriendo.</p><form onSubmit={submit} className="auth-form"><label htmlFor="login-email">Correo electrónico</label><input id="login-email" type="email" autoComplete="email" placeholder="nombre@correo.com" value={email} onChange={e => setEmail(e.target.value)} required /><label htmlFor="login-password">Contraseña</label><div className="auth-password"><input id="login-password" type={visible ? 'text' : 'password'} autoComplete="current-password" placeholder="Ingresá tu contraseña" value={password} onChange={e => setPassword(e.target.value)} required /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button></div>{error && <p className="auth-error" role="alert">{error}</p>}<button className="primary-button auth-submit" type="submit">Ingresar <ArrowLeft className="button-arrow" size={18} /></button></form><p className="auth-switch">¿Todavía no tenés cuenta? <Link to="/registro">Crear cuenta</Link></p><p className="demo-note">Demo de MUNDI · Podés ingresar con cualquier correo y contraseña de 4 caracteres o más.</p></div></section>
  </main>
}