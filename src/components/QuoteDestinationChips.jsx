import { Link } from 'react-router-dom'
import { destinations } from '../data/homeContent'
import { buildQuoteUrl } from '../utils/quote'

const POPULAR = ['Dubai', 'Singapore', 'Thailand', 'Bali', 'Europe', 'Goa', 'Maldives', 'Vietnam']

const chips = POPULAR.map((name) => {
  const dest = destinations.find((d) => d.name.toLowerCase() === name.toLowerCase())
  return dest ? dest.name : name
}).filter(Boolean)

export function QuoteDestinationChips() {
  return (
    <div className="quote-chips">
      <div className="container quote-chips__inner">
        <span className="quote-chips__label">Popular for quotes:</span>
        <div className="quote-chips__list">
          {chips.map((name) => (
            <Link
              key={name}
              to={buildQuoteUrl({ destination: name, nights: 5 })}
              className="quote-chips__chip"
            >
              {name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}