# Component Architecture

Updated 7 Dec 2026 for the reference-layout rework (`docs/design/REFERENCE_LAYOUT_ANALYSIS.md`).

## Built
| Component | Path | Notes |
|---|---|---|
| `TopBar` | `components/layout/TopBar.tsx` | Brand line and tap-to-call link (call link only on phones) |
| `SiteHeader` | `components/layout/SiteHeader.tsx` | Horizontal logo, four links (Home, About, Services, Contact), a "Call to book" phone button and a WhatsApp button (icon-only below 1100 px); below 860 px a menu with the same links and both buttons (closes on link and Escape) |
| `SiteFooter` | `components/layout/SiteFooter.tsx` | `#footer`, a charcoal sheet with rounded top corners: white logo and description, Quick links, all 11 services (each links to its card, `#service-<id>`), contact details, copyright and back to top |
| `QuickContact` | `components/layout/QuickContact.tsx` | Phones: bottom dock with Call and WhatsApp. Larger screens: floating WhatsApp button. Fades out and leaves the tab order while `#cta`, `#contact` or the footer is on screen (IntersectionObserver, client only) |
| `BrandImage` | `components/ui/BrandImage.tsx` | Renders one image from `config/brand.ts`, `config/visuals.ts` or `data/services.ts` with its size and alt text; `decorative` makes it `alt=""` and `aria-hidden`; `variants` and `sizes` produce a `srcset`; `priority` adds `fetchpriority="high"` (the hero model only) |
| `WhatsAppIcon` | `components/ui/WhatsAppIcon.tsx` | The real WhatsApp glyph (Simple Icons, CC0 1.0), drawn in the current text colour. Used only to mark controls that open a WhatsApp chat |
| `EnquiryForm` | `components/ui/EnquiryForm.tsx` | The enquiry form, `compact` (hero: name, phone, service) or `full` (contact: plus message). Validates, then opens WhatsApp or the visitor's email app with the message ready (logic in `lib/enquiry.ts`). No server; it says so and never claims anything was sent |
| `ServiceCard` | `components/ui/ServiceCard.tsx` | One service: picture frame, icon badge, number and category tag, title, description, and two round icon buttons (WhatsApp, whose message names the service, and Phone). Takes a `Service` from `data/services.ts`; no category text is typed in the component |
| `ServiceVisual` | `components/ui/ServiceVisual.tsx` | The picture area of a card or gallery tile: the service's image (through `BrandImage`, with an optional `sizes`) when it has one, otherwise the designed fallback tile (icon on a blush disc, red top bar, sparkles; decorative, `aria-hidden`) |
| `ServiceEnquiryCard` | `components/ui/ServiceEnquiryCard.tsx` | The closing "Not sure which service?" tile with Call and WhatsApp. Not a service and not a heading. It also makes the grid 12 tiles, so every row is full at 3, 2 and 1 columns |
| `CarpetIcon` | `components/ui/CarpetIcon.ts` | A rug icon built with lucide's `createLucideIcon` (lucide-react has no carpet icon; its grid icon reads as a table) |
| `GoogleRatingBadge` | `components/ui/GoogleRatingBadge.tsx` | The manual Google rating snapshot as a tile (score, stars, "Google rating", review count, "As of" date), one link to the profile. Numbers come only from `data/googleRating.ts`; never says live. Used in the hero and, restyled for dark, in the statistics band |
| `Sparkle` | `components/ui/Sparkle.tsx` | Decorative four-point star, as in the logo |
| `Eyebrow` | `components/ui/Eyebrow.tsx` | Small uppercase label above headings |
| `EnquiryLink` | `components/ui/EnquiryLink.tsx` | Email enquiry with the standard subject line |
| `HeroSection` | `sections/HeroSection.tsx` | `#top`: three zones. Copy, Call and WhatsApp buttons and three trust points; the model on a blush disc; statistics tiles above the compact `EnquiryForm`. The model comes from `config/visuals.ts` |
| `BenefitsSection` | `sections/BenefitsSection.tsx` | `#benefits`: four cards from `data/benefits.ts` (built from the service data and contact facts) |
| `ServicesSection` | `sections/ServicesSection.tsx` | `#services`: one `ServiceCard` per entry of `services` in `data/services.ts` (11, in the client's order), then `ServiceEnquiryCard`, then the AI-image note. Layout is in `styles/sections/services.css`: 3 columns from 900 px, 2 from 640, and below 640 a compact row per service |
| `AboutSection` | `sections/AboutSection.tsx` | `#about`: text, the three value statements (`data/trust.ts`) and a 2 × 2 collage of four service pictures with the Omni mark on a round tag (`collageIds` at the top of the file) |
| `ServiceTicker` | `sections/ServiceTicker.tsx` | `#ticker`: the service names scrolling sideways, a pause / play button, a still wrapped list for reduced motion |
| `CtaBanner` | `sections/CtaBanner.tsx` | `#cta`: full-width red banner with a Contact button, Call and WhatsApp |
| `GallerySection` | `sections/GallerySection.tsx` | `#gallery`: "Service gallery" of the 11 illustrations with an "Illustration" tag and a note tile; "Recent work" with real photos once `data/gallery.ts` has entries |
| `StatsSection` | `sections/StatsSection.tsx` | `#stats`: dark band of four confirmed facts (rating snapshot, service count, Hyderabad, contact buttons) |
| `TestimonialsSection` | `sections/TestimonialsSection.tsx` | `#testimonials`: renders nothing while `data/testimonials.ts` is empty (today) |
| `WhyOmniSection` | `sections/WhyOmniSection.tsx` | `#why-omni`: three numbered enquiry steps from `data/process.ts`, on a light surface |
| `FAQSection` | `sections/FAQSection.tsx` | `#faq`: accordion from `data/faqs.ts`; every answer stays in the HTML (`hidden` when closed) |
| `ContactSection` | `sections/ContactSection.tsx` | `#contact`: the full `EnquiryForm` and the business contact card (Call, WhatsApp, email, Google profile, Hyderabad) |
| `HomePage` | `pages/HomePage.tsx` | Composes the sections inside `<main>` in the order of `SITE_NAVIGATION_FLOW.md` |

Section ids come from `sectionIds` in `data/navigation.ts`; never type an id by hand. `TrustSection` was removed on 7 Dec 2026.

## Planned
- `components/ui/Button` and `components/ui/SectionHeading`, once a third section needs the same markup (the pill buttons and the `section-heading` block are shared by CSS classes today)

## Service data (`src/data/services.ts`)
The single source for the 11 approved services. It exports `services` (in the client's order), `serviceIds`, `ServiceId`, `serviceImages` (the image table), `serviceImageDir`, the phrases `propertySummary`, `areaSummary` and `serviceHeadline`, and `joinList`. Each service has an id, icon, title, `kind` (`area` or `property`), a lowercase `label`, description, `descriptionStatus` (`client-reference`, `pending-client-approval` or `client-approved`; for the team, never rendered), category tag (`note`) and an image or `null`.
- The cards, the gallery, the About collage, the ticker, the enquiry form's service list, the benefits, the hero / About / footer copy, `site.title` and `site.description` (`config/site.ts`) and the `Service` nodes in the JSON-LD (`lib/seo.ts`) all read from this file. Add, rename or reorder a service here only.
- Images: each service shows its visual-pack image (`public/images/services/web/<id>-480w.webp` and `-960w.webp`). To replace one, follow the steps in the comment above `serviceImages` and in `docs/ASSET-MANIFEST.md`; to show one of the client's catalogue PNGs instead, set `file`. A service without an entry shows the fallback tile.
- To add a service, add its id to `serviceIds`, a definition to `definitions`, and (when supplied) an image. Mind the tile count: the services grid has 3, 2 or 1 columns and the gallery 4, 3 or 2, so the total (services plus the closing tile) should be a multiple of 12 to keep every row full. 11 services plus the closing tile is 12. A 12th service makes 13, which leaves a short last row: remove the closing tile in `ServicesSection` and the note tile in `GallerySection` (12 services, 12 tiles).

## Other data and config
- `config/visuals.ts`: the hero model (sizes, alt, `srcset` variants) and `imageDisclosure`, the one place to change the wording that labels the AI-generated images.
- `data/gallery.ts` (`projectPhotos`) and `data/testimonials.ts` (`testimonials`): both empty on purpose. Fill them only with real, client-approved photos and quotes.
- `data/benefits.ts`, `data/trust.ts`, `data/process.ts`, `data/faqs.ts`, `data/googleRating.ts`, `data/navigation.ts`: content and links, one file each.
- `lib/enquiry.ts`: validation, the message text and `openLink` for the form. `lib/contact.ts`: every phone, email and WhatsApp link.

Keep components focused, typed and accessible. Prefer data-driven repeated cards. Do not add placeholder reviews or invented service details. Build contact links through `lib/contact.ts` and image URLs through `lib/assets.ts`.
