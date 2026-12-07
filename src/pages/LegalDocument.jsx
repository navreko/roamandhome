import { Link } from 'react-router-dom'
import { usePageMeta } from '../utils/usePageMeta'

export function LegalDocument({ doc, path }) {
  usePageMeta({
    title: `${doc.title} - Roam & Home Holidays`,
    description: `${doc.title} for Roam & Home Holidays travel enquiries and bookings.`,
    path,
  })

  return (
    <section className="section static-page legal-page">
      <div className="container static-page__narrow">
        <p className="legal-page__back">
          <Link to="/">← Home</Link>
        </p>
        <h1>{doc.title}</h1>
        <p className="legal-page__updated">Last updated: {doc.updated}</p>
        {doc.sections.map((section) => (
          <article key={section.heading} className="legal-page__section">
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </article>
        ))}
      </div>
    </section>
  )
}