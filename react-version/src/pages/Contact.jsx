import Reveal from '../components/Reveal.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { brand } from '../data/content.js'
import './PageHero.css'
import './Contact.css'

export default function Contact() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <p className="eyebrow">Contact</p>
          <h1>Start a conversation.</h1>
          <p>Tell us about your institution or organisation and what you're trying to
            change. We'll suggest a realistic path — no obligation.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal as="div" className="contact-details-col">
            <h2>Talk to the team.</h2>
            <ul className="contact-details">
              <li>
                <span className="contact-details__label">Email</span>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </li>
              <li>
                <span className="contact-details__label">Phone</span>
                <a href={`tel:${brand.phoneHref}`}>{brand.phone}</a>
              </li>
              <li>
                <span className="contact-details__label">Office</span>
                <span>{brand.address}</span>
              </li>
              <li>
                <span className="contact-details__label">Online</span>
                <span>{brand.web}</span>
              </li>
            </ul>
          </Reveal>
          <Reveal><ContactForm /></Reveal>
        </div>
      </section>
    </div>
  )
}
