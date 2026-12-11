import { Link } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'
import { SectionNavLink } from './SectionNavLink'
import {
  footerAbout,
  footerExperiences,
  SITE,
} from '../data/homeContent'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand-block">
          <BrandLogo className="site-footer__brand" />
          <p className="site-footer__tagline">
            Curated family and group getaways — flights, hotels, and experiences
            planned around your comfort.
          </p>
          <div className="site-footer__actions">
            <Link to={SITE.quotePath} className="site-footer__cta">
              Get a quote
            </Link>
            <a
              className="site-footer__social"
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconInstagram />
              Instagram
            </a>
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Experiences">
          <p className="site-footer__nav-title">Experiences</p>
          <ul className="site-footer__links">
            {footerExperiences.map((item) => (
              <li key={item.sectionId || item.to}>
                {item.to ? (
                  <SectionNavLink to={item.to}>{item.label}</SectionNavLink>
                ) : (
                  <SectionNavLink sectionId={item.sectionId}>
                    {item.label}
                  </SectionNavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__nav" aria-label="About">
          <p className="site-footer__nav-title">About</p>
          <ul className="site-footer__links">
            <li>
              <SectionNavLink sectionId="packages">Browse packages</SectionNavLink>
            </li>
            <li>
              <SectionNavLink to={SITE.quotePath}>Create your quote</SectionNavLink>
            </li>
            {footerAbout.map((item) => (
              <li key={item.href}>
                <SectionNavLink to={item.href}>{item.label}</SectionNavLink>
              </li>
            ))}
            <li>
              <Link to="/legal/terms">Terms of use</Link>
            </li>
            <li>
              <Link to="/legal/privacy">Privacy policy</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="site-footer__copy">
        <div className="container">
          © {new Date().getFullYear()} Roam &amp; Home Holidays. Crafted for comfortable
          journeys worldwide.
        </div>
      </div>
    </footer>
  )
}

function IconInstagram() {
  return (
    <svg className="icon icon--social" viewBox="0 0 24 24" aria-hidden>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  )
}