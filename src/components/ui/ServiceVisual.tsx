import type { Service } from '../../data/services'
import { BrandImage } from './BrandImage'
import { Sparkle } from './Sparkle'

/**
 * The picture area of a service card.
 *
 * Shows the client's catalogue illustration when the service has one (src/data/services.ts).
 * Otherwise it shows a designed tile in the same style as the catalogue cards: the red top bar,
 * red sparkles and the service icon on a blush disc. The tile is decorative (the card's heading
 * names the service) and is never a stock or unrelated picture.
 */
export function ServiceVisual({ service }: { service: Service }) {
  const { image, icon: Icon } = service
  if (image) return <BrandImage asset={image} />
  return (
    <div className="service-fallback" aria-hidden="true">
      <span className="fb-ring" />
      <span className="fb-disc" />
      <Sparkle className="fb-spark fb-spark-a" />
      <Sparkle className="fb-spark fb-spark-b" />
      <Sparkle className="fb-spark fb-spark-c" />
      <Icon className="fb-icon" strokeWidth={1.6} />
    </div>
  )
}
