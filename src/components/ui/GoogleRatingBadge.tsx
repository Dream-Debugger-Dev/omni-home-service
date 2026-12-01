import { ArrowUpRight, Star } from 'lucide-react'
import { googleRating } from '../../data/googleRating'
import { cx } from '../../lib/classNames'
import { formatIsoDate } from '../../lib/format'

type GoogleRatingBadgeProps = {
  /** `compact` is a one-line chip for the hero; `card` is the larger version for the trust section. */
  variant?: 'compact' | 'card'
}

/**
 * The Google rating snapshot (src/data/googleRating.ts is the only source of the numbers).
 * It is a manually maintained snapshot, never a live feed: the card variant says "As of <date>"
 * and both link to the Google profile, where the current reviews are.
 */
export function GoogleRatingBadge({ variant = 'compact' }: GoogleRatingBadgeProps) {
  const score = googleRating.rating.toFixed(1)
  const count = googleRating.reviewCount
  const asOf = formatIsoDate(googleRating.capturedOn)
  const filledStars = Math.round(googleRating.rating)

  return (
    <a
      className={cx('rating', `rating-${variant}`)}
      href={googleRating.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${googleRating.sourceLabel} rating ${score} out of 5, from ${count} reviews, as of ${asOf}. Opens ${googleRating.sourceLabel} in a new tab.`}
    >
      <span className="rating-stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <Star key={index} size={variant === 'card' ? 22 : 16} strokeWidth={1.6} fill={index < filledStars ? 'currentColor' : 'none'} />
        ))}
      </span>
      <span className="rating-score">{score}</span>
      <span className="rating-text">
        <strong>{googleRating.sourceLabel} rating</strong>
        <span>{count} reviews</span>
        {variant === 'card' && <small>As of {asOf}. See the latest on {googleRating.sourceLabel}.</small>}
      </span>
      <ArrowUpRight className="rating-go" size={variant === 'card' ? 22 : 15} aria-hidden="true" />
    </a>
  )
}
