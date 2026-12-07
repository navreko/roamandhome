import { Link } from 'react-router-dom'
import { SITE } from '../data/homeContent'

export function BrandLogo({ onClick, className = '' }) {
  return (
    <Link
      to="/"
      className={`brand-logo ${className}`.trim()}
      onClick={onClick}
      aria-label="Roam and Home Holidays — Home"
    >
      <span className="brand-logo__mark">
        <img src={SITE.logoMark} alt="" width={48} height={48} />
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">Roam &amp; Home</span>
        <span className="brand-logo__tag">Luxury Travel Experiences</span>
      </span>
    </Link>
  )
}