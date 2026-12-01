# Component Architecture

## Built
| Component | Path | Notes |
|---|---|---|
| `TopBar` | `components/layout/TopBar.tsx` | Brand line and tap-to-call link (call link only on phones) |
| `SiteHeader` | `components/layout/SiteHeader.tsx` | Horizontal logo, five section links, Call and WhatsApp buttons; below 860 px a menu with the same links and both buttons (closes on link and Escape) |
| `SiteFooter` | `components/layout/SiteFooter.tsx` | `#footer`: white logo on charcoal, footer navigation, call, WhatsApp, email, Google profile |
| `QuickContact` | `components/layout/QuickContact.tsx` | Phones: bottom dock with Call and WhatsApp. Larger screens: floating WhatsApp button. Fades out and leaves the tab order while `#contact` or the footer is on screen (IntersectionObserver, client only) |
| `BrandImage` | `components/ui/BrandImage.tsx` | Renders one supplied image from `config/brand.ts` or `data/services.ts` with its size and alt text; `decorative` makes it `alt=""` and `aria-hidden` |
| `GoogleRatingBadge` | `components/ui/GoogleRatingBadge.tsx` | The manual Google rating snapshot, `compact` (hero) or `card` (trust band). Numbers come only from `data/googleRating.ts`; the card shows the snapshot date; never says live |
| `Sparkle` | `components/ui/Sparkle.tsx` | Decorative four-point star, as in the logo |
| `Eyebrow` | `components/ui/Eyebrow.tsx` | Small uppercase label above headings |
| `EnquiryLink` | `components/ui/EnquiryLink.tsx` | Email enquiry with the standard subject line |
| `HeroSection` | `sections/HeroSection.tsx` | `#top`: tagline, Call and WhatsApp buttons, rating chip, brand-mark visual with the four services around it |
| `TrustSection` | `sections/TrustSection.tsx` | `#trust`: the three client statements (`data/trust.ts`, exact wording) and the rating card |
| `ServicesSection` | `sections/ServicesSection.tsx` | `#services`: four cards from `data/services.ts`: catalogue illustration, icon, text, WhatsApp enquiry link |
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

Keep components focused, typed and accessible. Prefer data-driven repeated cards. Do not add placeholder reviews or invented service details. Build contact links through `lib/contact.ts` and image URLs through `lib/assets.ts`.
