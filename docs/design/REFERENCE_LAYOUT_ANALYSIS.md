# Reference Layout Analysis — Omni Home Service

**Status:** Implemented on 7 Dec 2026 (batches A to C, commits `8209262`, `842582f`, `7c2cdb2`). The owner approved the plan and its seven decisions (section 9) on 7 Dec 2026. Release status: `docs/delivery/IMPLEMENTATION_PLAN.md`, Phase 6.

## 1. Purpose and rules
The client reviewed https://urbanprodeepcleaning.com/ and wants Omni's homepage to follow its **section sequence, content flow and element placement**. The client does **not** want its branding or exact design copied.

What we follow: the order of the twelve sections, which elements sit where inside each, and how each section collapses on a phone.

What we do not copy: its logo, colours, typography, photos, icons, code, wording, numbers or claims. Omni keeps its own palette (red `#EC080A`, deep red `#97090C`, charcoal `#171717`, white, blush `#FFF1F1`, slate), Manrope and DM Sans, the supplied Omni logo, and the approved visual pack.

Business-accuracy rule for every section: use client-confirmed information only. No invented prices, experience, project counts, testimonials, certifications, guarantees, opening hours or service coverage.

## 2. How the reference was studied
No reference screenshots were attached to the request, so the live site was rendered in headless Chrome (7 Dec 2026) at 1440 px (desktop) and 390 px (phone). The header and hero were also measured at 820 px. Only structure was recorded: section order, heights, backgrounds, column counts, element positions, labels and animation. No images, code or body text were saved. The phone column counts were checked by measuring element positions, not assumed.

## 3. Reference structure, as measured
| # | Reference section | Desktop (1440 px) | Phone (390 px) |
|---|---|---|---|
| 1 | Header | Logo left, four links centred (Home, About, Services, Contact), phone CTA right | Logo and menu button; links in a panel |
| 2 | Hero, 796 px tall | Three zones: copy 620 px (buttons side by side, trust labels listed below), model image 372 px (bottom-aligned), form 248 px; small statistics above the model and above the form | Everything stacks, about 2,000 px: copy, buttons stacked and centred, trust labels, model, statistics, form. The hero already stacks at 820 px |
| 3 | Benefits, 470 px | Four columns, numbered 01 to 04 | One column |
| 4 | Services, 1,445 px | Heading, then a three-column grid of cards (image, name, short text, link) | One column |
| 5 | About, 840 px | Two columns: text and two value points left; right, a 2 × 2 image collage with a round experience badge over its centre | Text, then the images stacked |
| 6 | Moving ticker, 139 px | Red band, eight service names, endless horizontal animation | Same band, 124 px |
| 7 | Call-to-action banner, 384 px | Full-width, centred: heading, one line, one button | Same, centred |
| 8 | Recent work gallery, 713 px | Four columns in one row; category labels sit over the images | One column of four |
| 9 | Statistics, 283 px | Dark band, four large numbers with labels | One column |
| 10 | Testimonials, 629 px | Carousel of customer feedback cards with dots | One card at a time |
| 11 | Contact, 697 px | Form left (630 px), contact card right | Heading, form, then card |
| 12 | Footer, 553 px | Logo left; three headed columns (Quick Links, Our Services, Contact Us); social icons; copyright | Logo centred, then the three groups in one column |

Where Omni's phone layout deliberately differs from the reference (Benefits, Gallery, Statistics), section 4 says so and why.

## 4. Section map (as built)
Omni's page, in order. Heights are from the 7 Dec 2026 build at 1440 px; the whole page is 9,928 px tall at 1440 px and 15,357 px at 390 px.

### 1. Header
- **Component:** `SiteHeader`. **Status:** done.
- **Desktop:** the original horizontal logo left; Home, About, Services, Contact centred; right, a red "Call to book" phone button (label above the number) and a smaller WhatsApp button, icon-only below 1100 px. **Mobile (860 px and below):** logo and menu button; the panel holds the four links, Call and WhatsApp; Escape closes it.
- **Assets:** original horizontal logo.
- **Client to confirm:** the wording "Call to book". There is no online booking system, so the button is a phone call; the label can become "Call us" if the client prefers.

