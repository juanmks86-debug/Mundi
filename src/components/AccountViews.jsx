import { useEffect, useState } from 'react'
import { ProductRows } from './ProductView'
import { ArrowLeft, Bell, ChevronRight, CreditCard, FileText, Gift, Headphones, LogOut, MapPin, MessageSquare, Pencil, Settings, ShoppingBag, Star, Store, UserRound, UserPlus } from 'lucide-react'

function Back({ onClick }) {
  return <button className="acc-back" aria-label="Volver" onClick={onClick}><ArrowLeft /></button>
}

export function CartView({ items, total, onOpen, onRemove, onBack, onOffers, onPlaces, onCheckout }) {
  if (items.length) return <section className="acc-page">
    <Back onClick={onBack} /><h1>Carrito</h1>
    <ProductRows items={items} onOpen={onOpen} action={p => <button className="pv-toggle" onClick={() => onRemove(p.id)}>Quitar</button>} />
    <h2>Total: {total}</h2><p>Compra 100% demostrativa: no se cobra ni se envía ningún pedido real.</p><button className="order-confirm-button" onClick={onCheckout}>Continuar con la compra</button>
  </section>
  return <section className="acc-page acc-cart">
    <Back onClick={onBack} /><h1>Carrito</h1>
    <div className="acc-empty"><span aria-hidden="true">🛒</span><h2>Tu carrito está vacío</h2><p>Añadí productos y comenzá a comprar</p></div>
    <h3>Explorá nuestras propuestas</h3>
    <div className="acc-card"><button onClick={onOffers}><i>🔥</i>Ver Ofertas Hot<ChevronRight /></button></div>
    <div className="acc-card"><button onClick={onPlaces}><i>🏪</i>Ver Locales<ChevronRight /></button></div>
  </section>
}

