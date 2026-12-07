import type { Service } from '../../data/services'
import { BrandImage } from './BrandImage'
import { Sparkle } from './Sparkle'

type ServiceVisualProps = {
  service: Service
  /** The `sizes` attribute for places that show the picture at a different width than the service grid does. */
  sizes?: string
}

/**
 * The picture area of a service card (and of a gallery tile).
 *
 * Shows the service's picture when it has one (src/data/services.ts). Otherwise it shows a
 * designed tile in the same style as the catalogue cards: the red top bar, red sparkles and the
 * service icon on a blush disc. The tile is decorative (the heading next to it names the
 * service) and is never a stock or unrelated picture.
 */
export function ServiceVisual({ service, sizes }: ServiceVisualProps) {
  const { image, icon: Icon } = service
  if (image) return <BrandImage asset={sizes && image.variants ? { ...image, sizes } : image} />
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
