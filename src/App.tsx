import './App.css'
import { Arrow } from './components/Arrow'
import { BlurText } from './components/BlurText'
import { BookingForm } from './components/BookingForm'
import { HeroVideo } from './components/HeroVideo'
import { address, asset, barbers, formatPrice, hours, services } from './data'

function Wordmark() {
  return (
    <a className="wordmark" href="#inicio">
      CASA<span> FIRME</span>
      <small>Barbearia · desde 1920</small>
    </a>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <p className="announcement">{address.street} · {hours}</p>

      <header className="site-header">
        <Wordmark />
        <nav aria-label="Navegação principal">
          <a href="#casa">A casa</a>
          <a href="#equipe">Quem faz</a>
          <a href="#servicos">Serviços</a>
        </nav>
        <a className="header-cta" href="#agendar">Reservar <Arrow /></a>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <HeroVideo />
          <div className="hero-shade" />
          <div className="smoke smoke-one" />
          <div className="smoke smoke-two" />
          <div className="hero-copy">
            <h1 id="hero-title">
              <BlurText text="O tempo passa." />
              <br />
              <em><BlurText text="O estilo fica." delay={0.35} /></em>
            </h1>
            <p className="hero-description">Uma casa de barbeiros desde 1920. Um corte bem feito não segue tendência: ele acompanha você.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#agendar">Sente na cadeira <Arrow /></a>
              <span className="hero-hours">{hours}</span>
            </div>
          </div>
        </section>

        <section className="intro" id="casa" aria-labelledby="casa-title">
          <h2 id="casa-title">Mais que um corte.<br /><em>Um tempo só seu.</em></h2>
          <div className="intro-body">
            <p>Navalha afiada, toalha quente e conversa sem relógio. Na Casa Firme, mantemos vivo o jeito antigo de cuidar, com técnica, atenção e respeito por cada fio.</p>
            <a className="text-link" href="#servicos">Ver serviços <Arrow /></a>
          </div>
        </section>

        <section className="film-strip" aria-label="O ofício da barbearia">
          <figure className="film-frame film-emblem">
            <img
              src={asset('media/emblema-480.webp')}
              srcSet={`${asset('media/emblema-480.webp')} 480w, ${asset('media/emblema-900.webp')} 900w`}
              sizes="(max-width: 720px) 60vw, 30vw"
              width="900"
              height="900"
              loading="lazy"
              decoding="async"
              alt="Emblema da barbearia: cadeira de barbeiro, tesoura e navalha cruzadas, com um poste listrado de cada lado"
            />
          </figure>
          <blockquote className="film-quote">
            <p>Feito à mão.<br /><em>Feito com tempo.</em></p>
          </blockquote>
          <figure className="film-frame film-detail">
            <img
              src={asset('media/barbeiro1-1600.webp')}
              width="1600"
              height="893"
              loading="lazy"
              decoding="async"
              alt="Close da navalha passando pela espuma no rosto de um cliente"
            />
            <figcaption>A navalha, em detalhe</figcaption>
          </figure>
        </section>

        <section className="team" id="equipe" aria-labelledby="equipe-title">
          <div className="team-heading">
            <h2 id="equipe-title">Boas mãos.<br /><em>Boa conversa.</em></h2>
            <p>Gente de verdade, com anos de cadeira e gosto pelo que faz. O resto a gente conversa enquanto a toalha esquenta.</p>
          </div>
          <ul className="team-grid">
            {barbers.map((barber) => (
              <li className="barber-card" key={barber.id}>
                <figure className="team-portrait">
                  <img
                    src={asset(barber.photo.src)}
                    srcSet={barber.photo.srcSet.map(([path, width]) => `${asset(path)} ${width}w`).join(', ')}
                    sizes="(max-width: 640px) 100vw, 40vw"
                    width={barber.photo.width}
                    height={barber.photo.height}
                    loading="lazy"
                    decoding="async"
                    alt={barber.photo.alt}
                    style={{ objectPosition: barber.photo.focus }}
                  />
                </figure>
                <div className="barber-meta">
                  <h3>{barber.name}</h3>
                  <p>{barber.role}</p>
                  <span>Na casa desde {barber.since}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="services" id="servicos" aria-labelledby="servicos-title">
          <div className="services-intro">
            <h2 id="servicos-title">O essencial,<br /><em>bem feito.</em></h2>
            <p className="services-note">Valores fictícios para esta vitrine.</p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-row" key={service.id}>
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.detail}</p>
                </div>
                <span className="service-duration">{service.duration}</span>
                <strong className="service-price">{formatPrice(service.price)}</strong>
              </article>
            ))}
            <a href="#agendar" className="text-link">Escolher horário <Arrow /></a>
          </div>
        </section>

        <section className="booking" id="agendar" aria-labelledby="agendar-title">
          <div className="booking-grain" />
          <div className="booking-intro">
            <h2 id="agendar-title">Seu lugar<br />é <em>aqui.</em></h2>
            <p>Escolha um horário. O café fica por nossa conta.</p>
            <address className="booking-location">
              {address.street}<br />
              {address.city}<br />
              {hours}<br />
              {address.phone}
            </address>
          </div>
          <BookingForm />
        </section>
      </main>

      <footer className="site-footer">
        <Wordmark />
        <p>O ofício continua.</p>
        <span>Casa Firme é um projeto fictício</span>
      </footer>
    </>
  )
}

export default App
