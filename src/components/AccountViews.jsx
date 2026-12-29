import { useEffect, useState } from 'react'
import { ProductRows } from './ProductView'
import { ArrowLeft, Bell, ChevronRight, CreditCard, FileText, Gift, Headphones, LogOut, MapPin, MessageSquare, Pencil, Settings, ShoppingBag, Star, Store, UserRound, UserPlus } from 'lucide-react'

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


export function ProfileSectionView({ section, onBack }) {
  const [reviews, setReviews] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mundi-profile-reviews') || '[]') } catch { return [] }
  })
  const [place, setPlace] = useState('')
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState(5)
  useEffect(() => { localStorage.setItem('mundi-profile-reviews', JSON.stringify(reviews)) }, [reviews])
  const isPurchases = section === 'Compras'
  const isReviews = section === 'Calificaciones'
  return <section className="acc-page acc-subpage">
    <Back onClick={onBack} />
    <div className="acc-subpage-heading">
      <span className={isPurchases ? 'acc-section-icon purchases' : isReviews ? 'acc-section-icon reviews' : 'acc-section-icon rewards'}>
        {isPurchases ? <ShoppingBag /> : isReviews ? <Star /> : <Gift />}
      </span>
      <div><small>MI CUENTA</small><h1>{section}</h1></div>
    </div>
    {isPurchases && <div className="acc-empty acc-section-empty">
      <span aria-hidden="true">🛍️</span><h2>Todavía no tenés compras</h2>
      <p>Cuando MUNDI incorpore pedidos reales, vas a poder consultar acá tu historial, los locales y el detalle de cada compra.</p>
      <small className="acc-demo-note">Esta versión es una demostración: no procesa pedidos ni pagos.</small>
    </div>}
    {isReviews && <>
      <div className="acc-section-intro"><strong>Compartí tu experiencia</strong><p>Registrá una opinión sobre un local. Se guarda únicamente en este navegador y no se verifica como compra.</p></div>
      <form className="acc-review-form" onSubmit={e => {
        e.preventDefault()
        if (!place.trim() || !comment.trim()) return
        setReviews(current => [{ id: Date.now(), place: place.trim(), comment: comment.trim(), rating, date: new Date().toLocaleDateString('es-AR') }, ...current])
        setPlace(''); setComment(''); setRating(5)
      }}>
        <label htmlFor="acc-review-place">Nombre del local</label>
        <input id="acc-review-place" value={place} onChange={e => setPlace(e.target.value)} placeholder="Ej. La Bonanza" maxLength={60} required />
        <span className="acc-review-label">Tu calificación</span>
        <div className="acc-rating-picker" role="group" aria-label="Elegir calificación">
          {[1,2,3,4,5].map(value => <button key={value} type="button" aria-label={value + ' estrellas'} aria-pressed={rating === value} onClick={() => setRating(value)}><Star fill={value <= rating ? 'currentColor' : 'none'} /></button>)}
        </div>
        <label htmlFor="acc-review-comment">Tu comentario</label>
        <textarea id="acc-review-comment" value={comment} onChange={e => setComment(e.target.value)} placeholder="¿Qué te pareció la comida o la atención?" rows={3} maxLength={400} required />
        <button className="acc-review-submit" type="submit">Publicar calificación</button>
      </form>
      <div className="acc-review-list"><h2>Mis calificaciones <span>{reviews.length}</span></h2>
        {reviews.length ? reviews.map(review => <article className="acc-review-card" key={review.id}>
          <div><strong>{review.place}</strong><small>{review.date}</small></div>
          <div className="acc-review-stars" aria-label={review.rating + ' de 5 estrellas'}>{[1,2,3,4,5].map(n => <Star key={n} size={15} fill={n <= review.rating ? 'currentColor' : 'none'} />)}</div>
          <p>{review.comment}</p><small className="acc-demo-note">Opinión personal · no verificada</small>
          <button type="button" className="acc-review-delete" onClick={() => setReviews(current => current.filter(item => item.id !== review.id))}>Eliminar</button>
        </article>) : <div className="acc-section-empty compact"><span aria-hidden="true">⭐</span><strong>Aún no publicaste calificaciones</strong><p>Tu primera opinión puede ayudar a otros a elegir.</p></div>}
      </div>
    </>}
    {!isPurchases && !isReviews && <div className="acc-rewards-panel">
      <div className="acc-points"><Gift size={30}/><small>TUS PUNTOS</small><strong>0</strong><span>Puntos disponibles</span></div>
      <h2>¡Cada experiencia puede sumar!</h2>
      <p>El programa de premios todavía no está activo. En una próxima etapa podrás acumular puntos y consultar recompensas y canjes.</p>
      <div className="acc-reward-progress"><span>Progreso de recompensas</span><strong>0%</strong><div><i /></div></div>
      <small className="acc-demo-note">No se acreditan puntos ni se realizan canjes en esta demo.</small>
    </div>}
  </section>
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
