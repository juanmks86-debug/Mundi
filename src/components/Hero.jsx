import { useState } from 'react'
import { Search, MapPin, ChevronDown } from 'lucide-react'

const CITIES = ['Perico', 'Monterrico', 'El Carmen', 'Pampa Blanca', 'Alto Comedero']
const CITY_STORAGE_KEY = 'mundi-selected-city'

function getSavedCity() {
  try {
    const saved = localStorage.getItem(CITY_STORAGE_KEY)
    return CITIES.includes(saved) ? saved : 'Perico'
  } catch {
    return 'Perico'
  }
}

function Hero() {
  const [city, setCity] = useState(getSavedCity)

  function handleCityChange(event) {
    const nextCity = event.target.value
    setCity(nextCity)
    try {
      localStorage.setItem(CITY_STORAGE_KEY, nextCity)
    } catch {
      // La selección sigue funcionando durante esta sesión.
    }
  }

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
          <MapPin aria-hidden="true" />
          <label className="city-selector">
            <span className="sr-only">Elegir ciudad</span>
            <select value={city} onChange={handleCityChange} aria-label="Elegir ciudad">
              {CITIES.map((name) => (
                <option key={name} value={name}>{name}, Jujuy</option>
              ))}
            </select>
            <ChevronDown className="city-selector-chevron" aria-hidden="true" />
          </label>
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
