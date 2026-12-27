
import { Link } from 'react-router-dom'
import { Compass, UserRound, Menu } from 'lucide-react'

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        MUNDI<span>.</span>
      </Link>

      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <a href="#categorias">Categorías</a>
        <a href="#restaurantes">Restaurantes</a>
        <a href="#promociones">Promociones</a>
      </nav>

      <div className="nav-actions">
        <Link to="/login" className="login-link">
          Iniciar sesión
        </Link>
        <Link to="/registro" className="register-button">
          Crear cuenta
        </Link>
      </div>

      <button className="mobile-menu" aria-label="Abrir menú">
        <Menu />
      </button>
    </header>
  )
}

export default Navbar
