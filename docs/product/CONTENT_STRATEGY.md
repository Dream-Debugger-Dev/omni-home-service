# Content Strategy — Omni Home Service

## Audience
People in Hyderabad looking for deep cleaning of homes, offices and other properties, and for related cleaning services.

## Main conversion goal
Make visitors contact Omni by phone or WhatsApp; email is a secondary enquiry route.

## Content order (7 Dec 2026, following the reference flow)
1. Deep-cleaning hero: the client's tagline, Call and WhatsApp, the three trust points supplied by the client, the model, statistics (the Google snapshot 5.0 / 27, manual, linked to Google, and the service count) and a short enquiry form
2. Benefits: four confirmed facts (service range, property types, easy to reach, based in Hyderabad)
3. Eleven cleaning service cards and a "Not sure which service?" tile
4. About, with the client's value statements and a picture collage
5. Moving ticker of the approved service names
6. Call-to-action banner
7. Gallery: "Service gallery" of labelled illustrations, "Recent work" only with approved project photos
8. Statistics band: confirmed facts only
9. Testimonials: only genuine, approved ones (hidden today)
10. How an enquiry works
11. Cleaning FAQs (two for now: how to enquire, and areas served; the quote question is removed until the client confirms its quote policy)
12. Contact (enquiry form and contact card) and footer

## Client-approved service cards (final list, 2 Dec 2026)
In the client's order, defined once in `src/data/services.ts`:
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

Description status (the `descriptionStatus` field in `src/data/services.ts`; never shown on the page):
- **`client-reference`** (kitchen, bathroom, window, sofa & upholstery): drafted from the client's reference screenshots. Keep them unchanged unless a correction is needed.
- **`pending-client-approval`** (carpet, house, office, apartment, villa, new building, shopping mall): neutral factual drafts that follow one pattern, "Professional deep cleaning for <the property or item>. Tell us about <it> and what it needs." They state only the service name and add no inclusions, results or claims. Do not add any. Replace the pattern with the client's own text once supplied, then set the status to `client-approved`.

The small category tags above the card titles ("Residential", "Commercial", "New buildings", "Carpets" and so on) are neutral labels chosen by us, not client wording.

Page copy that mentions the services (hero, About, footer, page title and description) is built from the same data file, so it changes when the list changes.

## Writing rules
- Keep copy specific, concise and easy to scan.
- Never invent review quotes, prices, guarantees, years of experience, certifications, hours, service areas or service inclusions.
- Never describe the manual Google rating as live.
- Stock or AI-generated images must not be presented as Omni's own work or team. Say what they are, in words, wherever they appear ("Images are illustrative AI-generated visuals. They do not show Omni's team or completed jobs.").
- Use no statistic, count, percentage or year that the client has not confirmed. Where the reference site has a number, Omni shows a confirmed fact or a non-numerical value point instead.
- Testimonials and project photos appear only with the customer's or client's written permission. Their sections stay hidden (or in illustration mode) until then.
- Write the enquiry form's wording so it never claims a message was sent or received: it opens WhatsApp or the visitor's email app, and the visitor presses Send there.
- Do not add services outside the 11 approved categories (for example maintenance or pest control) without client approval.
- Do not promise coverage of the whole city or list localities as service areas: the owner's note says citywide fulfilment is not confirmed. Say "tell us where you are and we'll confirm availability".
