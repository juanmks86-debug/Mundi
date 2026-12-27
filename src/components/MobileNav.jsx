
import { NavLink } from 'react-router-dom'
import {
  Home,
  Search,
  MapPin,
  Heart,
  UserRound
} from 'lucide-react'

const items = [
  { label: 'Inicio', icon: Home, to: '/' },
  { label: 'Explorar', icon: Search, to: '/explorar' },
  { label: 'Mapa', icon: MapPin, to: '/mapa' },
  { label: 'Favoritos', icon: Heart, to: '/favoritos' },
  { label: 'Perfil', icon: UserRound, to: '/login' }
]

function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Navegación principal">
      {items.map((item) => {
        const Icon = item.icon

        return (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `mobile-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={22} strokeWidth={2} />
            <span>{item.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}

export default MobileNav
