import { useState } from 'react'
import { Link } from 'react-router-dom'
import { contactInfo } from '../data/aboutContact'
import { SITE } from '../data/homeContent'
import { usePageMeta } from '../utils/usePageMeta'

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
    <section className="section static-page">
      <div className="container static-page__intro-block">
        <div className="static-page__intro text-center">
          <h1>Contact Us</h1>
          <p>
            Simply fill in the form providing your contact details and some
            information about your query and we&apos;ll do our best to get back to
            you as soon as we can.
          </p>
        </div>
      </div>
      <div className="container contact-grid">
        <dl className="contact-details">
          <div className="contact-details__item">
            <dt>Address</dt>
            <dd>
              {contactInfo.addressLines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </dd>
          </div>
          <div className="contact-details__item">
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </dd>
          </div>
          <div className="contact-details__item">
            <dt>Phone</dt>
            <dd>
              <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
            </dd>
          </div>
          <div className="contact-details__item contact-details__actions">
            <dt>Fastest reply</dt>
            <dd className="contact-details__buttons">
              <a
                href={SITE.whatsappUrl}
                className="btn btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
              <Link to={SITE.quotePath} className="btn btn--header">
                Create a quote
              </Link>
            </dd>
          </div>
        </dl>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="contactName">Name</label>
            <input
              id="contactName"
              name="name"
              type="text"
              required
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="contactMessage">Message</label>
            <textarea
              id="contactMessage"
              name="message"
              rows={6}
              required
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
              By proceeding ahead, you agree to our{' '}
              <Link to="/legal/terms">terms of service</Link> and acknowledge you
              have read our <Link to="/legal/privacy">privacy policy</Link>.
            </span>
          </label>
          <div className="contact-form__actions">
            <button type="submit" className="btn btn--primary" disabled={!agreed}>
              Submit by email
            </button>
          </div>
          {submitted ? (
            <p className="contact-form__note">
              Your email app should open with your message. You can also reach us
              on{' '}
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> or{' '}
              <Link to="/">return home</Link>.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}