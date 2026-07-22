import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import PillarCard from '../components/PillarCard.jsx'
import CTASection from '../components/CTASection.jsx'
import { hero, trust, educationSolutions, pillars, differentiators } from '../data/content.js'
import './Home.css'

export default function Home() {
  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 className="hero__title">{hero.title}</h1>
            <p className="hero__lead">{hero.lead}</p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to={hero.ctaPrimary.to}>{hero.ctaPrimary.label}</Link>
              <Link className="btn btn--ghost" to={hero.ctaSecondary.to}>{hero.ctaSecondary.label}</Link>
            </div>
            <ul className="hero__support">
              {hero.support.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__flame-ring">
              <img src="/logo-icon.png" alt="" className="hero__flame" width="230" height="440" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="trust" aria-label="At a glance">
        <div className="container trust__grid">
          {trust.map((t) => (
            <div className="trust__item" key={t.strong}>
              <strong>{t.strong}</strong><span>{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Education specialisation */}
      <section className="section">
        <div className="container">
          <Reveal as="header" className="section-head section-head--split">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>Technology that connects how you teach and how you run.</h2>
            </div>
            <p className="section-head__aside">We start with education, then bring the same four capabilities to any organisation ready to modernise.</p>
          </Reveal>

          <Reveal as="article" className="feature-card">
            <div className="feature-card__body">
              <p className="eyebrow eyebrow--on-dark">{educationSolutions.eyebrow}</p>
              <h3>{educationSolutions.title}</h3>
              <p>{educationSolutions.intro}</p>
              <Link className="btn btn--ghost feature-card__link" to="/capabilities">See all capabilities</Link>
            </div>
            <ul className="feature-card__list">
              {educationSolutions.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </Reveal>

          <div className="pillar-grid">
            {pillars.map((p) => (
              <Reveal key={p.key}><PillarCard pillar={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why GETIIT preview */}
      <section className="section section--alt">
        <div className="container">
          <Reveal as="header" className="section-head">
            <p className="eyebrow">Why GETIIT</p>
            <h2>We measure ourselves by your results — not by hours billed.</h2>
          </Reveal>
          <div className="why-grid">
            {differentiators.map((d) => (
              <Reveal as="article" className="why-item" key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose — editorial pull-quote (vision + mission, in the brand's own words) */}
      <section className="section purpose">
        <Reveal as="div" className="container purpose__inner">
          <span className="purpose__rule" aria-hidden="true" />
          <p className="eyebrow">Our purpose</p>
          <blockquote className="pullquote">
            We enable clients to <em>transform and perform</em> through technology —
            giving them the freedom to achieve superior results.
          </blockquote>
          <p className="purpose__labels">Enabling Freedom · Enabling Transformation</p>
        </Reveal>
      </section>

      <CTASection />
    </div>
  )
}
