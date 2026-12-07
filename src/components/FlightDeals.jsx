import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SectionTitle } from './SectionTitle'
import { SectionNavLink } from './SectionNavLink'
import { departCities, familyPackages, SITE } from '../data/homeContent'

async function fetchDeals(cityId) {
  const params = new URLSearchParams({
    exCity: cityId,
    numPkgsToShow: '10',
    maxDepartDays: '10',
  })
  const apiRoot = import.meta.env.DEV ? '' : SITE.baseUrl
  const res = await fetch(`${apiRoot}/partner/fetch-deals?${params}`)
  const text = await res.text()
  const jsonText = text
    .replace(/^<Success>/, '')
    .replace(/<\/Success>$/, '')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
  try {
    return JSON.parse(jsonText)
  } catch {
    return { data: [], exCity: cityId }
  }
}

const fallbackPackages = familyPackages.filter((p) => p.featured).slice(0, 3)

export function FlightDeals() {
  const [cityId, setCityId] = useState('3581')
  const [deals, setDeals] = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async (id) => {
    setLoading(true)
    try {
      const payload = await fetchDeals(id)
      if (payload.exCity) {
        setCityId(String(payload.exCity))
      }
      setDeals(payload.data || [])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load(cityId)
  }, [cityId, load])

  return (
    <section className="section flight-deals" id="flight-deals">
      <div className="container">
        <SectionTitle
          align="left"
          eyebrow="Fly & stay"
          title="Holiday Deals including Flights"
          subtitle="Guaranteed departures with flights and taxes bundled in."
        />
        <div className="flight-deals__toolbar">
          <span>Select Departing City</span>
          <select
            className="select-css"
            value={cityId}
            onChange={(e) => setCityId(e.target.value)}
            aria-label="Select departing city"
          >
            <option value="0">Select city</option>
            {departCities.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flight-deals__list">
          {loading ? (
            <div className="flight-deals__skeletons" aria-busy="true" aria-label="Loading deals">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flight-deals__skeleton" />
              ))}
            </div>
          ) : deals.length === 0 ? (
            <div className="flight-deals__empty">
              <p>
                No flight-inclusive deals are listed for this city right now.
                Our team can still quote flights from your departure airport —
                or browse ready-made packages below.
              </p>
              <div className="flight-deals__empty-actions">
                <SectionNavLink
                  sectionId="packages"
                  className="btn btn--primary"
                >
                  Browse packages
                </SectionNavLink>
                <Link to={SITE.quotePath} className="btn btn--header">
                  Request a custom quote
                </Link>
              </div>
              <ul className="flight-deals__fallback">
                {fallbackPackages.map((pkg) => (
                  <li key={pkg.href}>
                    <a href={pkg.href} target="_blank" rel="noopener noreferrer">
                      {pkg.title}
                    </a>
                    {pkg.price ? <span>{pkg.price}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            deals.map((deal) => (
              <FlightDealCard key={deal.url || deal.nm} deal={deal} />
            ))
          )}
        </div>
      </div>
    </section>
  )
}

function FlightDealCard({ deal }) {
  const stars = Array.from({ length: deal.rt || 0 })
  const dates = (deal.dates || []).map((d) => d.dt).join(', ')

  return (
    <article className="flight-deal-card">
      <figure className="flight-deal-card__img">
        <a href={deal.url} target="_blank" rel="noopener noreferrer">
          <img src={deal.img} alt="" loading="lazy" />
        </a>
      </figure>
      <div className="flight-deal-card__body">
        <div className="flight-deal-card__label">Guaranteed Departure</div>
        <h3>
          <a href={deal.url} target="_blank" rel="noopener noreferrer">
            {deal.nm}
          </a>
        </h3>
        <p className="flight-deal-card__itin">{deal.itin}</p>
        <div className="flight-deal-card__stars" aria-hidden>
          {stars.map((_, i) => (
            <span key={i} className="star" />
          ))}
        </div>
        {dates ? (
          <p className="flight-deal-card__dates">
            <span>Available on: </span>
            {dates}
          </p>
        ) : null}
      </div>
      <div className="flight-deal-card__price">
        <div className="flight-deal-card__price-label">Starting</div>
        <div
          className="flight-deal-card__amount"
          dangerouslySetInnerHTML={{ __html: deal.prcD || '' }}
        />
        <div className="flight-deal-card__price-label">per person</div>
        <a
          href={deal.url}
          className="fd-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Details
        </a>
        <div className="flight-deal-card__price-label">
          Including flights &amp; all taxes
        </div>
      </div>
    </article>
  )
}