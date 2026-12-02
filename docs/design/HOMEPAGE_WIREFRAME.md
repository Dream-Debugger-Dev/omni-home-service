# Homepage Wireframe — Omni Home Service

Single-page, cleaning-services-focused website inspired by the client's reference at https://urbanprodeepcleaning.com/ while retaining original Omni branding and copy. The section ids are canonical (`src/data/navigation.ts`).

## 01. Header
Original Omni logo, five anchor links (Services, Why Omni, About, FAQs, Contact), Call and WhatsApp buttons. Below 860 px the links and both buttons move into an accessible menu.

## 02. Hero (`#top`)
The client's tagline "A clean home, a healthy home." as the headline, a short line on deep cleaning in Hyderabad for the approved property types (built from `src/data/services.ts`), Call and WhatsApp buttons, a compact Google rating chip, and a brand visual built from the supplied red mark with four of the services around it (Sofa, Kitchen, Bathroom, Windows). No stock photography.

## 03. Trust (`#trust`)
Dark band with the client-supplied statements, word for word:
- Skilled & Experienced Cleaning Experts
- Exceptional Quality & Precision
- Customer-Focused Service

Beside them the Google rating card: 5.0 / 27 reviews, labelled "Google rating", dated "As of 30 Nov 2026", linked to https://maps.app.goo.gl/5rsidWr5NEthbYHBA. A manual snapshot: never labelled live or automatically updated.

## 04. Cleaning services (`#services`)
Eleven cards in the client's order, then a closing "Not sure which service?" tile (Call and WhatsApp), so the grid is 12 tiles:
1. Carpet Cleaning
2. Kitchen Cleaning
3. Bathroom Cleaning
4. Window Cleaning
5. Sofa & Upholstery Cleaning
6. House Deep Cleaning
7. Office Deep Cleaning
8. Apartment Deep Cleaning
9. Villa Deep Cleaning
10. New Building Deep Cleaning
11. Shopping Mall Deep Cleaning

Each card has the same 4:3 picture frame, an icon badge on its lower edge, a number and category tag, the title, a short description and an "Enquire on WhatsApp" link that names the service. Where the client has supplied a catalogue illustration (kitchen, bathroom, window, sofa) the card shows it (illustrations, not photos of completed jobs; the page says so). The other seven show a designed fallback tile: the service icon on a blush disc with a red top bar and red sparkles, until the client supplies the image (`docs/ASSET-MANIFEST.md`).

Layout: 4 columns from 1180 px, 3 from 900 px, 2 from 640 px. Below 640 px each service is a compact row (small picture beside the title, description and link below) so twelve cards do not become a very long scroll. 12 tiles fill every row at every width.

Draft descriptions: four come from the supplied screenshots, seven state only the service name. Confirm exact inclusions with the client.

## 05. Why Omni (`#why-omni`)
Three numbered enquiry steps (start with a conversation, understand what matters, plan the next step) without guarantees, response times or operational claims.

## 06. About (`#about`)
Short business introduction using verified facts only.

## 07. Gallery / reviews (conditional, not built)
`#gallery` and `#reviews`: only real client-provided photographs and genuine customer reviews with permission. Otherwise omitted.

## 08. FAQs (`#faq`)
Cleaning-specific questions; avoid unsupported promises.

## 09. Contact and footer (`#contact`, `#footer`)
Call, email and WhatsApp card, then the footer with contact, Google profile link and Hyderabad location context.

## Global elements
Persistent contact action: a Call and WhatsApp dock on phones, a floating WhatsApp button on larger screens. It respects safe areas and fades out while `#contact` or the footer is on screen, so it never covers them.
