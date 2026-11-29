import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import './App.css'

function BlurText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const reduceMotion = useReducedMotion()
  const words = text.split(' ')

  return (
    <span ref={ref} className="blur-text" aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <motion.span
            className="blur-word"
            key={`${word}-${index}`}
            initial={reduceMotion ? false : { filter: 'blur(10px)', opacity: 0, y: -24 }}
            animate={reduceMotion || inView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : undefined}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : index * 0.18, ease: 'easeOut' }}
          >
            {word}{index < words.length - 1 ? '\u00a0' : ''}
          </motion.span>
        ))}
      </span>
    </span>
  )
}

const services = [
  { number: '01', name: 'Corte clássico', detail: 'Tesoura ou máquina · acabamento à navalha', price: 'R$ 65' },
  { number: '02', name: 'Barba & toalha quente', detail: 'Ritual completo · óleo de cedro', price: 'R$ 50' },
  { number: '03', name: 'O ritual completo', detail: 'Corte, barba e um bom café', price: 'R$ 105' },
]

function App() {
  return (
    <main>
      <div className="announcement">Rua Augusta, 1920 — São Paulo · Ter–Sáb, 10h às 20h</div>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Casa Firme, início">CASA<span> FIRME</span><small>BARBEARIA · DESDE 1924</small></a>
        <nav aria-label="Navegação principal"><a href="#ritual">O ritual</a><a href="#equipe">A casa</a><a href="#servicos">Serviços</a></nav>
        <a className="header-cta" href="#agendar">Reservar horário <span>↗</span></a>
      </header>

      <section className="hero" id="inicio">
        <video className="hero-video" autoPlay muted loop playsInline poster={`${import.meta.env.BASE_URL}Barbeiro1.jpeg`} aria-label="Barbeiro trabalhando">
          <source src={`${import.meta.env.BASE_URL}Videobarbeiro.mp4`} type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="smoke smoke-one" /><div className="smoke smoke-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> UMA CASA DE BARBEIROS, DESDE 1924</p>
          <h1><BlurText text="O tempo passa." /><br /><em><BlurText text="O estilo fica." /></em></h1>
          <p className="hero-description">Um corte bem feito não segue tendência.<br />Ele acompanha você.</p>
          <a className="button button-light" href="#agendar">Sente na cadeira <span>↗</span></a>
        </div>
        <div className="hero-caption"><span>01 — 03</span><span>OFÍCIO, PRESENÇA, TRADIÇÃO</span></div>
        <div className="hero-mark">CF</div>
      </section>

      <section className="intro" id="ritual">
        <div className="section-label"><span>01 / NOSSA FILOSOFIA</span><span>O BOM TRABALHO NÃO TEM PRESSA</span></div>
        <div className="intro-content"><h2>Mais que um corte.<br /><em>Um tempo só seu.</em></h2><div><p>Navalha afiada, toalha quente e conversa sem relógio. Na Casa Firme, mantemos vivo o jeito antigo de cuidar — com técnica, atenção e respeito por cada fio.</p><a className="text-link" href="#servicos">Conheça a casa <span>↗</span></a></div></div>
      </section>

      <section className="film-strip" aria-label="O ofício da barbearia">
        <figure className="film-frame film-frame-featured"><img src={`${import.meta.env.BASE_URL}Fivecon.jpeg`} alt="Detalhe da barbearia Casa Firme" /><figcaption>01 — A CASA, EM DETALHE</figcaption></figure>
        <div className="film-quote"><span>UM OFÍCIO ANTIGO.</span><strong>Feito à mão.<br /><em>Feito com tempo.</em></strong><span>SÃO PAULO · 1924</span></div>
        <figure className="film-frame"><img src={`${import.meta.env.BASE_URL}Barbeiro2.jpeg`} alt="Barbeiro em seu ofício" /><figcaption>02 — O TRABALHO CONTINUA</figcaption></figure>
      </section>

      <section className="barbers" id="equipe">
        <div className="section-label"><span>02 / QUEM FAZ</span><span>MESTRES DO OFÍCIO</span></div>
        <div className="barbers-heading"><h2>Boas mãos.<br /><em>Boa conversa.</em></h2><p>Gente de verdade, com anos de cadeira e gosto pelo que faz. O resto a gente conversa enquanto a toalha esquenta.</p></div>
        <div className="barber-grid">
          <article className="barber-card"><div className="portrait"><img src={`${import.meta.env.BASE_URL}Barbeiro1.jpeg`} alt="Retrato de Augusto, barbeiro" /><span>NA CASA DESDE 2012</span></div><div className="barber-meta"><h3>Augusto Lima</h3><p>Especialista em corte clássico</p><span>01 — MESTRE BARBEIRO</span></div></article>
          <article className="barber-card"><div className="portrait"><img src={`${import.meta.env.BASE_URL}Barbeiro2.jpeg`} alt="Retrato de Bento, barbeiro" /><span>NA CASA DESDE 2016</span></div><div className="barber-meta"><h3>Bento Rocha</h3><p>Especialista em barba & navalha</p><span>02 — MESTRE BARBEIRO</span></div></article>
        </div>
      </section>

      <section className="services" id="servicos">
        <div className="section-label"><span>03 / A CADEIRA É SUA</span><span>SEM PRESSA. SEM SURPRESA.</span></div>
        <div className="services-layout"><div><h2>O essencial,<br /><em>bem feito.</em></h2><p className="services-note">Valores fictícios para esta vitrine. Cada serviço inclui atenção de verdade.</p></div>
          <div className="service-list">{services.map((service) => <article className="service-row" key={service.number}><span className="service-number">{service.number}</span><div><h3>{service.name}</h3><p>{service.detail}</p></div><strong>{service.price}</strong></article>)}<a href="#agendar" className="text-link">Ver horários disponíveis <span>↗</span></a></div>
        </div>
      </section>

      <section className="booking" id="agendar"><div className="booking-grain" /><p className="eyebrow"><span /> A CADEIRA ESTÁ ESPERANDO</p><h2>Seu lugar<br />é <em>aqui.</em></h2><p>Escolha um horário. O café fica por nossa conta.</p><a className="button button-light" href="mailto:oi@casafirme.example?subject=Agendamento%20Casa%20Firme">Reservar meu horário <span>↗</span></a><div className="booking-location">R. Augusta, 1920 · Consolação<br />São Paulo — SP · (11) 3333-1924</div></section>

      <footer><a className="wordmark" href="#inicio">CASA<span> FIRME</span><small>BARBEARIA · DESDE 1924</small></a><p>O ofício continua.</p><span>© 2025 CASA FIRME · PROJETO FICTÍCIO</span></footer>
    </main>
  )
}

export default App
