import { useSearch } from '../context/SearchContext'

export function SearchSummary({ destinationCount, packageCount }) {
  const { query, setQuery } = useSearch()
  const q = query.trim()

  if (!q) return null

  const total = destinationCount + packageCount

  return (
    <div className="search-summary">
      <div className="container search-summary__inner">
        <p>
          Results for <strong>{q}</strong> — {total} match{total === 1 ? '' : 'es'}{' '}
          ({destinationCount} destination{destinationCount === 1 ? '' : 's'},{' '}
          {packageCount} package{packageCount === 1 ? '' : 's'})
        </p>
        <button
          type="button"
          className="search-summary__clear"
          onClick={() => setQuery('')}
        >
          Clear search
        </button>
      </div>
    </div>
  )
}