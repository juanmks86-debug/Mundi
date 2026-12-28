import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, UserRound, Mail, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [confirmVisible, setConfirmVisible] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const strength = useMemo(() => {
    let score = 0
    if (password.length >= 8) score++
    if (/[A-Z]/.test(password)) score++
    if (/[a-z]/.test(password)) score++
    if (/\d/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    return score
  }, [password])
  const strengthLabel = !password ? 'Ingresá una contraseña' : strength <= 2 ? 'Baja' : strength <= 4 ? 'Media' : 'Alta'

  async function submit(event) {
    event.preventDefault()
    setError('')
    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    if (cleanName.length < 2) return setError('Ingresá tu nombre y apellido.')
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
      return setError('Usá al menos 8 caracteres, con mayúscula, minúscula y un número.')
    }
    if (password !== confirmPassword) return setError('Las contraseñas no coinciden. Revisá ambos campos.')
    try {
      const accounts = JSON.parse(localStorage.getItem('mundi-demo-accounts') || '[]')
      if (accounts.some(account => account.email?.toLowerCase() === cleanEmail)) {
        setError('Ya existe una cuenta con ese correo. Iniciá sesión.')
        return
      }
      const bytes = new TextEncoder().encode(password)
      const digest = await crypto.subtle.digest('SHA-256', bytes)
      const passwordHash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
      localStorage.setItem('mundi-demo-accounts', JSON.stringify([...accounts, { email: cleanEmail, name: cleanName, passwordHash }]))
      sessionStorage.setItem('mundi-demo-user', cleanEmail)
      sessionStorage.setItem('mundi-demo-name', cleanName)
      navigate('/inicio')
    } catch {
      setError('No se pudo crear la cuenta en este navegador. Verificá que el almacenamiento esté habilitado.')
    }
  }
  return <main className="register-page"><Link to="/login" className="auth-back"><ArrowLeft size={18} /> Volver al inicio de sesión</Link><section className="register-card"><span className="brand-mark">mundi<span>.</span></span><span className="eyebrow">SUMATE A MUNDI</span><h1>Creá tu cuenta</h1><p>Prepará tus próximos descubrimientos gastronómicos.</p>
    <form className="auth-form" onSubmit={submit}>
      <label htmlFor="register-name">Nombre y apellido</label><div className="input-with-icon"><UserRound size={18} /><input id="register-name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Cómo te llamás" minLength={2} maxLength={60} required /></div>
      <label htmlFor="register-email">Correo electrónico</label><div className="input-with-icon"><Mail size={18} /><input id="register-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nombre@correo.com" required /></div>
      <label htmlFor="register-password">Contraseña</label><div className="input-with-icon auth-register-password"><Lock size={18} /><input id="register-password" type={visible ? 'text' : 'password'} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Creá una contraseña segura" minLength={8} required /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div>
      <div className="password-strength" aria-live="polite"><div className="strength-track"><span style={{width: (strength * 20) + '%'}} data-strength={strength}/></div><small>Seguridad: <strong>{strengthLabel}</strong></small></div>
      <label htmlFor="register-confirm">Confirmar contraseña</label><div className="input-with-icon auth-register-password"><Lock size={18} /><input id="register-confirm" type={confirmVisible ? 'text' : 'password'} autoComplete="new-password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Repetí tu contraseña" required /><button type="button" onClick={() => setConfirmVisible(!confirmVisible)} aria-label={confirmVisible ? 'Ocultar confirmación' : 'Mostrar confirmación'}>{confirmVisible ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div>
      {confirmPassword && <p className={password === confirmPassword ? 'password-match is-valid' : 'password-match'}>{password === confirmPassword ? <CheckCircle2 size={15}/> : <Lock size={15}/>} {password === confirmPassword ? 'Las contraseñas coinciden' : 'Las contraseñas todavía no coinciden'}</p>}
      {error && <p className="auth-error" role="alert">{error}</p>}<button className="primary-button auth-submit" type="submit">Crear mi cuenta <ArrowLeft className="button-arrow" size={18} /></button>
    </form><p className="auth-switch">¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link></p><p className="demo-note">Registro de demostración local. La cuenta se guarda en este navegador y no se sincroniza con otros dispositivos.</p></section></main>
}
