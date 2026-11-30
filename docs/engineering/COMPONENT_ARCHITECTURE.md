# Component Architecture

## Built
| Component | Path | Notes |
|---|---|---|
| `TopBar` | `components/layout/TopBar.tsx` | Brand line and tap-to-call link (call link only on phones) |
| `SiteHeader` | `components/layout/SiteHeader.tsx` | Horizontal logo, section navigation, Call button, mobile menu (closes on link and Escape) |
| `SiteFooter` | `components/layout/SiteFooter.tsx` | White logo on charcoal, footer navigation, call, WhatsApp, email, Google profile |
| `BrandImage` | `components/ui/BrandImage.tsx` | Renders one supplied image from `config/brand.ts` or `data/services.ts` with its size and alt text; `decorative` makes it `alt=""` and `aria-hidden` |
| `Sparkle` | `components/ui/Sparkle.tsx` | Decorative four-point star, as in the logo |
| `Eyebrow` | `components/ui/Eyebrow.tsx` | Small uppercase label above headings |
| `EnquiryLink` | `components/ui/EnquiryLink.tsx` | Email enquiry with the standard subject line |
| `HeroSection` | `sections/HeroSection.tsx` | Tagline, Call and WhatsApp buttons, brand-mark visual with the four services around it |
| `IntroSection` | `sections/IntroSection.tsx` | Dark brand-statement band with the watermark |
| `ServicesSection` | `sections/ServicesSection.tsx` | Four cards from `data/services.ts`: catalogue illustration, icon, text, WhatsApp enquiry link |
| `ApproachSection` | `sections/ApproachSection.tsx` | Steps from `data/approach.ts`, beside the business card |
| `AboutSection` | `sections/AboutSection.tsx` | Primary logo on blush, short introduction |
| `FAQSection` | `sections/FAQSection.tsx` | Accordion from `data/faqs.ts`; every answer stays in the HTML (`hidden` when closed) |
| `ContactSection` | `sections/ContactSection.tsx` | Call and email buttons, WhatsApp card with the profile picture |
| `HomePage` | `pages/HomePage.tsx` | Composes the sections inside `<main>` |

## Planned
- Google rating badge (data is in `data/googleRating.ts`, not displayed yet)
- Three value points from the client brief (Skilled & Experienced Cleaning Experts, Exceptional Quality & Precision, Customer-Focused Service)
- Floating WhatsApp action and a mobile call bar
- `components/ui/Button` and `components/ui/SectionHeading`, once a second section needs the same markup
- `sections/GallerySection` (approved client photos only)
- `sections/TestimonialsSection` (verified content only)

Keep components focused, typed and accessible. Prefer data-driven repeated cards. Do not add placeholder reviews or invented service details. Build contact links through `lib/contact.ts` and image URLs through `lib/assets.ts`.
