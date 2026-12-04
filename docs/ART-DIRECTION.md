# Forma — human-centered contemporary dentistry

December 2026 homepage redesign. The OneForma reference informs editorial composition, restrained geometric brand shapes, generous whitespace, human photography and alternating light/dark sections. No reference branding or layout is reproduced.

## Design system
- Keep Forma wordmark and Manrope/Inter.
- Warm ivory #F8F7F3, white #FFFFFF, sage #DFE8DE, accent #577D68, forest #193C32, ink #202622.
- Max 1440px outer shell, up to 80px side gutters; 1280px maximum content. Headings scale fluidly; restrained 8–16px corners.
- Natural editorial imagery, original CSS geometry and restrained hover transitions. No scroll hijacking or essential content hidden behind animation.
- Homepage order: header, hero, benefits, treatments, difference, team, new patient/insurance resources, studio, patient story placeholder, FAQs, appointment preview and footer.
- The journal is not included in the new homepage. Its previous component and content remain in the repository for later dedicated routes.
- Native disclosure elements for FAQs, patient resources and mobile navigation; keyboard focus styles and reduced-motion support.
- Appointment demo allows selecting a visit reason and reviewing it, but never submits data or implies live availability.
- Existing stock images are provisional. The portfolio concept explicitly discloses fictional practice, illustrative people/interiors and no real clinical services or reviews. A genuine practice must provide verified details, consented photos, reviews and secure integrations.
- Old homepage components and styles are retained as reference but not imported by the new entrypoint. No dependency updates.
- Browser/build validation and image crop/rights review remain required before release.

## Editorial refinement
- Remove demo messaging from navigation and body; keep a concise disclosure in the footer. Booking remains local-only, never submits a request, and states that no appointment was sent on review.
- Replace testimonial placeholder with original patient-care content; no fabricated reviews, credentials, names or claims.
- Use an arched hero portrait, abstract smile mark, asymmetric treatment cards, team feature, wider studio composition, and photographic closing section. Existing fonts and palette retained. Use CSS motion with reduced-motion support, no scroll hijacking.
- Replace branded reception imagery and inconsistent portraits with selected stock photography. Browser rendering, cropping and rights still need verification.

## Commercial roadmap / Chat 2
Homepage refinement: improve desktop hero proportions, compact section spacing and mobile treatment layout. The three quick links lead to new patient, insurance and emergency pages. Every listed treatment links to its dedicated route. Patient information links directly to the dedicated pages, studio has a clear link, and the final CTA is a photographic banner leading to /book and /contact. Appointment interaction remains on /book only. The footer disclosure and noindex remain. Shared internal page layout and the core palette/fonts are unchanged. Homepage refinements are scoped in home-final.css. Stock assets remain provisional; no invented credentials, reviews or contact details.

## Commercial roadmap / Chat 3
Distinct practice pages use shared PracticeEditorial primitives and practice.css, scoped to the new layouts. About uses a split hero, manifesto, four principles and a dark patient journey. Team uses a broad photography-led introduction and original geometric role cards, with verified provider cards rendered only when supplied. Studio uses a wide architectural hero, a sage experience section and asymmetric gallery. Every page has breadcrumbs, cross-page navigation and a closing appointment action. Provider/role details use a shared dynamic route. Homepage composition remains unchanged.

## Commercial roadmap / Chat 4
Treatment index uses a split editorial hero, category jump links and three image-led care categories with accessible service rows. The reusable detail page uses a photographic hero, desktop sticky contents navigation that becomes inline on mobile, section-based editorial reading flow, process steps, native FAQ disclosures, related service cards, urgent-care guidance and appointment CTA. Optional content sections only render when supplied. Existing practice palette and primitives are reused. The template does not imply treatment availability, outcomes, pricing or real booking. Current shared photos are provisional.

## Commercial roadmap / Chat 6
Patient pages have complementary compositions: the new-patient photography-led hero and interactive preparation checklist, the insurance page's original typographic finance graphic and structured terminology grid, and the patient resource hub's branded geometric hero and service cards. Native FAQ disclosures, direct links, responsive layouts, clear financial information and closing actions reuse the established design system. Scoped styling in patients.css. Existing images reused; no fabricated insurance logos or promotional financing claims.

## Commercial roadmap / Chat 7
Contact uses a photographic hero, practical three-column contact/location/hours panel and a branded directions composition. Emergency prioritizes readable medical red flags and direct-contact guidance above educational content, without a routine appointment CTA on the emergency page itself. Scoped responsive layouts, native FAQs and no embedded map. Actual practice details stay unset pending client onboarding.

## Commercial roadmap / Chat 8
Appointment page has a balanced split hero with a dedicated responsive visit planner, accessible step indicators, review state, practical resource cards and patient service links. Production configurations use direct hosted scheduling handoffs rather than an artificial calendar. No availability or confirmation is invented. No new photography, dependencies or trackers.

## Final polish — Chat 1: visual system
Keep Manrope headings, Inter body, original forest/sage/ivory palette, photographic compositions and illustration geometry. The shared CSS variables now distinguish the decorative brand accent (#577D68) from the readable text accent (#466B55). The latter has contrast ratios of 5.61:1 on ivory, 6.01:1 on white and 4.79:1 on sage. Dark sections retain light sage text (#C2D7C5). A stronger border (#788A7F) identifies booking controls, without darkening decorative borders across the site.

Typography uses named display, page, section, card, label, caption, UI, body and lead tokens; selected mobile heading ranges use rem endpoints and shared text sizing. The homepage and editorial pages share section spacing, and standard controls use the common radius/height. The demo notice is included. Small typography exceptions (wordmark lettering, compact progress indicators and other layout-specific styles) remain for responsive review. No global reset of image cropping, no new fonts or imagery, no route, dependency or interaction changes. Verify actual browser layout, zoom, contrast, photo delivery and responsive behavior in the next pass; this is source-level visual refinement, not a completed accessibility or rendering audit.

## Final polish — Chat 2: responsive reflow
The header switches at 960px, with a visible compact booking action on narrow phones. The homepage treatment cards use single rows on tablets through 1100px and vertical cards through 480px. At small widths the homepage shortcuts and treatment category links stack instead of squeezing text. Booking and treatment detail layouts stack through 900px, and extra-small widths (360px and below) simplify dense grids and controls. Images retain their approved crops and responsive source-size hints are aligned to changed homepage breakpoints. CSS does not mask page overflow with a global overflow-x rule. See RESPONSIVE-QA.md for the optional repeatable browser audit and manual checks. Browser verification remains required.

## Final polish — Chat 3: motion, interactions and accessibility

Shared motion durations are 180ms for controls, 220ms for disclosures and booking steps, 500ms for image hover, and 400/550/650ms for hero copy, art and mark. The hero remains visible on first paint; entrance effects use small transforms without opacity-zero content. Scroll-driven photo animation and its override are removed. Motion is disabled under reduced-motion preferences; hover transforms require a fine pointer and motion permission. Native disclosures remain operable without JS animation. Keyboard focus stays visible inside clipped photo links and scrollable panels; menus close on focus exit and history navigation, and Escape restores the active menu trigger. Booking selection remains visibly selected on hover and checklist reset returns focus to its first task. No animation dependencies, blocking page transitions, or data collection are introduced. See UX-QA.md for runtime checks; no formal WCAG conformance is claimed.