export function ProfileView({ name, handle, bio, onHelp, onEdit, onSettings, onAction }) {
  const savingsBalance = readSavings().balance
  const [animatedSavings, setAnimatedSavings] = useState(0)
  useEffect(() => {
    let frame
    const startedAt = performance.now()
    const duration = 1400
    const animate = now => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setAnimatedSavings(Math.round(savingsBalance * eased))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [savingsBalance])
  const formattedSavings = new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(animatedSavings)
  return <>
    <div className="acc-cover"><span aria-hidden="true">🥤 🍟 🍔 🍕 🧃</span>
      <button className="acc-support" onClick={onHelp}><Headphones className="acc-support-icon" size={18} /> Soporte</button>
      <div><button className="acc-tool-button acc-edit-button" aria-label="Editar perfil" onClick={onEdit}><Pencil size={20} /></button><button className="acc-tool-button acc-settings-button" aria-label="Configuración" onClick={onSettings}><Settings size={20} /></button></div>
    </div>
    <div className="acc-page acc-profile">
      <div className="acc-avatar"><span>{name.charAt(0).toUpperCase()}</span><img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Foto de perfil de demostración" onError={e=>{e.currentTarget.style.display='none'}}/><small>DEMO</small></div>
      <h1>{name}</h1><p>@{handle}</p>{bio && <p>{bio}</p>}
      <div className="acc-follow"><span><b>128</b> Seguidos</span><span><b>346</b> Seguidores</span></div><small className="acc-follow-demo">Cifras ilustrativas · DEMO</small>
      <button type="button" className="acc-savings" onClick={() => onAction('Ahorros')} aria-label="Ver y registrar ahorros"><div><small>SALDO DE AHORRO</small><strong className="acc-savings-counter" aria-live="off">{formattedSavings}</strong><span>¡Seguí sumando ahorros!</span></div><i className="acc-savings-piggy" aria-hidden="true">🐷</i></button>
      <div className="acc-actions">{[['🛒', 'Compras'], ['⭐', 'Calificaciones'], ['🎁', 'Premios']].map(([icon, label]) =>
        <button key={label} onClick={() => onAction(label)}><i>{icon}</i>{label}</button>)}</div>
    </div>
  </>
}


function readSavings() {
  try {
    const saved = JSON.parse(localStorage.getItem('mundi-profile-savings') || 'null')
    if (saved && typeof saved.balance === 'number' && Array.isArray(saved.entries)) return saved
  } catch {
    // Si el almacenamiento está dañado, se utiliza el saldo inicial de demostración.
  }
  return { balance: 100000, entries: [{ id: 'initial', amount: 100000, type: 'initial', date: new Date().toLocaleDateString('es-AR'), note: 'Saldo inicial de demostración' }] }
}

function SavingsView({ onBack }) {
  const [savings, setSavings] = useState(readSavings)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [displayBalance, setDisplayBalance] = useState(savings.balance)
  useEffect(() => { localStorage.setItem('mundi-profile-savings', JSON.stringify(savings)) }, [savings])
  useEffect(() => {
    let frame
    const start = performance.now()
    const from = displayBalance
    const to = savings.balance
    const tick = now => {
      const progress = Math.min((now - start) / 650, 1)
      setDisplayBalance(Math.round(from + (to - from) * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [savings.balance])
  const money = value => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value)
  return <section className="acc-page acc-subpage">
    <Back onClick={onBack} />
    <div className="acc-subpage-heading"><span className="acc-section-icon rewards">🐷</span><div><small>MI CUENTA</small><h1>Mis ahorros</h1></div></div>
    <div className="acc-savings-detail"><small>SALDO DE AHORRO</small><strong key={savings.balance}>{money(displayBalance)}</strong><span>Tu progreso personal en MUNDI</span></div>
    <div className="acc-section-intro"><strong>Registrar un nuevo ahorro</strong><p>Sumá el importe que quieras llevar en tu contador.</p></div>
    <form className="acc-review-form" onSubmit={e => {
      e.preventDefault()
      const value = Math.round(Number(amount))
      if (!Number.isFinite(value) || value <= 0) return
      setSavings(current => ({ balance: current.balance + value, entries: [{ id: Date.now(), amount: value, type: 'deposit', date: new Date().toLocaleDateString('es-AR'), note: note.trim() || 'Ahorro registrado' }, ...current.entries] }))
      setAmount(''); setNote('')
    }}>
      <label htmlFor="acc-saving-amount">Importe en pesos</label>
      <input id="acc-saving-amount" type="number" min="1" step="1" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Ej. 5000" required />
      <label htmlFor="acc-saving-note">Descripción (opcional)</label>
      <input id="acc-saving-note" value={note} onChange={e => setNote(e.target.value)} maxLength={70} placeholder="Ej. Ahorro de la semana" />
      <button className="acc-review-submit" type="submit">＋ Agregar ahorro</button>
    </form>
    <div className="acc-review-list"><h2>Historial <span>{savings.entries.length}</span></h2>
      {savings.entries.map(entry => <article className="acc-review-card" key={entry.id}><div><strong>{entry.note}</strong><small>{entry.date}</small></div><p className="acc-saving-entry">{entry.type === 'initial' ? 'Saldo inicial' : '+' + money(entry.amount)}</p></article>)}
    </div>
    <small className="acc-demo-note">Saldo ilustrativo de demostración. No es dinero disponible, no permite retiros y no está vinculado a una cuenta bancaria ni a Mercado Pago.</small>
  </section>
}

export function ProfileSectionView({ section, onBack, orders = [] }) {
  const [reviews, setReviews] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mundi-profile-reviews') || '[]') } catch { return [] }
  })
  const [place, setPlace] = useState('')
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState(5)
  useEffect(() => { localStorage.setItem('mundi-profile-reviews', JSON.stringify(reviews)) }, [reviews])
  if (section === 'Ahorros') return <SavingsView onBack={onBack} />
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
    {isPurchases && (orders.length ? <div className="demo-purchase-history">{orders.map(order=><article className="order-admin-card" key={order.id}><div className="order-admin-top"><div><small>{new Date(order.createdAt).toLocaleString('es-AR')}</small><strong>Código #{order.code}</strong></div><span>{order.status}</span></div>{order.items.map(item=><small key={item.id}>{item.qty} × {item.name} · {item.place}</small>)}<strong>{new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(order.total)}</strong><p>{order.delivery==='pickup'?'Retiro en el local':'Delivery simulado'} · {order.payment}</p><small className="acc-demo-note">Compra ficticia · DEMO</small></article>)}</div> : <div className="acc-empty acc-section-empty"><span aria-hidden="true">🛍️</span><h2>Todavía no tenés compras</h2><p>Cuando confirmes un pedido de demostración, vas a encontrar acá el código, el estado y el detalle.</p><small className="acc-demo-note">No se realizan cobros ni envíos reales.</small></div>)}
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

export function SettingsView({ onBack, onEdit, onSoon, onLogout, onRestaurantPanel }) {
  const groups = [
    ['CUENTA', [[UserRound, 'Información personal', onEdit], [MapPin, 'Direcciones']]],
    ['PREFERENCIAS', [[CreditCard, 'Métodos de pago'], [Bell, 'Notificaciones']]],
    ['OTROS', [[Store, 'Panel del restaurante (DEMO)', onRestaurantPanel], [Store, 'Registrar mi negocio'], [MessageSquare, 'Envíanos tus comentarios'], [FileText, 'Términos y condiciones'], [LogOut, 'Cerrar sesión', onLogout]]],
  ]
  return <section className="acc-page">
    <Back onClick={onBack} /><h1>Configuración</h1>
    <div className="acc-invite"><div><strong>Conectá con tus amigos</strong><button onClick={() => onSoon('Invitar amigos')}>Invitar amigos</button></div><UserPlus size={38} /></div>
    {groups.map(([title, rows]) => <div key={title}><h4>{title}</h4><div className="acc-card">{rows.map(([Icon, label, action]) =>
      <button key={label} className={label === 'Cerrar sesión' ? 'danger' : ''} onClick={action || (() => onSoon(label))}><i><Icon size={21} /></i>{label}<ChevronRight /></button>)}</div></div>)}
    <p className="acc-version">Versión demo</p>
  </section>
}
