import { assetSrcSet, assetUrl, type ImageAsset } from '../../lib/assets'

type BrandImageProps = {
  asset: ImageAsset
  className?: string
  /** Decorative images get empty alt text and are hidden from screen readers. */
  decorative?: boolean
  loading?: 'eager' | 'lazy'
  /** Ask the browser to fetch this image first. Use it only for the one large image above the fold. */
  priority?: boolean
}

/** Renders supplied artwork at its intrinsic ratio (sized by CSS, never stretched). */
export function BrandImage({ asset, className, decorative = false, loading = 'lazy', priority = false }: BrandImageProps) {
  const srcSet = assetSrcSet(asset)
  return (
    <img
      className={className}
      src={assetUrl(asset.src)}
      srcSet={srcSet}
      sizes={srcSet ? asset.sizes : undefined}
      width={asset.width}
      height={asset.height}
      alt={decorative ? '' : asset.alt}
      aria-hidden={decorative || undefined}
      loading={loading}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}
