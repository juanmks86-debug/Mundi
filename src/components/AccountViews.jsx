import { ProductRows } from './ProductView'
import { ArrowLeft, Bell, ChevronRight, CreditCard, FileText, Headphones, LogOut, MapPin, MessageSquare, Pencil, Settings, Store, UserRound, UserPlus } from 'lucide-react'

function Back({ onClick }) {
  return <button className="acc-back" aria-label="Volver" onClick={onClick}><ArrowLeft /></button>
}

export function CartView({ items, total, onOpen, onRemove, onBack, onOffers, onPlaces }) {
  if (items.length) return <section className="acc-page">
    <Back onClick={onBack} /><h1>Carrito</h1>
    <ProductRows items={items} onOpen={onOpen} action={p => <button className="pv-toggle" onClick={() => onRemove(p.id)}>Quitar</button>} />
    <h2>Total: {total}</h2><p>Demostración: no se cobra ni se envía ningún pedido.</p>
  </section>
  return <section className="acc-page acc-cart">
    <Back onClick={onBack} /><h1>Carrito</h1>
    <div className="acc-empty"><span aria-hidden="true">🛒</span><h2>Tu carrito está vacío</h2><p>Añadí productos y comenzá a comprar</p></div>
    <h3>Explorá nuestras propuestas</h3>
    <div className="acc-card"><button onClick={onOffers}><i>🔥</i>Ver Ofertas Hot<ChevronRight /></button></div>
    <div className="acc-card"><button onClick={onPlaces}><i>🏪</i>Ver Locales<ChevronRight /></button></div>
  </section>
}

export function ProfileView({ name, handle, bio, following, onHelp, onEdit, onSettings, onAction }) {
  return <>
    <div className="acc-cover"><span aria-hidden="true">🥤 🍟 🍔 🍕 🧃</span>
      <button className="acc-support" onClick={onHelp}><Headphones size={18} /> Soporte</button>
      <div><button aria-label="Editar perfil" onClick={onEdit}><Pencil size={20} /></button><button aria-label="Configuración" onClick={onSettings}><Settings size={20} /></button></div>
    </div>
    <div className="acc-page acc-profile">
      <div className="acc-avatar">{name.charAt(0).toUpperCase()}</div>
      <h1>{name}</h1><p>@{handle}</p>{bio && <p>{bio}</p>}
      <div className="acc-follow"><span><b>{following}</b> Seguidos</span><span><b>0</b> Seguidores</span></div>
      <div className="acc-savings"><div><small>DINERO AHORRADO</small><strong>$0</strong><span>¡Empezá a ahorrar!</span></div><i aria-hidden="true">🐷</i></div>
      <div className="acc-actions">{[['🛒', 'Compras'], ['⭐', 'Calificaciones'], ['🎁', 'Premios']].map(([icon, label]) =>
        <button key={label} onClick={() => onAction(label)}><i>{icon}</i>{label}</button>)}</div>
    </div>
  </>
}

export function SettingsView({ onBack, onEdit, onSoon, onLogout }) {
  const groups = [
    ['CUENTA', [[UserRound, 'Información personal', onEdit], [MapPin, 'Direcciones']]],
    ['PREFERENCIAS', [[CreditCard, 'Métodos de pago'], [Bell, 'Notificaciones']]],
    ['OTROS', [[Store, 'Registrar mi negocio'], [MessageSquare, 'Envíanos tus comentarios'], [FileText, 'Términos y condiciones'], [LogOut, 'Cerrar sesión', onLogout]]],
  ]
  return <section className="acc-page">
    <Back onClick={onBack} /><h1>Configuración</h1>
    <div className="acc-invite"><div><strong>Conectá con tus amigos</strong><button onClick={() => onSoon('Invitar amigos')}>Invitar amigos</button></div><UserPlus size={38} /></div>
    {groups.map(([title, rows]) => <div key={title}><h4>{title}</h4><div className="acc-card">{rows.map(([Icon, label, action]) =>
      <button key={label} className={label === 'Cerrar sesión' ? 'danger' : ''} onClick={action || (() => onSoon(label))}><i><Icon size={21} /></i>{label}<ChevronRight /></button>)}</div></div>)}
    <p className="acc-version">Versión demo</p>
  </section>
}
