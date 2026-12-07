import type { ImageAsset } from '../lib/assets'
import type { ServiceId } from './services'

/**
 * Photos of REAL completed jobs, shown in the gallery as "Recent work". EMPTY ON PURPOSE: the client
 * has not supplied any approved job photos. While this list is empty the gallery shows the
 * AI-generated service illustrations instead, under the heading "Service gallery", with a visible
 * "Illustration" label on every tile. The illustrations are never presented as completed projects.
 *
 * Add a photo only when the client owns it, has approved it, and the people in it agree.
 * The page switches to "Recent work" by itself once this list has entries.
 */
export type ProjectPhoto = {
  serviceId: ServiceId
  image: ImageAsset
}

export const projectPhotos: ProjectPhoto[] = []
