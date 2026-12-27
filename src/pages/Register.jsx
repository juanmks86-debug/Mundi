import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, UserRound, Mail, Lock } from 'lucide-react'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  function submit(event) {
    event.preventDefault()
    if (name.trim().length < 2 || password.length < 4) {
      setError('Completá tu nombre y una contraseña de al menos 4 caracteres.')
      return
    }
    sessionStorage.setItem('mundi-demo-user', email.trim())
    sessionStorage.setItem('mundi-demo-name', name.trim())
    navigate('/inicio')
  }
  return <main className="register-page"><Link to="/login" className="auth-back"><ArrowLeft size={18} /> Volver al inicio de sesión</Link><section className="register-card"><span className="brand-mark">mundi<span>.</span></span><span className="eyebrow">SUMATE A MUNDI</span><h1>Creá tu cuenta</h1><p>Prepará tus próximos descubrimientos gastronómicos.</p><form className="auth-form" onSubmit={submit}><label htmlFor="register-name">Nombre y apellido</label><div className="input-with-icon"><UserRound size={18} /><input id="register-name" value={name} onChange={e => setName(e.target.value)} placeholder="Cómo te llamás" required /></div><label htmlFor="register-email">Correo electrónico</label><div className="input-with-icon"><Mail size={18} /><input id="register-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nombre@correo.com" required /></div><label htmlFor="register-password">Contraseña</label><div className="input-with-icon"><Lock size={18} /><input id="register-password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 4 caracteres" required /></div>{error && <p className="auth-error">{error}</p>}<button className="primary-button auth-submit" type="submit">Crear mi cuenta <ArrowLeft className="button-arrow" size={18} /></button></form><p className="auth-switch">¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link></p><p className="demo-note">Registro demostrativo. Los datos se mantienen solo en esta sesión del navegador.</p></section></main>
}