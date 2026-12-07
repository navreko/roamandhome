import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SectionTitle } from '../components/SectionTitle'
import { contactInfo } from '../data/aboutContact'
import { SITE } from '../data/homeContent'
import { usePageMeta } from '../utils/usePageMeta'

const contactChannels = [
  {
    label: 'WhatsApp',
    description: 'Fastest for trip questions',
    href: SITE.whatsappUrl,
    external: true,
    className: 'contact-quick-card--whatsapp',
    icon: 'chat',
  },
  {
    label: 'Call us',
    description: contactInfo.phone,
    href: contactInfo.phoneHref,
    className: 'contact-quick-card--phone',
    icon: 'phone',
  },
  {
    label: 'Email',
    description: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    className: 'contact-quick-card--email',
    icon: 'mail',
  },
]

export function ContactUs() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  usePageMeta({
    title: 'Contact Us - Roam & Home Holidays',
    description:
      'Contact Roam & Home Holidays in Bangalore by form, phone, email, or WhatsApp.',
    path: '/tours/contactus',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!agreed) return
    const subject = encodeURIComponent(`Contact from ${name || 'website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section className="section contact-page" id="contact">
      <div className="container contact-page__header">
        <p className="contact-page__back">
          <Link to="/">← Back to home</Link>
        </p>
        <SectionTitle
          align="left"
          eyebrow="We're here to help"
          title="Contact Us"
          subtitle="Share your travel plans or questions — we typically respond within one business day."
        />
      </div>

      <div className="container contact-quick-cards" aria-label="Contact options">
        {contactChannels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              className={`contact-quick-card ${channel.className}`}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
            >
              <ContactIcon name={channel.icon} />
              <span className="contact-quick-card__label">{channel.label}</span>
              <span className="contact-quick-card__hint">{channel.description}</span>
            </a>
          ))}
      </div>

      <div className="container contact-layout">
        <aside className="contact-aside">
          <div className="contact-info-card">
            <h3>Visit our office</h3>
            <address>
              {contactInfo.addressLines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </address>
          </div>
          <div className="contact-info-card">
            <h3>Planning a trip?</h3>
            <p>
              Get a tailored quote with flights, hotels, and day tours in one
              place.
            </p>
            <Link to={SITE.quotePath} className="btn btn--secondary btn--block">
              Create your quote
            </Link>
          </div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3 className="contact-form__title">Send a message</h3>
          <div className="form-field">
            <label htmlFor="contactName">Name</label>
            <input
              id="contactName"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="contactEmail">Email</label>
            <input
              id="contactEmail"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="contactMessage">Message</label>
            <textarea
              id="contactMessage"
              name="message"
              rows={5}
              required
              placeholder="Destinations, dates, group size, budget…"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <label className="policy-text">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>
              I agree to the{' '}
              <Link to="/legal/terms">terms of service</Link> and{' '}
              <Link to="/legal/privacy">privacy policy</Link>.
            </span>
          </label>
          <div className="contact-form__actions">
            <button type="submit" className="btn btn--primary btn--block" disabled={!agreed}>
              Submit by email
            </button>
          </div>
          {submitted ? (
            <p className="contact-form__note" role="status">
              Your email app should open with your message. Prefer chat?{' '}
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
              .
            </p>
          ) : (
            <p className="contact-form__hint">
              Submit opens your email app with a pre-filled message to our sales
              team.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

function ContactIcon({ name }) {
  if (name === 'chat') {
    return (
      <svg className="contact-quick-card__icon" viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M12 2C6.48 2 2 6.15 2 11c0 1.73.52 3.35 1.41 4.8L2 22l6.46-1.77A9.9 9.9 0 0 0 12 20c5.52 0 10-4.15 10-9s-4.48-9-10-9Z"
        />
      </svg>
    )
  }
  if (name === 'phone') {
    return (
      <svg className="contact-quick-card__icon" viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M6.6 10.8c1.5 2.9 3.7 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1C10.1 21 3 13.9 3 5c0-.6.4-1 1-1H7.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"
        />
      </svg>
    )
  }
  return (
    <svg className="contact-quick-card__icon" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"
      />
    </svg>
  )
}