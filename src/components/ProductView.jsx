import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { amount, money } from '../utils/money'
import { ArrowLeft, ChevronRight, Clock, CreditCard, Heart, Minus, Plus, Share2, ShoppingBag, Utensils, Users, Wallet } from 'lucide-react'


export function ProductView({ product, saved, onBack, onSave, onAdd }) {
  const [qty, setQty] = useState(1)
  const [info, setInfo] = useState('')
  const [left, setLeft] = useState(() => product.timer ? product.timer.split(':').reduce((a, n) => a * 60 + Number(n), 0) : 0)
  useEffect(() => { const t = setInterval(() => setLeft(v => Math.max(0, v - 1)), 1000); return () => clearInterval(t) }, [])
  const two = n => String(Math.floor(n)).padStart(2, '0')
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: product.name, url: window.location.href })
      else { await navigator.clipboard.writeText(window.location.href); setInfo('Enlace copiado.') }
    } catch { setInfo('No se compartió el enlace.') }
  }
  return <div className="pv" role="dialog" aria-label={product.name}>
    <div className="pv-inner">
      <div className="pv-photo"><img src={product.img} alt={product.name} />
        <button aria-label="Volver" onClick={onBack}><ArrowLeft /></button>
        <div><button type="button" className={'favorite-button pv-favorite-button '+(saved?'is-favorite':'')} aria-label={saved?'Quitar de favoritos':'Guardar producto'} aria-pressed={saved} onClick={onSave}><Heart fill={saved ? 'currentColor' : 'none'} /></button><button aria-label="Compartir" onClick={share}><Share2 /></button></div>
      </div>
      {product.timer && <div className="pv-timer">{two(left / 3600)}h {two(left % 3600 / 60)}m {two(left % 60)}s</div>}
      <div className="pv-body">
        <small>Producto de demostración</small>
        <h1>{product.name}</h1>
        <div className="pv-price"><strong>{product.price}</strong><del>{product.old}</del><mark>{product.off}</mark></div>
        <div className="pv-place"><b>{product.place}</b><span>Perico, Jujuy</span></div>
        <div className="pv-hours"><Clock size={18} /> Horario de ejemplo: 09:00 a 16:00 / 19:00 a 00:30</div>
        <h4>Promo solo para</h4><p><span><ShoppingBag size={18} /> Retirar</span><span><Utensils size={18} /> Comer en el local</span></p>
        <h4>Métodos de pago</h4><p><span><Wallet size={18} /> Mercado Pago</span><span><CreditCard size={18} /> Crédito</span><span><CreditCard size={18} /> Débito</span></p>
        <button className="pv-link" onClick={() => setInfo('Esta es una demo: podés armar el carrito, pero no se cobra ni se envía ningún pedido.')}>¿Cómo funcionan las compras?</button>
        {info && <p className="inline-notice">{info}</p>}
      </div>
      <div className="pv-bar">
        <div><button aria-label="Restar" disabled={qty === 1} onClick={() => setQty(qty - 1)}><Minus /></button><b>{qty}</b><button aria-label="Sumar" onClick={() => setQty(qty + 1)}><Plus /></button></div>
        <button onClick={() => onAdd(qty)}>Añadir {money(amount(product.price) * qty)}</button>
      </div>
    </div>
  </div>
}

export function FavEmpty({ type, onBack, onGo }) {
  const local = type === 'locales'
  return <section className="acc-page acc-cart">
    <button className="acc-back" aria-label="Volver" onClick={onBack}><ArrowLeft /></button>
    <h1>{local ? 'Locales' : 'Productos'} favoritos</h1>
    <div className="acc-empty"><span aria-hidden="true">💟</span><h2>Todavía no guardaste {type}</h2><p>{local ? 'Cuando veas uno que te guste, guardalo con el ❤️' : 'Guardá los que más te gustan tocando el ❤️'}</p></div>
    <div className="acc-card"><button onClick={onGo}><i>{local ? '🏪' : '🔥'}</i>{local ? 'Locales cerca mío' : 'Ver Ofertas Hot'}<ChevronRight /></button></div>
  </section>
}

export function ProductRows({ items, onOpen, action }) {
  return <div className="acc-card">{items.map(p => <div className="pv-row" key={p.id}>
    <button onClick={() => onOpen(p.id)}><img src={p.img} alt="" /><span><b>{p.name}</b><small>{p.place} · {p.price}{p.qty ? ' x ' + p.qty : ''}</small></span></button>
    {action && action(p)}
  </div>)}</div>
}

export function ListSheet({ onClose, onCreate }) {
  const [name, setName] = useState('')
  const [type, setType] = useState('locales')
  return createPortal(<div className="sheet-back" onClick={onClose}>
    <form className="sheet" onClick={e => e.stopPropagation()} onSubmit={e => { e.preventDefault(); if (name.trim()) onCreate(name.trim(), type) }}>
      <div className="sheet-head"><button type="button" aria-label="Cerrar" onClick={onClose}><ArrowLeft /></button><h2>Crear lista nueva</h2></div>
      <div className="sheet-note"><Users /> En esta demo la lista se guarda solo en este navegador.</div>
      <label>Nombre<input autoFocus maxLength={50} value={name} onChange={e => setName(e.target.value)} placeholder="Ingresá el nombre de tu lista" /></label>
      <small>{name.length}/50 caracteres</small>
      <h4>¿Qué vas a guardar en esta lista?</h4>
      {[['locales', '🏪', 'Locales'], ['productos', '🍔', 'Productos']].map(([id, icon, label]) =>
        <label className="sheet-option" key={id}><span>{icon}</span>{label}<input type="radio" name="tipo" checked={type === id} onChange={() => setType(id)} /></label>)}
      <button className="sheet-submit" disabled={!name.trim()}>Crear lista</button>
    </form>
  </div>, document.body)
}
