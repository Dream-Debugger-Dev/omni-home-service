# Homepage Wireframe — Omni Home Service

Single-page, cleaning-services-focused website inspired by the client's reference at https://urbanprodeepcleaning.com/ while retaining original Omni branding and copy. The section ids are canonical (`src/data/navigation.ts`).

## 01. Header
Original Omni logo, five anchor links (Services, Why Omni, About, FAQs, Contact), Call and WhatsApp buttons. Below 860 px the links and both buttons move into an accessible menu.

## 02. Hero (`#top`)
Home deep cleaning in Hyderabad, concise supporting copy, Call and WhatsApp buttons, a compact Google rating chip, and a brand visual built from the supplied red mark with the four services around it. No stock photography.

## 03. Trust (`#trust`)
Dark band with the client-supplied statements, word for word:
- Skilled & Experienced Cleaning Experts
- Exceptional Quality & Precision
- Customer-Focused Service

Beside them the Google rating card: 5.0 / 27 reviews, labelled "Google rating", dated "As of 30 Nov 2026", linked to https://maps.app.goo.gl/5rsidWr5NEthbYHBA. A manual snapshot: never labelled live or automatically updated.

## 04. Cleaning services (`#services`)
Four cards with the client's catalogue illustrations (not photos of completed jobs; the page says so):
- Sofa & Upholstery Cleaning
- Kitchen Cleaning
- Bathroom Cleaning
- Window Cleaning

Draft descriptions come from the supplied screenshots. Confirm exact inclusions with the client.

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
