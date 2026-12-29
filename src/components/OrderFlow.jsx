import { useMemo, useState } from 'react'
import { ArrowLeft, CheckCircle2, Clock3, MapPin, PackageCheck, Store, Truck, WalletCards } from 'lucide-react'
import { amount, money } from '../utils/money'

const DEMO_PAYMENTS = ['Mercado Pago (simulado)', 'Tarjeta (simulada)', 'Efectivo al retirar (simulado)']
const nextCode = () => String(Math.floor(100000 + Math.random() * 900000))

export function CheckoutView({ items, onBack, onConfirm, userName }) {
  const [delivery, setDelivery] = useState('pickup')
  const [payment, setPayment] = useState(DEMO_PAYMENTS[0])
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + amount(item.price) * item.qty, 0), [items])
  const deliveryFee = delivery === 'delivery' ? 1200 : 0
  const total = subtotal + deliveryFee
  return <section className="acc-page order-flow-page">
    <button className="acc-back" aria-label="Volver al carrito" onClick={onBack}><ArrowLeft /></button>
    <div className="order-flow-heading"><small>ÚLTIMO PASO</small><h1>Confirmar compra</h1><span className="order-demo-pill">SIMULACIÓN · SIN COBRO</span></div>
    <div className="order-flow-card"><h2>Tu pedido</h2>{items.map(item=><div className="order-line" key={item.id}><span>{item.qty} × {item.name}<small>{item.place}</small></span><strong>{money(amount(item.price)*item.qty)}</strong></div>)}<div className="order-line"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="order-line"><span>Envío</span><strong>{deliveryFee?money(deliveryFee):'Gratis'}</strong></div><div className="order-total"><span>Total demostrativo</span><strong>{money(total)}</strong></div></div>
    <div className="order-flow-card"><h2>¿Cómo querés recibirlo?</h2><div className="order-choice-grid"><button type="button" className={delivery==='pickup'?'selected':''} onClick={()=>setDelivery('pickup')}><Store/><b>Retirar en el local</b><small>Presentá tu código de compra</small></button><button type="button" className={delivery==='delivery'?'selected':''} onClick={()=>setDelivery('delivery')}><Truck/><b>Delivery</b><small>Entrega simulada a domicilio</small></button></div>{delivery==='delivery'&&<div className="order-fields"><label>Dirección de entrega<input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Calle, número y barrio" required/></label><label>Teléfono de contacto<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Tu teléfono" inputMode="tel" required/></label></div>}</div>
    <div className="order-flow-card"><h2>Medio de pago</h2><div className="order-payment-list">{DEMO_PAYMENTS.map(option=><label key={option}><input type="radio" name="demo-payment" checked={payment===option} onChange={()=>setPayment(option)}/><WalletCards size={18}/>{option}</label>)}</div><p className="order-demo-disclaimer">No se realizará ningún pago. Las opciones solo representan una experiencia de demostración.</p></div>
    <button className="order-confirm-button" disabled={!items.length||(delivery==='delivery'&&(!address.trim()||!phone.trim()))} onClick={()=>onConfirm({id:'ord-'+Date.now(),code:nextCode(),createdAt:new Date().toISOString(),customer:userName||'Usuario demo',items:items.map(({id,name,place,price,qty})=>({id,name,place,price,qty})),subtotal,deliveryFee,total,delivery,payment,address:address.trim(),phone:phone.trim(),status:'Recibido',demo:true})}>Confirmar pedido de demostración · {money(total)}</button>
  </section>
}

export function OrderConfirmation({ order, onContinue }) {
  return <section className="acc-page order-confirm-page"><div className="order-confirm-icon"><CheckCircle2 size={44}/></div><span className="order-demo-pill">PEDIDO DEMO</span><h1>¡Pedido confirmado!</h1><p>Esta compra es ficticia. No se realizó ningún cobro ni envío real.</p><div className="order-code-card"><small>TU CÓDIGO DE COMPRA</small><strong>{order.code}</strong><span>Mostralo en el local si elegiste retiro.</span></div><div className="order-flow-card"><h2>Resumen</h2><p><b>Modalidad:</b> {order.delivery==='pickup'?'Retiro en el local':'Delivery simulado'}</p><p><b>Pago:</b> {order.payment}</p><p><b>Total:</b> {money(order.total)}</p><p><b>Estado:</b> {order.status}</p></div><button className="order-confirm-button" onClick={onContinue}>Seguir explorando MUNDI</button></section>
}

export function RestaurantDemoPanel({ orders, onBack, onUpdate }) {
  const [code, setCode] = useState('')
  const [feedback, setFeedback] = useState('')
  const update = (order, status) => { onUpdate(order.id,status); setFeedback('Pedido '+order.code+': '+status.toLowerCase()) }
  const validate = () => {
    const found=orders.find(order=>order.code===code.trim())
    if(!found){setFeedback('No encontramos ese código en los pedidos de esta demo.');return}
    if(found.status==='Entregado'){setFeedback('Este código ya fue utilizado.');return}
    update(found,'Entregado')
    setCode('')
  }
  return <section className="acc-page order-flow-page"><button className="acc-back" onClick={onBack} aria-label="Volver"><ArrowLeft/></button><div className="order-flow-heading"><small>HERRAMIENTA DE PRUEBA</small><h1>Panel del restaurante</h1><span className="order-demo-pill">SOLO DEMOSTRACIÓN</span></div><div className="order-flow-card"><h2>Validar código de retiro</h2><div className="order-code-input"><input value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,'').slice(0,6))} inputMode="numeric" maxLength={6} placeholder="Código de 6 dígitos"/><button disabled={code.length!==6} onClick={validate}>Validar</button></div>{feedback&&<p className="order-panel-feedback">{feedback}</p>}</div><h2>Pedidos recibidos <span className="order-count">{orders.length}</span></h2>{orders.length===0?<div className="acc-empty"><span>📋</span><h2>No hay pedidos todavía</h2><p>Cuando confirmes una compra demo, aparecerá acá.</p></div>:orders.map(order=><article className="order-admin-card" key={order.id}><div className="order-admin-top"><div><small>{new Date(order.createdAt).toLocaleString('es-AR')}</small><strong>#{order.code}</strong></div><span>{order.status}</span></div><p>{order.customer} · {order.delivery==='pickup'?'Retiro':'Delivery'}</p>{order.items.map(item=><small key={item.id}>{item.qty} × {item.name}</small>)}<strong>{money(order.total)}</strong><div className="order-admin-actions">{['Recibido','Preparando','Listo','Entregado'].filter(status=>status!==order.status).map(status=><button key={status} onClick={()=>update(order,status)}>{status}</button>)}</div></article>)}</section>
}
