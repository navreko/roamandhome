import { Link } from 'react-router-dom'
import { SITE } from '../data/homeContent'

export function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url('${SITE.heroImage}')` }}
    >
      <div className="hero__veil" aria-hidden />
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__badge">Roam &amp; Home Holidays</p>
          <h1>{SITE.heroTitle}</h1>
          <p className="hero__subtitle">{SITE.heroSubtitle}</p>
          <div className="hero__cta">
            <Link to={SITE.quotePath} className="btn btn--hero-primary">
              Create your quote
            </Link>
            <a
              href={SITE.whatsappUrl}
              className="btn btn--hero-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}