### 2. Hero (846 px)
- **Components:** `HeroSection`, `EnquiryForm` (compact), `GoogleRatingBadge`. **Status:** done.
- **Desktop (1200 px and up):** three zones. Left: eyebrow, the client tagline as H1, description, Call and WhatsApp buttons, the three trust points. Centre: the transparent smiling model on a blush disc with a dashed ring and sparkles, bottom-aligned, with a faint Omni watermark behind it. Right: statistics (the Google snapshot and the number of services) above a short enquiry form. **900 to 1199 px:** copy and model side by side, the panel as a full-width row below. **Below 900 px:** copy, model, statistics, form.
- **The model:** portrait 3:4, `object-fit: contain`, never cropped; decorative (`alt=""`, `aria-hidden`); loaded eagerly with `fetchpriority=high`; `srcset` 540, 810 and 1086 w. A visible caption says "Illustrative AI-generated image." The shirt is unbranded: the cutout's arms cover the chest, so the official logo cannot be placed cleanly.
- **Dropped:** the four orbiting service chips and the large red mark (the files stay in the repository). The ticker and services section cover what they showed.
- **Assets:** `public/images/hero/omni-hero-model.png` (original) and its WebP copies in `public/images/hero/web/`; original watermark.
- **Client to confirm:** that the three trust statements are the client's own and true for Omni (section 6).

### 3. Benefits (380 px)
- **Components:** `BenefitsSection`, `src/data/benefits.ts`. **Status:** done.
- **Desktop:** four equal cards with an icon and an outlined number 01 to 04; the row overlaps the bottom of the hero by a little so the two read as layers. **Tablet (600 to 1023 px):** 2 × 2. **Phone:** one column, as in the reference.
- **Content:** only confirmed facts, built from the data files: the number of services and the area summary, the property types, call / WhatsApp / email, and being based in Hyderabad. Nothing about equipment, products, training, eco claims or speed.

### 4. Services (2,726 px)
- **Components:** `ServicesSection`, `ServiceCard`, `ServiceVisual`, `ServiceEnquiryCard`. **Status:** done.
- **Desktop and from 900 px:** three columns. 11 services plus the closing "Not sure which service?" tile are 12 tiles, four full rows. **640 to 899 px:** two columns. **Below 640 px:** one column of compact rows (picture beside the title, description and buttons below).
- **Every card:** a 4:3 picture, a red icon badge, number and category tag, the title, the description, and two round icon buttons at the foot: WhatsApp (the official glyph, on WhatsApp green; the message names the service) and Phone (red). Each button carries a label that names the action and the service.
- **Pictures:** the 11 pack images, AI-generated and illustrative, fitted with `contain` so the title baked into each is never cropped. The note "Images are illustrative AI-generated visuals. They do not show Omni's team or completed jobs." sits under the grid. The client's four catalogue PNGs stay in `public/assets/services/` and can be restored per service (see `src/data/services.ts`).
- **Client to confirm:** the seven drafted descriptions (carpet and the six property types), and exact inclusions.

### 5. About (989 px)
- **Component:** `AboutSection`. **Status:** done.
- **Desktop (860 px and up):** left, eyebrow, heading, two paragraphs, the three client value statements as icon rows, and an "Ask us a question" link. Right, a 2 × 2 collage of four service pictures (house, office, kitchen, sofa & upholstery), the right column set 28 px lower, with the Omni mark on a white round tag in the centre where the reference puts its experience badge. The note about AI-generated images sits under the collage. **Below 860 px:** text, then the collage.
- **Not shown:** any experience figure, badge or team claim. The client has supplied none.
- **Surface:** blush.
- **Client to confirm:** the company story (founding, team) and real photos for the collage.

### 6. Moving service ticker (97 px)
- **Component:** `ServiceTicker`. **Status:** done.
- **Behaviour:** a charcoal band that scrolls the 11 approved service names from `src/data/services.ts`, separated by the Omni sparkle. The repeated half is `aria-hidden`. A 44 px pause / play button sits beside the band, outside the clipped area, and works whether or not it is focused or hovered; resting the pointer on the names also pauses them. With `prefers-reduced-motion: reduce` nothing moves: the names wrap in rows, the repeat is hidden and the button is removed. No unrelated services.

