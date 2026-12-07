import { normalizeInstagramUrl } from '../utils/instagram'

export function InstagramReelCard({ reel }) {
  const permalink = normalizeInstagramUrl(reel.reelUrl)

  return (
    <article className="reel-card">
      <div className="reel-card__embed">
        <blockquote
          className="instagram-media"
          data-instgrm-captioned
          data-instgrm-permalink={permalink}
          data-instgrm-version="14"
          style={{
            background: '#fff',
            border: 0,
            borderRadius: 16,
            boxShadow: '0 8px 28px rgba(12, 53, 88, 0.12)',
            margin: 0,
            maxWidth: 326,
            minWidth: 280,
            padding: 0,
            width: '100%',
          }}
        >
          <a href={permalink} target="_blank" rel="noopener noreferrer">
            View this review on Instagram
          </a>
        </blockquote>
      </div>
      {(reel.reviewerName || reel.destination || reel.quote) && (
        <footer className="reel-card__meta">
          {reel.reviewerName ? (
            <strong className="reel-card__name">{reel.reviewerName}</strong>
          ) : null}
          {reel.destination ? (
            <span className="reel-card__trip">{reel.destination}</span>
          ) : null}
          {reel.quote ? <p className="reel-card__quote">{reel.quote}</p> : null}
        </footer>
      )}
    </article>
  )
}