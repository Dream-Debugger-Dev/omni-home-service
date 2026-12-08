# Client Content Checklist — Omni Home Service

## Supplied / confirmed
- [x] Business name: Omni Home Service
- [x] Original Omni logo and brand kit supplied and committed
- [x] Website reference: https://urbanprodeepcleaning.com/ (and, on 7 Dec 2026, the wish to follow its twelve-section order and placement)
- [x] Four service categories shown with illustrations: Sofa & Upholstery, Kitchen, Bathroom, Window Cleaning
- [x] Final list of 11 service categories approved (2 Dec 2026): Carpet, Kitchen, Bathroom, Window, Sofa & Upholstery, House, Office, Apartment, Villa, New Building, Shopping Mall
- [x] Email: omnihomeservice1@gmail.com
- [x] Phone: 07842306364
- [x] WhatsApp enabled on the same number
- [x] Google Business Profile link: https://maps.app.goo.gl/5rsidWr5NEthbYHBA
- [x] Google result screenshot: 5.0 rating / 27 reviews (30 Nov 2026 snapshot)
- [x] Visual asset pack supplied by the owner (7 Dec 2026): 11 service images and one hero model, AI-generated and illustrative

## Still needed
- [x] Original logo PNGs added to `public/assets/branding/`
- [ ] **Client approval of the AI-generated imagery** (the 11 service pictures and the hero model). They are used on every card, in the hero, the gallery and the About collage, always labelled as illustrations. If the client does not want them, supply real photographs or approved artwork to replace them (`docs/ASSET-MANIFEST.md`). Real, approved photos of completed work, with permission, captions and categories, would also turn the gallery into "Recent work"
- [ ] **Confirm the three trust statements are the client's own and true for Omni**: "Skilled & Experienced Cleaning Experts", "Exceptional Quality & Precision", "Customer-Focused Service". They were supplied by the client but are word for word the reference site's hero labels, and the first is an experience claim. They appear in the hero and in About
- [ ] **Confirm the header button wording**: it reads "Call to book" with the phone number, although there is no online booking system. "Call us" is a safe alternative
- [ ] **Pending client approval: the seven new descriptions** (carpet, house, office, apartment, villa, new building, shopping mall). They are neutral factual drafts that state only the service name, marked `pending-client-approval` in `src/data/services.ts`, with no inclusions or claims. When the client approves or replaces one, change its `descriptionStatus` to `client-approved`. The four screenshot-based descriptions (kitchen, bathroom, window, sofa & upholstery) stay unchanged unless a correction is needed
- [ ] Confirm exact inclusions and exclusions for each of the 11 services (nothing is invented in the meantime)
- [ ] Decide whether the client re-issues the four supplied catalogue cards (their baked-in footer reads "PROFESSIONAL HOME DEEP CLEANING") if they are to be used again. They are in `public/assets/services/`, not loaded at present. We do not edit the client's artwork
- [ ] **Pending client: new social cover banner** covering all services. The current one lists only Sofa, Kitchen, Bathroom and Windows and stays in place. Do not create a replacement until the client provides suitable approved images
- [ ] Real statistics, only with evidence (years trading, jobs completed, clients served). Until then the statistics band shows the Google snapshot, the service count, Hyderabad and the contact buttons; the reference site's numbers (11K, 15+, 1200+, 99%) are not Omni's and are never used
- [ ] The About story (founding, team) and real photos for the About collage; an experience badge only once a verified number is supplied
- [ ] Approved cleaning/team photographs and usage permission
- [ ] Genuine testimonials and publication permission (name or initials, service, date). The testimonials section stays hidden until then
- [ ] Confirm service areas. The owner's note of 7 Dec 2026 says the core market is Gachibowli, the Financial District, Nanakramguda and nearby, and that citywide fulfilment is not confirmed, so no page copy promises coverage or lists localities
- [ ] Confirm operating hours (not published)
- [ ] Confirm pricing / quote policy. **The quote FAQ is removed from the site until then** (2 Dec 2026), because its answer "Yes" promised something unconfirmed. Once the client confirms, restore or reword it in `src/data/faqs.ts`. Original entry, verbatim:
  - Question: `Can I request a quote?`
  - Answer: `Yes. Get in touch with details about your space and the service you have in mind so the team can discuss your requirements.`
- [ ] Preferred way to receive enquiries. Today the form opens WhatsApp or the visitor's email app, so nothing is stored or sent by the site itself. A real form submission needs the client's approval of a form service (account, spam control, privacy notice)
- [ ] Social media links (none are shown)
- [ ] Confirm final custom domain after purchase
