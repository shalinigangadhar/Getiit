import { Link } from 'react-router-dom'
import FlameIcon from './FlameIcon.jsx'
import './Logo.css'

/** Logo — flame mark + wordmark, links home. */
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="GETIIT home">
      <FlameIcon size={34} unique="logo" className="logo__mark" />
      <span className="logo__name">GET<span className="logo__accent">IIT</span></span>
    </Link>
  )
}
