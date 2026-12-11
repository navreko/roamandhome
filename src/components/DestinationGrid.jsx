import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SectionTitle } from './SectionTitle'
import { destinations as allDestinations } from '../data/homeContent'
import { buildQuoteUrl } from '../utils/quote'

const DEFAULT_VISIBLE = 12

export function DestinationGrid({
  destinations = allDestinations,
  collapseWhenIdle = false,
}) {
  const [expanded, setExpanded] = useState(false)

  const shouldCollapse =
    collapseWhenIdle && destinations.length > DEFAULT_VISIBLE && !expanded
  const visible = shouldCollapse
    ? destinations.slice(0, DEFAULT_VISIBLE)
    : destinations

  return (
    <section className="section section--surface" id="destinations">
      <div className="container">
        <SectionTitle
          eyebrow="Where to next"
          title="Top Destinations"
          subtitle="From island escapes to cultural capitals — pick a place and we’ll craft the journey."
        />
        {destinations.length === 0 ? (
          <p className="section-empty">
            No destinations match your search. Try another keyword or browse all
            packages below.
          </p>
        ) : null}
        <div className="dest-grid">
          {visible.map((dest) => (
            <Link
              key={dest.name}
              to={buildQuoteUrl({ destination: dest.name, nights: 5 })}
              className="dest-card"
              style={{ backgroundImage: `url('${dest.image}')` }}
              aria-label={`Get a quote for ${dest.name}`}
            >
              <div className="dest-card__label">
                <p>{dest.name}</p>
                <span className="dest-card__hint">
                  Get a quote <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
        {collapseWhenIdle && destinations.length > DEFAULT_VISIBLE && !expanded ? (
          <div className="section-more">
            <button
              type="button"
              className="btn btn--header"
              onClick={() => setExpanded(true)}
            >
              Show all {destinations.length} destinations
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}