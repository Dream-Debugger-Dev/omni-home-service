import { ArrowUpRight, Star } from 'lucide-react'
import { googleRating } from '../../data/googleRating'
import { formatIsoDate } from '../../lib/format'

/**
 * The Google rating snapshot as a statistic tile (src/data/googleRating.ts is the only source of
 * the numbers). It is a manually maintained snapshot, never a live feed: the tile says "As of
 * <date>" and links to the Google profile, where the current reviews are.
 */
export function GoogleRatingBadge() {
  const score = googleRating.rating.toFixed(1)
  const count = googleRating.reviewCount
  const asOf = formatIsoDate(googleRating.capturedOn)
  const filledStars = Math.round(googleRating.rating)

  return (
    <a
      className="rating rating-tile"
      href={googleRating.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${googleRating.sourceLabel} rating ${score} out of 5, from ${count} reviews, as of ${asOf}. Opens ${googleRating.sourceLabel} in a new tab.`}
    >
      <span className="rating-top">
        <span className="rating-score">{score}</span>
        <ArrowUpRight className="rating-go" size={18} aria-hidden="true" />
      </span>
      <span className="rating-stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <Star key={index} size={15} strokeWidth={1.6} fill={index < filledStars ? 'currentColor' : 'none'} />
        ))}
      </span>
      <span className="rating-text">
        <strong>{googleRating.sourceLabel} rating</strong>
        <span>{count} reviews</span>
        <small>As of {asOf}</small>
      </span>
    </a>
  )
}
