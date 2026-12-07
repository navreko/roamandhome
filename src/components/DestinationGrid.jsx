import { useState } from 'react'
import { SectionTitle } from './SectionTitle'
import { destinations as allDestinations } from '../data/homeContent'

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
            <a
              key={dest.href}
              href={dest.href}
              className="dest-card"
              style={{ backgroundImage: `url('${dest.image}')` }}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${dest.name} — view packages (opens in new tab)`}
            >
              <div className="dest-card__label">
                <p>{dest.name}</p>
                <span className="dest-card__hint">
                  View packages <span aria-hidden>↗</span>
                </span>
              </div>
            </a>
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