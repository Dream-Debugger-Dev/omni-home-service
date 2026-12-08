# Homepage Wireframe — Omni Home Service

Single-page, cleaning-services-focused website. Since 7 Dec 2026 its section order and element placement follow the client's reference, https://urbanprodeepcleaning.com/, while the branding, wording, imagery and numbers are Omni's own (`docs/design/REFERENCE_LAYOUT_ANALYSIS.md` maps every section). The section ids are canonical (`src/data/navigation.ts`).

Order: 00 header, 01 hero, 02 benefits, 03 services, 04 about, 05 ticker, 06 call-to-action, 07 gallery, 08 statistics, 09 testimonials (hidden), 10 how an enquiry works, 11 FAQ, 12 contact, 13 footer.

## 00. Header
Original Omni horizontal logo left; Home, About, Services, Contact centred; a red "Call to book" button (the phone number beneath the label) and a WhatsApp button right (icon-only below 1100 px). Below 860 px the links and both buttons move into an accessible menu. A thin top bar above carries the brand line and, on phones, a tap-to-call link.

## 01. Hero (`#top`)
Three zones on desktop (1200 px and up):
- **Left:** eyebrow, the client's tagline "A clean home, a healthy home." as the headline, a line on deep cleaning in Hyderabad for the approved property types (built from `src/data/services.ts`), Call and WhatsApp buttons, and the three client trust points as a checklist.
- **Centre:** the transparent smiling cleaning-professional model on a blush disc with a dashed ring, red sparkles and a faint Omni watermark. Bottom-aligned, never cropped. A small caption under it reads "Illustrative AI-generated image."
- **Right:** two statistics tiles (the dated Google 5.0 / 27 snapshot and "11 cleaning services") above a short enquiry card (name, phone, service; Send on WhatsApp / Send by email).

At 900 to 1199 px the copy and model sit side by side and the right-hand panel becomes a row below them. Below 900 px everything stacks: copy, model, statistics, form.

## 02. Benefits (`#benefits`)
Four cards in a row (2 × 2 on tablets, one column on phones), each with a red icon, an outlined number 01 to 04, a title and one line. Only confirmed facts: the number of services and what they cover, the property types, call / WhatsApp / email, based in Hyderabad. The row overlaps the bottom of the hero by a little.

## 03. Cleaning services (`#services`)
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

Each card has the same 4:3 picture frame (the visual pack image, fitted with `contain` so its baked-in title is never cropped), an icon badge on its lower edge, a number and category tag, the title, a short description and two round icon buttons: WhatsApp (green, the real WhatsApp glyph; the message names the service) and Phone (red). A service with no picture would show a designed fallback tile. Under the grid: "Images are illustrative AI-generated visuals. They do not show Omni's team or completed jobs."

Layout: 3 columns from 900 px, 2 from 640 px. Below 640 px each service is a compact row (small picture beside the title, description and buttons below) so twelve cards do not become a very long scroll. 12 tiles fill every row at every width.

Draft descriptions: four come from the supplied screenshots, seven state only the service name. Confirm exact inclusions with the client.

## 04. About (`#about`)
Blush band. Left: eyebrow, "Deep cleaning in Hyderabad.", two short paragraphs built from the service data, the three client value statements as icon rows, and an "Ask us a question" link. Right: a 2 × 2 collage of four service pictures (the right column sits a little lower) with the Omni mark on a white round tag in the centre, and the AI-image note beneath. No experience badge, number or team claim.

## 05. Moving ticker (`#ticker`)
Charcoal band scrolling the 11 approved service names separated by sparkles, with a pause / play button at the right. Still and wrapped, with no button, when the visitor prefers reduced motion.

## 06. Call-to-action banner (`#cta`)
Full-width red band with rings, sparkles and the original watermark. Centred heading ("A cleaner space starts with a conversation."), one line of text and a Contact button, with Call and WhatsApp as secondary buttons.

## 07. Gallery (`#gallery`)
"Service gallery": 11 service illustrations in a 4-column grid (3 on tablets, 2 on phones), each with the service name and an "Illustration" tag under it, and a twelfth charcoal tile that says what the images are and links to Contact. When real, approved project photos are added (`src/data/gallery.ts`), the heading becomes "Recent work" and only those photos are shown.

## 08. Statistics (`#stats`)
Charcoal sheet with rounded top corners, sliding up over the gallery. Four tiles: the Google rating snapshot (5.0, 27 reviews, "As of 30 Nov 2026", linked to the profile), "11 Cleaning services", "Based in Hyderabad", and Call / WhatsApp / email buttons. Four in a row on desktop, 2 × 2 on tablets, one per row on small phones.

## 09. Testimonials (`#testimonials`)
Not on the page. The section appears only when `src/data/testimonials.ts` holds genuine, approved entries. How an enquiry works and the FAQ take its place.

## 10. Why Omni (`#why-omni`)
A light section: "Good care is in the details." and three numbered enquiry steps (start with a conversation, understand what matters, plan the next step), without guarantees, response times or operational claims.

## 11. FAQs (`#faq`)
Blush band. Cleaning-specific questions; avoid unsupported promises (two questions today).

## 12. Contact (`#contact`)
Enquiry card on the left (name, phone, service, message; Send on WhatsApp / Send by email; says plainly that it sends nothing by itself). Business contact card on the right (Call, WhatsApp, email, Find us on Google, Based in Hyderabad, Telangana). Stacked below 960 px. No opening hours are published.

## 13. Footer (`#footer`)
Charcoal sheet with rounded top corners sliding up over the contact section: white logo and description, Quick links, all 11 services (each links to its card), Contact (phone, WhatsApp, email, Google profile, Hyderabad), copyright and back to top. No social icons until the client supplies accounts.

## Global elements
Persistent contact action: a Call and WhatsApp dock on phones, a floating WhatsApp button on larger screens. It respects safe areas and fades out while `#cta`, `#contact` or the footer is on screen, so it never covers them.
