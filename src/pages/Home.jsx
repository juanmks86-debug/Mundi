
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MobileNav from '../components/MobileNav'

function Home() {
  return (
    <>
      <Navbar />

      <main className="home-page">
        <Hero />

        <section id="explorar" className="placeholder-section">
          <h2>Explorá MUNDI</h2>
          <p>Próximamente descubrirás nuevos sabores.</p>
        </section>

        <section id="mapa" className="placeholder-section">
          <h2>Encontrá lugares cerca tuyo</h2>
        </section>

        <section id="favoritos" className="placeholder-section">
          <h2>Tus favoritos</h2>
        </section>
      </main>

      <MobileNav />
    </>
  )
}

export default Home
