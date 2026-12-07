import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'
import { SectionNavLink } from './SectionNavLink'
import {
  footerAbout,
  footerExperiences,
  SITE,
} from '../data/homeContent'

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    const email = newsletterEmail.trim()
    const subject = encodeURIComponent('Newsletter signup — Roam & Home Holidays')
    const body = encodeURIComponent(
      email
        ? `Please add me to travel inspiration updates.\n\nEmail: ${email}`
        : 'Please add me to travel inspiration updates.',
    )
    window.location.href = `mailto:${SITE.salesEmail}?subject=${subject}&body=${body}`
  }

  return (
    <footer className="site-footer">
      <div className="container site-footer__newsletter">
        <form className="newsletter" onSubmit={subscribe}>
          <label htmlFor="newsletter-email">Get travel inspiration</label>
          <p className="newsletter__hint">
            Be the first to hear about new packages and limited flight deals.
          </p>
          <div className="newsletter__row">
            <input
              id="newsletter-email"
              type="email"
              placeholder="Email address"
              autoComplete="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
            />
            <button type="submit" className="btn btn--subscribe">
              Subscribe
            </button>
          </div>
        </form>
        <div className="site-footer__brand-col">
          <BrandLogo className="site-footer__brand" />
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

      <div className="container site-footer__grid">
        <div className="site-footer__col">
          <label>Currency</label>
          <p className="site-footer__static-note">
            Prices shown in <strong>INR (₹)</strong>. Contact us for quotes in
            other currencies.
          </p>
        </div>
        <div className="site-footer__col">
          <label>Language</label>
          <p className="site-footer__static-note">English</p>
        </div>
        <div className="site-footer__col site-footer__col--links">
          <h4>Experiences</h4>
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
        </div>
        <div className="site-footer__col site-footer__col--links">
          <h4>About</h4>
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
        </div>
        <div className="site-footer__col">
          <h4>Ways you can pay</h4>
          <div className="pay-icons" aria-label="Accepted payment methods">
            <PayIconVisa />
            <PayIconMastercard />
            <span className="pay-pill pay-pill--upi">UPI</span>
          </div>
        </div>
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

function PayIconVisa() {
  return (
    <span className="pay-icon" aria-label="Visa">
      <svg viewBox="0 0 48 16" aria-hidden>
        <text x="2" y="12" fill="currentColor" fontSize="11" fontWeight="700">
          VISA
        </text>
      </svg>
    </span>
  )
}

function PayIconMastercard() {
  return (
    <span className="pay-icon" aria-label="Mastercard">
      <svg viewBox="0 0 48 16" aria-hidden>
        <circle cx="14" cy="8" r="6" fill="#eb001b" opacity="0.9" />
        <circle cx="22" cy="8" r="6" fill="#f79e1b" opacity="0.9" />
      </svg>
    </span>
  )
}