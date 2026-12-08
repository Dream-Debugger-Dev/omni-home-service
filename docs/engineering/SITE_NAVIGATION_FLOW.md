# Site Navigation Flow & Technical Specification — Omni Home Service
**Version:** 3.0 (7 Dec 2026: the homepage follows the reference site's twelve-section flow; see `docs/design/REFERENCE_LAYOUT_ANALYSIS.md`) | **Product:** Static single-page cleaning-services website

## 1. Page structure
The ids below are canonical. They are defined once in `sectionIds` in `src/data/navigation.ts` and set by each section component; change one there and in its component together, and update this file.

```text
/
├── #top           Hero: tagline, Call and WhatsApp, three trust points, model, statistics, quick enquiry form
│                  (the <main> element also carries id="top", so "Home" and the logo go to the very top)
├── #benefits      Four confirmed benefits, overlapping the bottom of the hero
├── #services      Eleven service cards + "Not sure which service?" tile
│                  (each card has its own anchor, #service-<service id>, which the footer links to)
├── #about         Text, the three value statements, a 2 x 2 picture collage
├── #ticker        Moving band of the 11 approved service names (pause button)
├── #cta           Full-width red call-to-action banner
├── #gallery       "Service gallery" of illustrations (becomes "Recent work" when real photos exist)
├── #stats         Dark band: Google snapshot, service count, based in Hyderabad, call / WhatsApp / email
├── #testimonials  Rendered only when src/data/testimonials.ts has genuine entries (hidden today)
├── #why-omni      How an enquiry works: three steps
├── #faq           Cleaning FAQs
├── #contact       Enquiry form and business contact card
└── #footer        Logo, quick links, all services, contact, copyright
```

The old `#trust` section no longer exists: its three statements moved to the hero and About, its Google rating to the hero and the statistics band. There are no per-service pages.

## 2. Navigation
- Logo → #top
- Home → #top
- About → #about
- Services → #services
- Contact → #contact
- The header has Call (phone number, labelled "Call to book") and WhatsApp buttons; on wide screens they sit beside the links, and below 860 px the links and both buttons move into the menu. The WhatsApp button is icon-only below 1100 px.
- Footer: Quick links (the same four links), Services (all 11, each to `#service-<id>`), Contact (phone, WhatsApp, email, Google profile, Hyderabad), back to top.
- Call-to-action banner and gallery note tile: "Contact us" → #contact.
- Google rating (hero tile, statistics band, contact card, footer) → https://maps.app.goo.gl/5rsidWr5NEthbYHBA

Other sections have no navigation link; the page is short enough to scroll. `src/data/navigation.ts` holds the links (`primaryNav`, `footerNav`) and `serviceAnchor()`.

## 3. User journeys
1. Visitor lands on the hero, understands the deep-cleaning offer, then taps Call or WhatsApp, or fills the short enquiry form (name, phone, service).
2. Visitor browses the 11 service cards and taps the WhatsApp icon on the relevant one (the message names the service) or the Phone icon, or uses the "Not sure which service?" tile.
3. Visitor checks trust: the Google rating snapshot (hero and statistics band) opens the Google listing, where the current reviews are.
4. Visitor reads About, sees the service ticker and the gallery of illustrations (labelled as such), then how an enquiry works and the FAQ.
5. Visitor sends an enquiry from the contact section: the form opens WhatsApp or their email app with the message ready, and they press Send there.

## 4. Stack and architecture
- React + TypeScript + Vite
- Tailwind CSS v4 (installed; the styles are the partials in `src/styles/`)
- Lucide React for icons, plus one hand-made glyph (`WhatsAppIcon`, from Simple Icons, CC0)
- Existing build-time prerender scripts and SEO helpers
- GitHub Actions → GitHub Pages static `dist/`
- Preserve Vite `base: './'`; build image URLs with `assetUrl()` (`src/lib/assets.ts`)

## 5. Static rating implementation
Display the manually maintained Google snapshot:
- Rating: 5.0
- Review count: 27
- Profile link: https://maps.app.goo.gl/5rsidWr5NEthbYHBA
- Date: "As of 30 Nov 2026"

The values live in one data object (`src/data/googleRating.ts`). Every display links to Google, carries a "Google rating" label and the date, and avoids "live", "real-time" or "automatically updated". No Google Places API, API key, paid billing, Worker or backend is in v1 scope. The rating stays out of the structured data.

## 5b. Persistent contact actions
`QuickContact` (`src/components/layout/QuickContact.tsx`) stays on screen:
- Phones (680 px and below): a bottom dock with Call and WhatsApp, sized for touch and padded with `env(safe-area-inset-*)`.
- Wider screens: a round floating WhatsApp button, bottom right; its label shows on hover and keyboard focus.
- It fades out and leaves the tab order while `#cta`, `#contact` or the footer is on screen, so it never covers those controls.

## 5c. The enquiry form (no backend)
`EnquiryForm` appears twice: compact in the hero (name, phone, service) and full in `#contact` (plus a message). There is no server, database or form service in v1, so:
- "Send on WhatsApp" opens `https://wa.me/917842306364?text=...` in a new tab; "Send by email" opens a `mailto:` link with the subject "Enquiry for Omni Home Service". The message is built by `src/lib/enquiry.ts` from what the visitor typed.
- The form validates name and phone, labels every field and moves focus to the first error.
- It says "This form does not send anything by itself", and after a click "Nothing has been sent yet." It never claims a message was sent, received or saved.
- If the client later approves a form service or a backend, replace `openLink` in `src/lib/enquiry.ts` and change the wording on the page in the same change.

## 6. Contact links
- Phone: `tel:+917842306364` (international form of 07842306364, so it dials from any country)
- Email: `mailto:omnihomeservice1@gmail.com`
- WhatsApp: `https://wa.me/917842306364` (number confirmed as WhatsApp-enabled)
Use the builders in `src/lib/contact.ts`; do not duplicate contact destinations in components.

## 7. GitHub Pages deployment
- Repository: Dream-Debugger-Dev/omni-home-service
- Branch: main
- Build: `npm ci && npm run build`
- Output: `dist/`
- Deployment: existing GitHub Actions workflow
- Domain: not yet confirmed; do not add a placeholder CNAME.

## 8. SEO and content constraints
Use the existing SEO generation pipeline. Only publish verified business details. Do not invent opening hours, address, service areas, price lists, ratings beyond the supplied 5.0 / 27 snapshot, review text or structured-data properties. No runtime backend is required.
