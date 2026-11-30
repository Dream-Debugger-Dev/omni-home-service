# Site Navigation Flow & Technical Specification — Omni Home Service
**Version:** 2.0 | **Product:** Static single-page cleaning-services website

## 1. Page structure
```text
/
├── #top        Cleaning-focused hero
├── #trust      Trust/value points + manual Google rating
├── #services   Four cleaning service cards
├── #why-omni   Why choose Omni / process
├── #about      About the business
├── #gallery    Optional approved photos, only if supplied
├── #reviews    Optional genuine testimonials, only if supplied
├── #faq        Cleaning FAQs
└── #contact    Call, WhatsApp, email and footer
```

## 2. Navigation
- Logo → #top
- Services → #services
- Why Omni → #why-omni
- About → #about
- FAQs → #faq
- Contact → #contact
- Primary conversion actions → Call / WhatsApp / email
- Google rating badge → https://maps.app.goo.gl/5rsidWr5NEthbYHBA

## 3. User journeys
1. Visitor lands on hero → understands home cleaning offer → taps Call or WhatsApp.
2. Visitor browses service cards → selects relevant cleaning category → sends enquiry.
3. Visitor checks trust section → opens Google listing and reads actual reviews.
4. Visitor reads FAQ → contacts Omni.

## 4. Stack and architecture
- React + TypeScript + Vite
- Tailwind CSS v4
- Lucide React
- Existing build-time prerender scripts and SEO helpers
- GitHub Actions → GitHub Pages static `dist/`
- Preserve Vite `base: './'`

## 5. Static rating implementation
Display manually maintained Google snapshot:
- Rating: 5.0
- Review count: 27
- Profile link: https://maps.app.goo.gl/5rsidWr5NEthbYHBA

Keep these values in one configuration/data object. Link the badge to Google. Add a small “Google rating” label and avoid saying “live”, “real-time” or “automatically updated”. No Google Places API, API key, paid billing, Worker or backend is in v1 scope.

## 6. Contact links
- Phone: `tel:07842306364`
- Email: `mailto:omnihomeservice1@gmail.com`
- WhatsApp: `https://wa.me/917842306364` (number confirmed as WhatsApp-enabled)
Use existing `src/lib/contact.ts` builders; do not duplicate contact destinations in components.

## 7. GitHub Pages deployment
- Repository: Dream-Debugger-Dev/omni-home-service
- Branch: main
- Build: `npm ci && npm run build`
- Output: `dist/`
- Deployment: existing GitHub Actions workflow
- Domain: not yet confirmed; do not add a placeholder CNAME.

## 8. SEO and content constraints
Use the existing SEO generation pipeline. Only publish verified business details. Do not invent opening hours, address, service areas, price lists, ratings beyond the supplied 5.0 / 27 snapshot, review text or structured-data properties. No runtime backend is required.
