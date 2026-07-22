import Reveal from '../components/Reveal.jsx'
import PillarCard from '../components/PillarCard.jsx'
import CTASection from '../components/CTASection.jsx'
import { educationSolutions, pillars } from '../data/content.js'
import './PageHero.css'
import './Capabilities.css'

export default function Capabilities() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <p className="eyebrow">Capabilities</p>
          <h1>Four capabilities, one connected platform.</h1>
          <p>Everything we build is aimed at the same outcome: information that moves
            freely, so people can make better decisions faster.</p>
        </div>
      </section>

      {/* Education specialisation */}
      <section className="section">
        <div className="container">
          <Reveal as="article" className="feature-card">
            <div className="feature-card__body">
              <p className="eyebrow eyebrow--on-dark">{educationSolutions.eyebrow}</p>
              <h3>{educationSolutions.title}</h3>
              <p>{educationSolutions.intro}</p>
            </div>
            <ul className="feature-card__list">
              {educationSolutions.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Detailed pillars */}
      <section className="section section--alt">
        <div className="container">
          <Reveal as="header" className="section-head">
            <p className="eyebrow">Across every engagement</p>
            <h2>The four capabilities we bring to any sector.</h2>
          </Reveal>
          <div className="cap-grid">
            {pillars.map((p) => (
              <Reveal key={p.key}><PillarCard pillar={p} expanded /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
