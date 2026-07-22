import { Link } from 'react-router-dom'
import { brand, nav } from '../data/content.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/logo-lockup.png" alt="GETIIT" className="footer-logo" width="150" height="128" />
          <p className="footer-fullname">{brand.full}</p>
          <p className="footer-tagline">{brand.vision.label} &middot; {brand.mission.label}</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <h4>Explore</h4>
          {nav.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </nav>

        <div className="footer-contact">
          <h4>Get in touch</h4>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <a href={`tel:${brand.phoneHref}`}>{brand.phone}</a>
          <span>{brand.address}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {year} {brand.name}. All rights reserved.</p>
        <p>{brand.web}</p>
      </div>
    </footer>
  )
}
