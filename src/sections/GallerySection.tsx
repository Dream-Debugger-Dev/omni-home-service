import { ArrowRight } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { ServiceVisual } from '../components/ui/ServiceVisual'
import { Sparkle } from '../components/ui/Sparkle'
import { imageDisclosure } from '../config/visuals'
import { projectPhotos } from '../data/gallery'
import { sectionIds } from '../data/navigation'
import { services, type ServiceId } from '../data/services'

/** How wide a gallery picture is shown, in step with the grid in styles/sections/gallery.css. */
const tileSizes = '(max-width: 699px) 46vw, (max-width: 1099px) 31vw, 295px'
/** The same for the first tile on phones, where it takes the full width (see `isLead`). */
const leadSizes = '(max-width: 699px) 92vw, (max-width: 1099px) 31vw, 295px'

/**
 * On phones the grid has two columns. With an odd number of pictures the first tile takes the full
 * width, so the rows below it come out even and no cell is left empty.
 */
const isLead = (index: number, total: number) => index === 0 && total % 2 === 1

/**
 * Image gallery with a category label on every tile (src/data/gallery.ts explains the two modes).
 *
 * - No approved job photos yet (the case today): "Service gallery". The tiles are the AI-generated
 *   service illustrations from src/data/services.ts, each tagged "Illustration", followed by a note
 *   that says in words what they are. They are never presented as completed projects.
 * - Once `projectPhotos` has entries: "Recent work", showing only those photos.
 */
export function GallerySection() {
  const hasProjectPhotos = projectPhotos.length > 0
  const titleOf = (serviceId: ServiceId) => services.find((service) => service.id === serviceId)?.title ?? ''

  return (
    <section className="gallery section-wrap" id={sectionIds.gallery} aria-labelledby="gallery-heading">
      <div className="section-heading">
        <div>
          <Eyebrow>GALLERY</Eyebrow>
          {hasProjectPhotos ? (
            <h2 id="gallery-heading">Recent<br /><em>work.</em></h2>
          ) : (
            <h2 id="gallery-heading">Service<br /><em>gallery.</em></h2>
          )}
        </div>
        {!hasProjectPhotos && <p className="section-aside">Illustrations of the cleaning services we offer.</p>}
      </div>

      <ul className="gallery-grid">
        {hasProjectPhotos
          ? projectPhotos.map(({ serviceId, image }, index) => (
              <li key={image.src} className={isLead(index, projectPhotos.length) ? 'gallery-lead' : undefined}>
                <figure className="gallery-tile">
                  <div className="gallery-frame"><BrandImage asset={image} /></div>
                  <figcaption className="gallery-caption"><span className="gallery-label">{titleOf(serviceId)}</span></figcaption>
                </figure>
              </li>
            ))
          : services.map((service, index) => {
              const lead = isLead(index, services.length)
              return (
                <li key={service.id} className={lead ? 'gallery-lead' : undefined}>
                  <figure className="gallery-tile">
                    <div className="gallery-frame"><ServiceVisual service={service} sizes={lead ? leadSizes : tileSizes} /></div>
                    <figcaption className="gallery-caption">
                      <span className="gallery-label">{service.title}</span>
                      <span className="gallery-tag">Illustration</span>
                    </figcaption>
                  </figure>
                </li>
              )
            })}
        {!hasProjectPhotos && (
          <li className="gallery-note">
            <Sparkle className="gallery-note-spark" />
            <p className="gallery-note-title">About these images</p>
            <p className="gallery-note-text">{imageDisclosure.note}</p>
            <a className="button button-red" href={`#${sectionIds.contact}`}>Contact us <ArrowRight size={18} aria-hidden="true" /></a>
          </li>
        )}
      </ul>
    </section>
  )
}
