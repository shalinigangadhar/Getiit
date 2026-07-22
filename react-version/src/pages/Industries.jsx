import Reveal from '../components/Reveal.jsx'
import CTASection from '../components/CTASection.jsx'
import { educationDomains, industries } from '../data/content.js'
import './PageHero.css'
import './Industries.css'

export default function Industries() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <p className="eyebrow">Industries & Education</p>
          <h1>Education first — and every sector that learns from it.</h1>
          <p>Our roots are in education technology. The same disciplines carry across
            to any organisation modernising how it operates.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal as="div" className="edu-panel">
            <h2>Six education domains</h2>
            <ul className="tag-list tag-list--light">
              {educationDomains.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal as="header" className="section-head">
            <p className="eyebrow">Beyond education</p>
            <h2>Industries we serve.</h2>
          </Reveal>
          <div className="industry-grid">
            {industries.map((i) => (
              <Reveal as="div" className="industry-chip" key={i}>{i}</Reveal>
            ))}
          </div>
          <p className="industry-note">Automotive delivery experience includes work referenced with Continental and MRF.</p>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
