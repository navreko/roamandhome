import { Link } from 'react-router-dom'
import { SITE } from '../data/homeContent'

const LOGO_SRC = SITE.logoMarkLocal || SITE.logoMark

export function BrandLogo({ onClick, className = '', layout = 'default' }) {
  const isHeader = layout === 'header'

  return (
    <Link
      to="/"
      className={`brand-logo${isHeader ? ' brand-logo--header' : ''} ${className}`.trim()}
      onClick={onClick}
      aria-label="Roam and Home Holidays — Home"
    >
      {isHeader ? (
        <img
          className="brand-logo__wide"
          src={LOGO_SRC}
          alt=""
          width={300}
          height={300}
          decoding="async"
          fetchPriority="high"
        />
      ) : null}
      <span className="brand-logo__mark">
        <img
          src={LOGO_SRC}
          alt=""
          width={96}
          height={96}
          decoding="async"
          fetchPriority={isHeader ? 'low' : 'high'}
        />
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">Roam &amp; Home</span>
        <span className="brand-logo__tag">Luxury Travel Experiences</span>
      </span>
    </Link>
  )
}