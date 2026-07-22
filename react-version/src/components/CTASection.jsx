import { Link } from 'react-router-dom'
import './CTASection.css'

/** CTASection — clean closing call to action (reused across pages). */
export default function CTASection() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div className="cta__text">
          <p className="eyebrow eyebrow--on-dark">Get started</p>
          <h2>Ready to enable your transformation?</h2>
        </div>
        <Link className="btn btn--primary" to="/contact">Start a conversation</Link>
      </div>
    </section>
  )
}
