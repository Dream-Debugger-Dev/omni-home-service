# Component Architecture

## Built
| Component | Path | Notes |
|---|---|---|
| `TopBar` | `components/layout/TopBar.tsx` | Brand line and call link |
| `SiteHeader` | `components/layout/SiteHeader.tsx` | Wordmark, section navigation, mobile menu state |
| `SiteFooter` | `components/layout/SiteFooter.tsx` | Wordmark, footer navigation, contact details |
| `Wordmark` | `components/ui/Wordmark.tsx` | Temporary typographic mark, not a final logo |
| `Eyebrow` | `components/ui/Eyebrow.tsx` | Small uppercase label above headings |
| `EnquiryLink` | `components/ui/EnquiryLink.tsx` | Email enquiry with the standard subject line |
| `HeroSection` | `sections/HeroSection.tsx` | |
| `IntroSection` | `sections/IntroSection.tsx` | Dark brand-statement band |
| `ServicesSection` | `sections/ServicesSection.tsx` | Cards from `data/services.ts` |
| `ApproachSection` | `sections/ApproachSection.tsx` | Steps from `data/approach.ts` (the planned `ProcessSection`) |
| `AboutSection` | `sections/AboutSection.tsx` | |
| `FAQSection` | `sections/FAQSection.tsx` | Accordion from `data/faqs.ts` |
| `ContactSection` | `sections/ContactSection.tsx` | Final call to action |
| `HomePage` | `pages/HomePage.tsx` | Composes the sections inside `<main>` |

## Planned
- `components/ui/Button` and `components/ui/SectionHeading`, once a second section needs the same markup
- `sections/GallerySection` (approved client photos only)
- `sections/TestimonialsSection` (verified content only)

Keep components focused, typed and accessible. Prefer data-driven repeated cards. Do not add placeholder reviews or invented service details. Build contact links through `lib/contact.ts`.
