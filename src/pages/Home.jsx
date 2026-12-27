import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, MapPin, SlidersHorizontal, Heart, Star, Clock3, ChevronRight, Home as HomeIcon, Compass, TicketPercent, UserRound, Utensils, X } from 'lucide-react'

const categories = [{name:'Todos',emoji:'✨'},{name:'Hamburguesas',emoji:'🍔'},{name:'Pizza',emoji:'🍕'},{name:'Café',emoji:'☕'},{name:'Comida saludable',emoji:'🥗'},{name:'Postres',emoji:'🍰'}]
const restaurants = [
 {id:1,name:'La Esquina del Sabor',type:'Hamburguesas · Comida rápida',rating:'4.8',time:'20–30 min',price:'$$',emoji:'🍔',tone:'restaurant-gold',offer:'20% OFF'},
 {id:2,name:'Masa Madre',type:'Pizza · Italiana',rating:'4.9',time:'25–35 min',price:'$$',emoji:'🍕',tone:'restaurant-red',offer:'Combo especial'},
 {id:3,name:'Verde Lima',type:'Saludable · Bowls',rating:'4.7',time:'15–25 min',price:'$',emoji:'🥑',tone:'restaurant-green',offer:''},
 {id:4,name:'Café de Barrio',type:'Café · Pastelería',rating:'4.6',time:'10–20 min',price:'$',emoji:'☕',tone:'restaurant-coffee',offer:'2x1 en cafés'},
]
const nav = [{label:'Inicio',icon:HomeIcon},{label:'Explorar',icon:Compass},{label:'Promos',icon:TicketPercent},{label:'Perfil',icon:UserRound}]

