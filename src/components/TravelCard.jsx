import { Link } from 'react-router-dom'
import { buildQuoteUrlFromPackage } from '../utils/quote'

const PLACEHOLDER =
  'https://cdn.yourholiday.me/static/dynimg/itinerary/79/1200x900/2197015-2197014_adobestock_312839935.jpg'

export function TravelCard({
  image,
  title,
  nights,
  price,
  showNights,
  tallContent,
  featured = false,
}) {
  const imgSrc = image || PLACEHOLDER
  const TitleTag = showNights ? 'h4' : 'div'
  const quoteUrl = buildQuoteUrlFromPackage({ title, nights, price })

  return (
    <article className="travel-card">
      <Link
        to={quoteUrl}
        className="travel-card__link"
        aria-label={`Get a quote for ${title}`}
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
              <span className="travel-card__price-from">Starting from</span>
              {price ? <ins className="price">{price}</ins> : null}
              <ins className="per">per person</ins>
            </div>
            <span className="travel-card__arrow" aria-hidden>
              →
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}