# Component Architecture

## Built
| Component | Path | Notes |
|---|---|---|
| `TopBar` | `components/layout/TopBar.tsx` | Brand line and tap-to-call link (call link only on phones) |
| `SiteHeader` | `components/layout/SiteHeader.tsx` | Horizontal logo, five section links, Call and WhatsApp buttons; below 860 px a menu with the same links and both buttons (closes on link and Escape) |
| `SiteFooter` | `components/layout/SiteFooter.tsx` | `#footer`: white logo on charcoal, footer navigation, call, WhatsApp, email, Google profile |
| `QuickContact` | `components/layout/QuickContact.tsx` | Phones: bottom dock with Call and WhatsApp. Larger screens: floating WhatsApp button. Fades out and leaves the tab order while `#contact` or the footer is on screen (IntersectionObserver, client only) |
| `BrandImage` | `components/ui/BrandImage.tsx` | Renders one supplied image from `config/brand.ts` or `data/services.ts` with its size and alt text; `decorative` makes it `alt=""` and `aria-hidden` |
| `ServiceCard` | `components/ui/ServiceCard.tsx` | One service: picture frame, icon badge, number and category tag, title, description, WhatsApp enquiry link that names the service. Takes a `Service` from `data/services.ts`; no category text is typed in the component |
| `ServiceVisual` | `components/ui/ServiceVisual.tsx` | The picture area of a card: the client's illustration (through `BrandImage`) when the service has one, otherwise the designed fallback tile (icon on a blush disc, red top bar, sparkles; decorative, `aria-hidden`) |
| `ServiceEnquiryCard` | `components/ui/ServiceEnquiryCard.tsx` | The closing "Not sure which service?" tile with Call and WhatsApp. Not a service and not a heading. It also makes the grid 12 tiles, so every row is full at 4, 3, 2 and 1 columns |
| `CarpetIcon` | `components/ui/CarpetIcon.ts` | A rug icon built with lucide's `createLucideIcon` (lucide-react has no carpet icon; its grid icon reads as a table) |
| `GoogleRatingBadge` | `components/ui/GoogleRatingBadge.tsx` | The manual Google rating snapshot, `compact` (hero) or `card` (trust band). Numbers come only from `data/googleRating.ts`; the card shows the snapshot date; never says live |
| `Sparkle` | `components/ui/Sparkle.tsx` | Decorative four-point star, as in the logo |
| `Eyebrow` | `components/ui/Eyebrow.tsx` | Small uppercase label above headings |
| `EnquiryLink` | `components/ui/EnquiryLink.tsx` | Email enquiry with the standard subject line |
| `HeroSection` | `sections/HeroSection.tsx` | `#top`: tagline, Call and WhatsApp buttons, rating chip, brand-mark visual with four of the services around it (`heroServices` in `data/services.ts`, in the order of the chip positions in `hero.css`) |
| `TrustSection` | `sections/TrustSection.tsx` | `#trust`: the three client statements (`data/trust.ts`, exact wording) and the rating card |
| `ServicesSection` | `sections/ServicesSection.tsx` | `#services`: one `ServiceCard` per entry of `services` in `data/services.ts` (11, in the client's order), then `ServiceEnquiryCard`. Layout is in `styles/sections/services.css`: 4 columns from 1180 px, 3 from 900, 2 from 640, and below 640 a compact row per service |
| `WhyOmniSection` | `sections/WhyOmniSection.tsx` | `#why-omni`: three numbered enquiry steps from `data/process.ts` |
| `AboutSection` | `sections/AboutSection.tsx` | `#about`: primary logo on blush, short introduction |
| `FAQSection` | `sections/FAQSection.tsx` | `#faq`: accordion from `data/faqs.ts`; every answer stays in the HTML (`hidden` when closed) |
| `ContactSection` | `sections/ContactSection.tsx` | `#contact`: Call and email buttons, WhatsApp card with the profile picture |
| `HomePage` | `pages/HomePage.tsx` | Composes the sections inside `<main>` in the order of `SITE_NAVIGATION_FLOW.md` |

Section ids come from `sectionIds` in `data/navigation.ts`; never type an id by hand.

## Planned
- `sections/GallerySection` (`#gallery`; approved client photos only)
- `sections/TestimonialsSection` (`#reviews`; verified content only)
- `components/ui/Button` and `components/ui/SectionHeading`, once a second section needs the same markup

## Service data (`src/data/services.ts`)
The single source for the 11 approved services. It exports `services` (in the client's order), `serviceIds`, `ServiceId`, `heroServices`, `serviceImages` (the image table), `expectedImageFile`, and the phrases `propertySummary`, `areaSummary` and `serviceHeadline`. Each service has an id, icon, title, `kind` (`area` or `property`), a lowercase `label`, description, `descriptionStatus` (`client-reference`, `pending-client-approval` or `client-approved`; for the team, never rendered), category tag (`note`) and an image or `null`.
- The cards, hero chips, hero / About / footer copy, `site.title` and `site.description` (`config/site.ts`) and the `Service` nodes in the JSON-LD (`lib/seo.ts`) all read from this file. Add, rename or reorder a service here only.
- To add an image, put the file in `public/assets/services/` and add an entry to `serviceImages` (see `docs/ASSET-MANIFEST.md`). A service without an entry shows the fallback tile.
- To add a service, add its id to `serviceIds`, a definition to `definitions`, and (when supplied) an image. Mind the tile count: the grid has 4, 3, 2 or 1 columns, so the total (services plus the closing tile) should be a multiple of 12 to keep every row full. 11 services plus the closing tile is 12. A 12th service makes 13, which leaves a short last row at every width: remove the closing tile in `ServicesSection` (12 services, 12 tiles).

Keep components focused, typed and accessible. Prefer data-driven repeated cards. Do not add placeholder reviews or invented service details. Build contact links through `lib/contact.ts` and image URLs through `lib/assets.ts`.
