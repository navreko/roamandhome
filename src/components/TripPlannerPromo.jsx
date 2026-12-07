import { Link } from 'react-router-dom'
import { SITE } from '../data/homeContent'

export function TripPlannerPromo() {
  return (
    <section className="trip-planner-promo" id="plan-trip">
      <div className="container trip-planner-promo__inner">
        <div className="trip-planner-promo__copy">
          <p className="trip-planner-promo__eyebrow">Plan like a local</p>
          <h2>Build your itinerary in minutes</h2>
          <p>
            Type a destination like <strong>Bali</strong> or <strong>Dubai</strong>,
            choose from suggested sights and experiences, then send your shortlist
            for a personalised quotation — no payment until you love the plan.
          </p>
        </div>
        <div className="trip-planner-promo__cta">
          <Link to={SITE.plannerPath} className="btn btn--primary btn--lg">
            Start trip planner
          </Link>
          <Link to={SITE.quotePath} className="btn btn--secondary">
            Skip to quote form
          </Link>
        </div>
      </div>
    </section>
  )
}