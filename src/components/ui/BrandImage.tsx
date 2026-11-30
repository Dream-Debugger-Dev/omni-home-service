import { assetUrl, type ImageAsset } from '../../lib/assets'

type BrandImageProps = {
  asset: ImageAsset
  className?: string
  /** Decorative images get empty alt text and are hidden from screen readers. */
  decorative?: boolean
  loading?: 'eager' | 'lazy'
}

/** Renders supplied brand artwork at its intrinsic ratio (sized by CSS, never stretched). */
export function BrandImage({ asset, className, decorative = false, loading = 'lazy' }: BrandImageProps) {
  return (
    <img
      className={className}
      src={assetUrl(asset.src)}
      width={asset.width}
      height={asset.height}
      alt={decorative ? '' : asset.alt}
      aria-hidden={decorative || undefined}
      loading={loading}
      decoding="async"
    />
  )
}
