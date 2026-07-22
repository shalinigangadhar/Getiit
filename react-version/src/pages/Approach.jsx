import Reveal from '../components/Reveal.jsx'
import EngagementModels from '../components/EngagementModels.jsx'
import CTASection from '../components/CTASection.jsx'
import { approach, pricing } from '../data/content.js'
import './PageHero.css'
import './Approach.css'

export default function Approach() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <p className="eyebrow">Approach</p>
          <h1>Collaborative by default. Flexible by design.</h1>
          <p>"Working together" isn't a slogan for us — we listen before we propose,
            and we structure engagements around your budget and goals.</p>
        </div>
      </section>

      {/* Steps */}
      <section className="section">
        <div className="container">
          <Reveal as="header" className="section-head">
            <p className="eyebrow">How we work</p>
            <h2>From first conversation to long-term care.</h2>
          </Reveal>
          <ol className="steps">
            {approach.map((s) => (
              <Reveal as="li" className="step" key={s.num}>
                <span className="step__num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Engagement models (interactive) */}
      <section className="section section--alt">
        <div className="container">
          <Reveal as="header" className="section-head">
            <p className="eyebrow">Engagement models</p>
            <h2>Eight ways to work together — pick one, and see what it means.</h2>
          </Reveal>
          <Reveal><EngagementModels /></Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section className="section">
        <div className="container pricing">
          <Reveal as="div" className="pricing__intro">
            <p className="eyebrow">Pricing</p>
            <h2>Pricing you can predict.</h2>
            <p>We keep overheads low and pass the saving on — with clear fees agreed up front.</p>
          </Reveal>
          <Reveal as="ul" className="check-list">
            {pricing.map((p) => <li key={p}>{p}</li>)}
          </Reveal>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
