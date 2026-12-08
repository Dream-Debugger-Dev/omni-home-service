# Layout Rework Audit — 7 to 8 December 2026

Record of the reference-layout rework: what was audited, what changed, what was checked and what is still open. The plan and the section-by-section map are in `docs/design/REFERENCE_LAYOUT_ANALYSIS.md`; the status of every task is in `docs/delivery/IMPLEMENTATION_PLAN.md` (Phases 2b, 3b and 4c).

## 1. What was asked
1. Integrate the owner's visual asset pack (11 service images and a transparent hero model), preserving the logos and never presenting AI images as real work (7 Dec 2026).
2. Restructure the homepage to follow https://urbanprodeepcleaning.com/ section by section (header, hero, benefits, services, about, ticker, call-to-action banner, gallery, statistics, testimonials, contact, footer) with Omni's own identity and only client-confirmed content (7 Dec 2026). The owner approved the plan and its seven decisions the same day.
3. Two changes during the work: WhatsApp and Phone icon buttons instead of the "Enquire on WhatsApp" link on each card, and the real WhatsApp icon instead of a chat bubble.

## 2. Commits
| Commit | What |
|---|---|
| `8209262` | Visual pack integrated (WebP copies, `srcset`, image registry), new header and footer, three-column services |
| `842582f` | Hero (copy, model, statistics, form), enquiry form, contact section, CTA banner, benefits, service-card icon buttons, WhatsApp glyph |
| `7c2cdb2` | About collage, ticker, gallery, statistics band, testimonials slot, light how-it-works, footer sheet |
| `f7429aa` | The documents listed in `docs/README.md` and this audit (pushed and deployed as run #59) |
| release record | A docs-only commit after the deploy: Phase 6 of the plan and the last rows of the QA table. It changes no code, so the site it deploys is identical |

All are authored and committed as Anshik Kewat <anshikkewat25@gmail.com>. The first four were pushed together to `origin/main` as a fast-forward from `d721bd5`.

## 3. Visual pack audit
- 12 files: 11 service PNGs (1448 × 1086, 4:3, 2.1 to 2.7 MB each) and `omni-hero-model.png` (1086 × 1448, RGBA, 1.3 MB). About 28 MB.
- Merged into `public/images/` by copying, with hashes compared before and after and no file overwritten. The PNGs are kept as originals; pages load only the WebP copies.
- Each service image has its category title painted into it. The 11 titles match the approved names (seen in the rendered gallery at 1440 px). Because a crop would cut the title, every frame is 4:3 with `object-fit: contain`.
- The hero cutout has clean edges on white, the blush disc and Omni red. Its vacuum touches the right canvas edge by about 8 px in the source, so the model is placed with room around it and never scaled past its box. The shirt carries no logo; the arms cover the chest, so the official logo could not be placed cleanly, and the pack's own rule is to leave it unbranded.
- Quality gate for the WebP copies: PSNR of at least 30 dB against a same-size resize of the original; the lowest result was 32.4 dB. Totals: service copies 497 KB (480 w) and 1,359 KB (960 w); hero copies 392 KB.
- The pack's paths start with `/`, which returns 404 on the GitHub Pages project path (`/omni-home-service/`); every URL goes through `assetUrl()`.

## 4. Claims and overlap audit
Method: the visible text of the built Omni page was compared with the rendered reference page, and the page was scanned for the reference's claims and for any number that is not a confirmed fact.
- The reference's numbers and claims (11K happy clients, 15+ years, 1200+ projects, 99% satisfaction, 24/7 support, 100% eco-friendly) appear nowhere on the Omni page. The build check fails if any of them is present.
- Numeric tokens on the desktop page: the card numbers 01 to 11, the phone number, the 2026 year and date, 27 reviews, 5.0, and 11 services. Nothing else.
- Flagged for the client: the three trust statements (Skilled & Experienced Cleaning Experts, Exceptional Quality & Precision, Customer-Focused Service) are word for word the reference's hero labels, and the first is an experience claim. The repository records them as client-supplied wording, so they stay (hero and About), but the client should confirm they are their own and true.
- One shared descriptive phrase (kitchen: chimneys, sinks, cabinets and countertops); the owner chose on 2 Dec 2026 to keep the four screenshot-based descriptions unchanged.
- Removed: the eyebrow "BOOK YOUR CLEANING TODAY" (implied a booking system). Still to confirm: the header button "Call to book" (a phone call; there is no booking system).
- AI-image disclosure is present in four places: the hero caption, under the service grid, in the gallery (an "Illustration" tag on every tile and a note tile) and under the About collage. The build check fails if the gallery, services or About note is missing.
- The enquiry form says "This form does not send anything by itself" and, after a click, "Nothing has been sent yet." The form check fails if the status text claims anything was sent or received.
- No opening hours, prices, guarantees, certifications, testimonials, review quotes, project counts or service areas are published. The structured data is unchanged: `LocalBusiness`, 11 `Service` nodes (names only), `WebSite` and a two-question `FAQPage`; no rating, review, price, hours or street address.
- Geography: the owner's note says the core market is Gachibowli, the Financial District and nearby, with citywide fulfilment unconfirmed. The copy says "Hyderabad" at city level and "tell us where you are and we'll confirm availability"; it lists no localities.

## 5. QA record (8 Dec 2026)
All automated checks used headless Chrome with device-metric emulation on Windows. **That is emulation, not real phones, and only Chrome was used: Safari and Firefox were not tested.** The site was served only under `/omni-home-service/` (everything else returned 404), like GitHub Pages.

| Check | Result |
|---|---|
| `npm ci`, `npm run typecheck`, `npm run build` in the workspace | all exit 0; prerender wrote `dist/index.html`, `sitemap.xml`, `robots.txt` |
| Asset references in `dist` | all resolve with exact case; no PNG original from the pack is loaded; no external image host |
| Structure and SEO of the built HTML | title, description, canonical, Open Graph, JSON-LD, sitemap, robots; sections in the reference order; 11 cards plus the closing tile; gallery 11 tagged tiles plus a note tile; disclosure in services, gallery and About; no testimonials section while empty; ticker lists; statistics tiles; none of the reference's numbers |
| Section checks at 320, 375, 479, 480, 640, 699, 700, 768, 859, 860, 1024, 1099, 1100, 1180 and 1440 px | no horizontal overflow, no text under 12 px; About stacked below 860 px; gallery 2, 3 and 4 columns; statistics one, two and four columns; the first and note tiles full width on phones; every picture a 4:3 frame filled by an uncropped image; each tag under its title; statistics band 36 px over the gallery; footer 36 px over the contact section; how-it-works light; FAQ blush |
| Ticker | moves at the start; Enter on the pause button stops it; Play restarts it while the button is focused and hovered; resting the pointer on the names pauses and leaving resumes; the button is at least 44 px and outside the moving text; with reduced motion nothing moves, the names wrap, the repeat and the button are hidden, nothing overflows |
| Reference layout at 320, 375, 640, 768, 899, 900, 1024, 1199, 1200 and 1440 px | hero zones (copy, model, panel) side by side from 1200 px, stacked below 900 px; the headline on two lines; the model 3:4, uncropped, inside its box, decorative, loaded eagerly; benefits 4, 2 and 1 columns; CTA full width and centred; contact form beside the card above 960 px; header and footer links resolve; all 36 images load |
| Enquiry forms (hero and contact, at 1440 and 375 px) | empty submit shows two errors, moves focus to the name and opens nothing; a bad phone gives one error; a valid submit opens a `wa.me` link in a new tab with `noopener` carrying the service, name, phone and message unchanged; the email hand-off has the subject and body; the status wording stays honest |
| Services grid at 11 widths (breakpoint edges included) | 3, 2 and 1 columns with every row full; equal cards; WhatsApp links name the service; phone names at least 18 px and 17.9:1 |
| Navigation, dock, reduced motion, layout shift at seven widths | dock (Call and WhatsApp) on phones, floating WhatsApp above 680 px, hidden while the call-to-action, contact and footer are on screen, never covering a control; reduced motion at 375 and 1440 px; CLS 0.0000 at 375 and 1440 px |
| Audit at 320, 375, 640, 768, 900, 1024 and 1440 px | 0 overflowing elements, 0 text under 12 px, 0 contrast failures, 0 touch targets under 44 px (of 74 to 79), no broken in-page anchor, heading order h1, h2, h3 without skips, 0 console problems |
| Header sweep, 681 to 1500 px | the header always fits on one line |
| Visitor-style load under the project path | no failed request, no console error, every image loads, logo ratios and backgrounds correct |
| The two data-driven branches, in a scratch copy | with sample entries the gallery becomes "Recent work" (no tags, no note tile) and the testimonials section appears between the statistics band and how-it-works; both compile and render |
| Clean checkout | commit `f7429aa` built from `git archive` (no `node_modules`, no `dist`): `npm ci`, typecheck and build exit 0; asset and SEO checks pass; its `dist` (78 files) is byte-identical to the workspace build; all 194 relative imports match their file names exactly (the GitHub Actions build runs on case-sensitive Linux) |
| Deploy and live site | GitHub Actions run #59 for `f7429aa`: build and deploy succeeded. On the live URL: `index.html` byte-identical to the local build, 31 referenced files and the sitemap, robots, favicon and manifest served with identical bytes; visitor-style load with no failed request, no console error, every image loaded; section, ticker, layout and form checks passed at 375, 768, 900, 1100 and 1440 px |

Measurement notes, not defects: the moving ticker track extends beyond the viewport by design and is clipped by its container; the rotating hero ring reports a box past the viewport edge but is clipped.

## 6. Open items and limits
- **Client:** approval of AI-generated imagery; the three trust statements; the header button wording; the seven drafted descriptions and exact inclusions; real statistics, the About story and photos; testimonials; service areas and hours; the quote policy; social links; the social cover banner; the domain (full list: `docs/product/CLIENT_CONTENT_CHECKLIST.md`).
- **Not tested:** real iOS and Android phones; Safari and Firefox; screen readers (the markup was checked for labels, roles, focus order and names, but not listened to).
- **Repository housekeeping, not changed in this rework:** `public/` publishes the PNG originals (about 47 MB: 27 MB from the pack, 20 MB brand kit); the `motion` dependency in `package.json` is not imported anywhere; an untracked staging folder `omni-home-service-visual-assets/` (the extracted pack) sits in the workspace and must not be committed; the remote branch `seo/hyderabad-market-research-plan` (docs only) is separate and untouched.
