import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Ingresá tu correo y contraseña para continuar.')
      return
    }
    // Acceso demostrativo: la autenticación real se conectará más adelante.
    sessionStorage.setItem('mundi-demo-user', email.trim())
    navigate('/inicio')
  }

  return (
    <main className="login-screen">
      <Link to="/" className="login-back"><ArrowLeft size={18} /> Volver</Link>
      <div className="login-reference">
        <img src="/login/login_inicio%20de%20sesion.jpg" alt="Diseño de referencia de inicio de sesión de MUNDI" />
      </div>
      <section className="login-panel">
        <span className="login-kicker">BIENVENIDO A MUNDI</span>
        <h1>Iniciar sesión</h1>
        <p>Ingresá a tu cuenta para seguir descubriendo.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" type="email" autoComplete="email" placeholder="tu correo electrónico" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="password">Contraseña</label>
          <div className="password-field">
            <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Tu contraseña" value={password} onChange={(event) => setPassword(event.target.value)} required />
            <button type="button" aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="login-submit" type="submit">Ingresar</button>
        </form>
        <p className="login-register">¿Todavía no tenés cuenta? <Link to="/registro">Crear cuenta</Link></p>
      </section>
    </main>
  )
}