### 7. Call-to-action banner (492 px)
- **Component:** `CtaBanner`. **Status:** done.
- A full-width red band with the logo's rings, sparkles and the original watermark. Centred: "A cleaner space starts with a conversation.", one line of text and a Contact button to the enquiry section, with Call and WhatsApp as secondary buttons. The wording avoids "book" claims.

### 8. Gallery (1,439 px)
- **Component:** `GallerySection`, data in `src/data/gallery.ts`. **Status:** done, in its "Service gallery" mode.
- **Heading:** "Service gallery". It becomes "Recent work" automatically once `projectPhotos` in `src/data/gallery.ts` has entries; the section then shows only those photos.
- **Layout:** 11 service pictures plus a note tile, 12 tiles. **4 columns** from 1100 px (three full rows), **3 columns** from 700 to 1099 px, **2 columns** below 700 px. On phones the first tile and the note tile take the full width, so the rows between are even and no cell is empty. Each picture is a full 4:3 image, never cropped.
- **Honesty:** every tile has the service name and a visible "Illustration" tag under it, and the last tile says in words: "Images are illustrative AI-generated visuals. They do not show Omni's team or completed jobs." The pack images are never presented as completed projects.
- **Differs from the reference** (one column of four): with 11 tiles one column would be a very long scroll.
- **Client to confirm:** real project photos, with permission, captions and categories.

### 9. Statistics (319 px)
- **Component:** `StatsSection`. **Status:** done.
- **Surface:** a charcoal sheet with rounded top corners that slides 36 px over the gallery above it.
- **Four tiles, confirmed facts only:** the Google rating snapshot (5.0, 27 reviews, "As of 30 Nov 2026", linked to the profile, restyled for dark); the number of approved services (11); "Based in Hyderabad"; and Call, WhatsApp and email buttons. **Layout:** four in a row from 1100 px, 2 × 2 from 480 to 1099 px, one per row below 480 px.
- **Not shown:** clients, jobs, years, satisfaction rate. The reference's "11K / 15+ / 1200+ / 99%" are not Omni facts.
- **Client to confirm:** real figures, only with evidence.

### 10. Testimonials
- **Component:** `TestimonialsSection`, data in `src/data/testimonials.ts` (empty). **Status:** intentionally hidden: it renders nothing until the client supplies genuine, approved testimonials.
- **In its place:** "How an enquiry works" (`WhyOmniSection`, three steps, now a light section) and the FAQ.
- **Client to confirm:** testimonials with consent (name or initials, service, date), or permission to quote Google reviews.

### 11. Contact (1,056 px)
- **Components:** `ContactSection`, `EnquiryForm` (full). **Status:** done.
- **Desktop (above 960 px):** form card left; business contact card right (Call, WhatsApp, email, the Google profile, Hyderabad). **Below:** form, then card.
- **Form mechanism (no backend exists or is allowed in v1):** name, phone, service (the 11, or "Not sure yet") and a message. "Send on WhatsApp" and "Send by email" open WhatsApp or the visitor's email app with the message ready; the visitor presses Send there. The form validates name and phone, labels every field, and says plainly: "This form does not send anything by itself." After a click it says "Nothing has been sent yet." It never claims a message was sent or received.
- **Client to confirm:** the preferred enquiry channel; whether a third-party form service is acceptable (it would need an account, spam control and a privacy notice); opening hours (not published); service-area wording.

### 12. Footer (524 px)
- **Component:** `SiteFooter`. **Status:** done.
- A charcoal sheet with rounded top corners sliding over the contact section. The white logo and a description; Quick links (Home, About, Services, Contact); Services (all 11, each linking to its card); Contact; a bottom row with the copyright and "Back to top". Four columns above 1100 px, a three-column arrangement (brand on its own row) from 681 to 1100 px, one column on phones. No social icons: no accounts were supplied.
- **Client to confirm:** social links.

## 5. Reference claims that are not adopted
These appear on the reference site and are not verified Omni facts, so none of them is used: 11K happy clients, 15+ years of experience, 1200+ projects, 99% satisfaction, 24/7 support, 100% eco-friendly. Also not used: its benefit claims (advanced equipment, eco-friendly products, trained professionals), its About claims (trusted service, experienced professionals) and its testimonials.

