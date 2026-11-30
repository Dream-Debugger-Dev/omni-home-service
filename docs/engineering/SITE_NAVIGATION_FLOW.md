# Site Flow, Navigation and Technical Specification
## Omni Home Service — Version 1 static website

## 1. Sitemap / page structure
Version 1 is a single-page website with anchor navigation.

```text
/
├── #top        Hero / homepage
├── #services   Services overview
├── #approach   How the enquiry conversation works
├── #about      About Omni Home Service
├── #faq        Frequently asked questions
├── #contact    Final contact CTA
└── Footer      Contact information and quick links
```

## 2. Navigation map
| Navigation label | Destination | Behaviour |
|---|---|---|
| Logo / wordmark | #top | Scroll to page top |
| Services | #services | Scroll to services |
| Our approach | #approach | Scroll to approach |
| About | #about | Scroll to about |
| FAQs | #faq | Scroll to FAQ |
| Let's talk | Email | Opens visitor's email client |
| Call CTA | Telephone | Opens device dialler |

## 3. Main user journeys
### Journey A — Explore services
Homepage → Services → Enquiry link → Email client.

### Journey B — Learn about the business
Homepage → Our approach / About → Contact CTA → Email client.

### Journey C — Direct contact
Header or footer → Call / Email → Device dialler or email client.

## 4. Technical architecture
### Selected stack
- React
- TypeScript
- Vite
- Tailwind CSS v4
- Lucide React icons
- Motion dependency available if a specific animation is justified
- GitHub Actions
- GitHub Pages

### Why this stack
The project is a static marketing website. Vite produces static build assets that can be hosted on GitHub Pages. A server runtime or database is not required for the current scope.

### Runtime flow
Visitor browser → GitHub Pages static files → React application.

### Source organisation
- src/config — confirmed business configuration
- src/components/layout — top bar, header, footer
- src/components/ui — wordmark, eyebrow label, enquiry link
- src/sections — homepage sections, one component each
- src/pages — page composition (HomePage); new pages go here if approved
- src/data — structured website content
- src/hooks — reusable React hooks
- src/lib — shared utilities, including contact-link builders
- src/styles — global styles, design tokens and per-section partials

See `ARCHITECTURE.md` for the full layer and style rules.
- public/assets — images, branding and static assets
- docs — project and implementation documentation

## 5. Hosting and deployment
- Repository: Dream-Debugger-Dev/omni-home-service
- Branch: main
- Build command: npm run build
- Build output: dist/
- Deployment: GitHub Actions to GitHub Pages
- Vite base path: ./

GitHub repository setting required: Settings → Pages → Build and deployment → GitHub Actions.

## 6. Custom domain
Domain purchase and final domain are pending. After purchase:
1. Add the confirmed domain in GitHub Pages settings.
2. Configure registrar DNS using GitHub's current instructions for the selected domain type.
3. Verify DNS and domain ownership.
4. Enable HTTPS once certificate provisioning is available.
5. Update canonical metadata, sitemap and robots.txt with the real domain.

Do not commit a placeholder CNAME or invent DNS records.

## 7. Contact destinations
- Email: mailto:omnihomeservice1@gmail.com
- Phone: tel:07842306364

- WhatsApp: the same number supports WhatsApp (confirmed 30 Nov 2026), so a WhatsApp CTA may link to `https://wa.me/917842306364`. Build it in `src/lib/contact.ts`, like the other links.

## 8. Technical constraints
- Static-only for v1; no API or secret keys.
- Keep business contact information centralized in src/config/business.ts.
- Preserve GitHub Pages compatibility.
- No fabricated structured business data.
- Add LocalBusiness structured data only after all included fields are verified.
