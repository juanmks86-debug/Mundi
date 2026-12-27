
import { Search, MapPin } from 'lucide-react'

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="eyebrow">TU EXPERIENCIA GASTRONÓMICA</span>

        <h1>
          Descubrí sabores.
          <br />
          <span>Viví momentos.</span>
        </h1>

        <p>
          Encontrá restaurantes, descubrí promociones
          y disfrutá lo mejor de tu ciudad.
        </p>

        <div className="search-box">
          <MapPin />
          <span>Perico, Jujuy</span>
          <input
            type="search"
            placeholder="¿Qué tenés ganas de comer?"
          />
          <button aria-label="Buscar">
            <Search />
            Buscar
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
