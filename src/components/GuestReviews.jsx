import { useMemo } from 'react'
import { guestReviewsSection, instagramReviewReels } from '../data/instagramReviews'
import { SITE } from '../data/homeContent'
import { useInstagramEmbed } from '../hooks/useInstagramEmbed'
import { isValidInstagramReel } from '../utils/instagram'
import { InstagramReelCard } from './InstagramReelCard'
import { SectionTitle } from './SectionTitle'

export function GuestReviews() {
  const reels = useMemo(
    () =>
      instagramReviewReels.filter((item) => isValidInstagramReel(item.reelUrl)),
    [],
  )

  useInstagramEmbed([reels.length, reels.map((r) => r.reelUrl).join('|')])

  const { eyebrow, title, subtitle } = guestReviewsSection

  return (
    <section className="section guest-reviews" id="reviews">
      <div className="container">
        <SectionTitle eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {reels.length > 0 ? (
          <>
            <div className="guest-reviews__track" aria-label="Guest review reels">
              {reels.map((reel) => (
                <InstagramReelCard key={reel.reelUrl} reel={reel} />
              ))}
            </div>
            <p className="guest-reviews__hint">
              Swipe for more reviews ·{' '}
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow us on Instagram
              </a>
            </p>
          </>
        ) : (
          <div className="guest-reviews__empty">
            {import.meta.env.DEV ? (
              <p>
                Add your Instagram review reel links in{' '}
                <code>src/data/instagramReviews.js</code> — copy each reel’s share
                link from Instagram and paste it into <code>reelUrl</code>.
              </p>
            ) : (
              <p>
                See what our travelers are saying — review reels are on Instagram.
              </p>
            )}
            <a
              className="btn btn--primary"
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch reviews on Instagram
            </a>
          </div>
        )}
      </div>
    </section>
  )
}