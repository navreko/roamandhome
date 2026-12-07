import { Link } from 'react-router-dom'
import {
  buildQuoteUrl,
  guessDestinationFromPackage,
  parseNightsFromPackage,
} from '../utils/quote'

const PLACEHOLDER =
  'https://cdn.yourholiday.me/static/dynimg/itinerary/79/1200x900/2197015-2197014_adobestock_312839935.jpg'

export function TravelCard({
  href,
  image,
  title,
  nights,
  price,
  showNights,
  tallContent,
  featured = false,
  showQuoteLink = true,
}) {
  const imgSrc = image || PLACEHOLDER
  const TitleTag = showNights ? 'h4' : 'div'
  const quoteUrl = buildQuoteUrl({
    destination: guessDestinationFromPackage(title, nights),
    nights: parseNightsFromPackage(nights),
    packageName: title,
    packagePrice: price,
  })

  return (
    <article className="travel-card">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="travel-card__link"
        aria-label={`${title} — view details (opens in new tab)`}
      >
        <figure className="travel-card__img">
          <img src={imgSrc} alt={title} loading="lazy" />
          {featured ? (
            <span className="travel-card__chip">Popular</span>
          ) : null}
        </figure>
        <div
          className={`travel-card__body${tallContent ? ' travel-card__body--tall' : ''}`}
        >
          <TitleTag className="travel-card__title">{title}</TitleTag>
          {showNights && nights ? (
            <p className="travel-card__nights">{nights}</p>
          ) : null}
          <div className="travel-card__footer">
            <div className="travel-card__price">
              {price ? <ins className="price">{price}</ins> : null}
              <ins className="per">per person</ins>
            </div>
            <span className="travel-card__arrow" aria-hidden>
              →
            </span>
          </div>
        </div>
      </a>
      {showQuoteLink ? (
        <Link to={quoteUrl} className="travel-card__quote-link">
          Get quote for this trip
        </Link>
      ) : null}
    </article>
  )
}