## 6. Overlap and claims audit (7 Dec 2026)
Measured by comparing the visible text of the Omni page with the rendered reference page.
- Shared wording is small. Apart from the two phrases below, the longest shared run is four words ("professional deep cleaning for", "sofa & upholstery cleaning"), which are generic phrases and our own service names. None of the reference's numeric claims appear on the Omni page (the build check scans for them).
- The longest shared phrase (11 words) is the three trust statements: **Skilled & Experienced Cleaning Experts, Exceptional Quality & Precision, Customer-Focused Service**. Omni's repository records them as client-supplied wording, so they stay, but they are word for word the reference's hero labels and include an experience claim. **The client should confirm they are their own and true for Omni.** They appear in the hero and in About.
- One descriptive phrase is shared (kitchen: chimneys, sinks, cabinets and countertops). The owner chose on 2 Dec 2026 to keep the four screenshot-based descriptions unchanged.
- The eyebrow "BOOK YOUR CLEANING TODAY" was removed with the old contact section. The header button says "Call to book" (see section 4).
- The structured data and copy say "Hyderabad" at city level only. The owner's note on the SEO branch says the core market is Gachibowli and the Financial District and that citywide fulfilment is not confirmed, so no copy promises coverage; the benefits tile says "Tell us where you are and we'll confirm availability".
- The link-preview cover still lists only four services (client artwork; unchanged).

## 7. Components
Existing and reused: `SiteHeader`, `SiteFooter`, `QuickContact`, `BrandImage` (now with `srcset`), `ServiceCard`, `ServiceVisual` (now with an optional `sizes`), `ServiceEnquiryCard`, `Eyebrow`, `Sparkle`, `EnquiryLink`, `GoogleRatingBadge`, `FAQSection`, `WhyOmniSection`, and the data files. New: `BenefitsSection`, `CtaBanner`, `ServiceTicker`, `GallerySection`, `StatsSection`, `TestimonialsSection`, `EnquiryForm`, `WhatsAppIcon`. Retired: `TrustSection` (its statements moved to the hero and About, its rating to the hero and the statistics band).

## 8. How Omni stays distinct
Same order and placement as the reference; different identity. The blush disc with a dashed ring and red sparkles from the logo is the recurring motif. Section rhythm alternates light and dark: hero (blush), benefits (white), services (white), about (blush), ticker (charcoal), call-to-action (red), gallery (white), statistics (charcoal sheet), how it works (white), FAQ (blush), contact (white), footer (charcoal sheet). Cards share one radius, border and shadow. Numbers are outlined, icons sit in red circles, and headings keep the one-red-word treatment.

## 9. Owner decisions (approved 7 Dec 2026)
1. **Form mechanism:** compose-and-send via WhatsApp or email; no backend.
2. **Gallery:** an illustrative, clearly labelled "Service gallery" until real project photos exist.
3. **Testimonials slot:** hidden, with how-it-works and the FAQ in its place.
4. **Statistics:** the rating snapshot and the service count, plus two non-numerical tiles.
5. **Trust points:** the three client statements in the hero (and About); four fact-based items in Benefits.
6. **Visual pack:** all 11 service cards use the pack images; the client's four catalogue illustrations stay on disk and can be restored; AI-generated imagery carries visible disclosure.
7. **Hero chips:** dropped.
Later the same day the owner also asked for two changes, both done: the "Enquire on WhatsApp" text link on each service card became WhatsApp and Phone icon buttons, and the generic chat bubble became the real WhatsApp glyph (Simple Icons, CC0 1.0).

## 10. Implementation record
- **Batch A, foundations** (commit `8209262`): visual pack integration (WebP copies, `srcset`, image registry), section ids, header and footer, three-column services.
- **Batch B, conversion path** (`842582f`): hero with model, statistics and form; `EnquiryForm`; contact section; benefits; CTA banner; service-card icon buttons; the WhatsApp glyph.
- **Batch C, supporting sections** (`7c2cdb2`): about collage, ticker, gallery, statistics, testimonials slot, light how-it-works, footer sheet.
- **Batch D, documentation and QA:** this document and the others listed in `docs/README.md`; results in `docs/delivery/IMPLEMENTATION_PLAN.md` (Phase 4c).

Nothing is pushed or deployed without the owner's explicit approval, which he gave once the work was finished (Phase 6 of the implementation plan).