export default function Home() {
 const [query,setQuery]=useState('')
 const [category,setCategory]=useState('Todos')
 const [favorites,setFavorites]=useState([])
 const [active,setActive]=useState('Inicio')
 const [notice,setNotice]=useState('')
 const navigate=useNavigate()
 const user=sessionStorage.getItem('mundi-demo-user')
 const displayName=sessionStorage.getItem('mundi-demo-name') || (user ? user.split('@')[0] : '¡Hola!')
 const filtered=useMemo(()=>restaurants.filter(r=>(category==='Todos'||r.type.toLowerCase().includes(category.toLowerCase().replace('comida saludable','saludable'))||r.name.toLowerCase().includes(category.toLowerCase()))&&(r.name.toLowerCase().includes(query.toLowerCase())||r.type.toLowerCase().includes(query.toLowerCase()))),[category,query])
 function toggleFavorite(id){setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}
 function selectNav(label){setActive(label);if(label==='Perfil'&&!user)navigate('/login');else if(label==='Promos')document.getElementById('promociones')?.scrollIntoView({behavior:'smooth'});else if(label==='Explorar')document.getElementById('restaurantes')?.scrollIntoView({behavior:'smooth'});else window.scrollTo({top:0,behavior:'smooth'})}
 return <div className="app-shell">
  <header className="app-header"><Link to="/inicio" className="brand-mark">mundi<span>.</span></Link><div className="header-location"><MapPin size={16}/><span><small>Tu ubicación</small><strong>Perico, Jujuy</strong></span></div><div className="header-user"><span className="user-avatar">{displayName.charAt(0).toUpperCase()}</span><span className="user-greeting"><small>Bienvenido/a</small><strong>{displayName}</strong></span><button className="header-profile" onClick={()=>navigate(user?'/login':'/login')} aria-label="Cuenta"><UserRound size={19}/></button></div></header>
  <main className="discovery-main">
   <section className="home-welcome"><div><span className="eyebrow">TU CIUDAD, MUCHOS SABORES</span><h1>¿Qué se te antoja <em>hoy?</em></h1><p>Descubrí lugares para disfrutar algo rico.</p></div><div className="welcome-sticker" aria-hidden="true">🍽️</div></section>
   <section className="discovery-search"><Search size={20}/><input aria-label="Buscar restaurantes o comidas" placeholder="Buscá restaurantes, comidas..." value={query} onChange={e=>setQuery(e.target.value)}/><button aria-label="Filtros" onClick={()=>setNotice('Elegí una categoría para filtrar los lugares disponibles.')}><SlidersHorizontal size={19}/></button></section>
   {notice&&<div className="inline-notice">{notice}<button onClick={()=>setNotice('')} aria-label="Cerrar"><X size={15}/></button></div>}
   <section className="category-section" id="categorias"><div className="section-heading"><div><span className="eyebrow">EXPLORÁ POR TUS GUSTOS</span><h2>Categorías</h2></div><button className="text-action" onClick={()=>setCategory('Todos')}>Ver todas <ChevronRight size={16}/></button></div><div className="category-list">{categories.map(c=><button key={c.name} onClick={()=>setCategory(c.name)} className={'category-pill '+(category===c.name?'selected':'')}><span>{c.emoji}</span>{c.name}</button>)}</div></section>
   <section className="promo-section" id="promociones"><div className="promo-copy"><span className="promo-label">MUNDI TE RECOMIENDA</span><h2>Un antojo merece<br/>un buen descuento.</h2><p>Descubrí propuestas especiales cerca tuyo.</p><button onClick={()=>{setCategory('Todos');document.getElementById('restaurantes')?.scrollIntoView({behavior:'smooth'})}}>Explorar promociones <ChevronRight size={16}/></button></div><div className="promo-illustration" aria-hidden="true"><span>🍟</span><span>🥤</span><b>20%<small>OFF</small></b></div></section>
   <section className="restaurant-section" id="restaurantes"><div className="section-heading"><div><span className="eyebrow">LUGARES PARA VOS</span><h2>{query?'Resultados de búsqueda':'Cerca de vos'}</h2></div><span className="results-count">{filtered.length} lugares</span></div><div className="restaurant-grid">{filtered.map(r=><article className="restaurant-card" key={r.id}><div className={'restaurant-cover '+r.tone}><span className="restaurant-emoji">{r.emoji}</span>{r.offer&&<span className="restaurant-offer">{r.offer}</span>}<button className={'favorite-button '+(favorites.includes(r.id)?'is-favorite':'')} onClick={()=>toggleFavorite(r.id)} aria-label={favorites.includes(r.id)?'Quitar de favoritos':'Agregar a favoritos'}><Heart size={18} fill={favorites.includes(r.id)?'currentColor':'none'}/></button></div><div className="restaurant-info"><div className="restaurant-title-row"><h3>{r.name}</h3><span className="restaurant-rating"><Star size={14} fill="currentColor"/>{r.rating}</span></div><p>{r.type}</p><div className="restaurant-meta"><span><Clock3 size={14}/>{r.time}</span><span>{r.price}</span><span><MapPin size={13}/>Perico</span></div></div></article>)}</div>{filtered.length===0&&<div className="empty-results"><span>🔎</span><h3>No encontramos resultados</h3><p>Probá con otra comida o categoría.</p><button onClick={()=>{setQuery('');setCategory('Todos')}}>Limpiar búsqueda</button></div>}</section>
   <section className="favorites-strip"><div><Heart size={20}/><div><strong>Tus lugares favoritos</strong><span>{favorites.length?favorites.length+' lugares guardados':'Guardá los lugares que más te gusten.'}</span></div></div><button onClick={()=>setNotice(favorites.length?'Tus favoritos están marcados con el corazón.':'Todavía no guardaste favoritos. Tocá el corazón de un restaurante.')}>Ver favoritos <ChevronRight size={16}/></button></section>
  </main>
  <nav className="bottom-nav" aria-label="Navegación principal">{nav.map(item=>{const Icon=item.icon;return <button key={item.label} className={active===item.label?'active':''} onClick={()=>selectNav(item.label)}><Icon size={21}/><span>{item.label}</span></button>})}</nav>
 </div>
}