# Forma commercial website roadmap

## Scope
Independent US general, cosmetic and restorative dental practices. Independent deployment per client, not a multi-tenant SaaS. Keep the portfolio site noindex and do not invent provider credentials, addresses, opening hours, patient stories or clinical results.

## Sessions
1. Architecture and design foundation — shared site layout, route registry, practice settings, internal page primitives, real navigation, initial route content.
2. Homepage polish, cross-page links and final photography direction.
3. Bespoke about, team, studio and verified individual dentist profiles.
4. Treatment system and flexible treatment layout.
5. Treatment content, media, FAQs and cross-linking.
6. Patient information, insurance, financing and resources.
7. Contact, location and emergency care.
8. Booking, approved patient portal, secure forms and payment provider links.
9. Journal and article layouts.
10. Optional CMS (verify compatibility first).
11. SEO, accessibility, privacy and security review.
12. Browser/device/build testing, deployment and handover.

## Route map
Home /; About /about; Team /team; individual provider /team/[slug] (supports verified profiles; role pages available for the portfolio); Studio /studio; Treatments /treatments; nine treatment slugs under /treatments/[slug]; Emergency /emergency; New Patients /new-patients; Insurance /insurance-financing; Resources /patient-resources; Contact /contact; Book /book; Journal /journal and /journal/[slug]; Privacy /privacy; Accessibility /accessibility; custom 404.
Optional future routes: verified patient reviews, gallery, memberships, additional locations and treatments.

## Architecture decisions
- Root layout owns header, footer, skip link and main landmark. Homepage remains a composition of existing sections; no duplicated shell.
- src/config/site.ts contains public practice identity, nullable contact and external integration settings. No real client details or credentials yet. Keep noindex hard-coded until launch review.
- src/data/routes.ts owns navigation and stable URLs. src/data/treatments.ts supplies typed treatment entries; existing journal content supplies static article slugs. Unknown dynamic slugs use notFound().
- src/data/team.ts defines verified dentist content contract. Verified named profiles are intentionally empty; the dynamic team route uses useful role entries for static parameters and supports verified providers when supplied.
- src/components/pages/PageLayout.tsx provides accessible breadcrumb, page hero, content sections, link/info cards and optional CTA. Shared design in src/styles/site.css; existing homepage CSS preserved.
- Current internal routes are first-pass useful foundation pages, not finished bespoke designs or approved clinical/legal content.
- No dependency upgrades, CMS, database, live booking, payment, patient-data collection or analytics in stage 1.

## Verification and launch gates
Run npm ci, npm run lint, npx tsc --noEmit and npm run build in a local environment with dependencies installed. Test all registered routes, unknown slugs, keyboard/mobile menus, back/forward navigation, no horizontal overflow, image rendering, booking preview and privacy disclosures. Before real launch: verified content and photos, approved clinical/legal copy, integration privacy review and applicable agreements, accessibility and performance testing, domain and indexing approval.

## Implementation status
- Chat 1: route registry, shared navigation/layout, content models and initial pages established on dev.
- Chat 2: homepage cross-page journeys, image-source review, responsive spacing/crops and final CTA implemented. Booking preference UI is centralized at /book; no patient data collection. Browser rendering, image delivery, lint/typecheck and production build remain verification gates. No dependencies changed.
- Chat 3: bespoke About, Team and Studio editorial pages; dynamic team detail route with two non-person role pages and verified provider profile rendering. Scoped shared practice styles and client onboarding guidance. No new dependencies or images.
- Chat 4: treatments overview, category navigation and editorial treatment detail template for all nine stable service URLs. Typed optional overview, suitability, process, benefits/limitations, recovery, costs, FAQ, secondary image and related-care fields. Initial descriptions and general consultation guidance remain; treatment-specific content and media are next. No new dependencies or imagery.
- Chat 5: all nine services populated with individual overview, suitability, treatment journey, benefits/limitations, recovery, costs, four FAQs each, independent educational references and explicit related service links. Ten additional stock source listings selected; image delivery/crop/rights and clinical sign-off remain outstanding. No route or dependency changes.
- Chat 6: bespoke New Patients, Insurance & Financing and Patient Resources layouts, interactive in-memory preparation checklist, visit journey, insurance glossary and cost questions, patient service links with safe unconfigured fallbacks, and 17 FAQs. Client-specific financial settings are empty; no new providers, patient forms, transactions or data collection. No route or dependency changes.
- Chat 7: editorial contact and emergency pages; centralized public contact, hours, directions, parking, accessibility and urgent-care settings; normalized click-to-call and email links, external directions on demand, explicit medical emergency guidance and nine FAQs. No invented clinic contact data or urgent-care availability, no embedded map, no forms or dependency changes.
- Chat 8: dedicated editorial appointment page, three-step local visit planner for portfolio, hosted scheduling/request handoff with new/existing patient destinations, centrally gated patient forms/portal/payment and financing links, exact HTTPS origin allowlist, no-referrer handoff and client onboarding. No real service connected; no backend, patient data, fabricated availability or dependency changes.
- Next: Chat 9 — journal and educational content.

## Portfolio preview scope
The public demo intentionally limits secondary pages using the existing `site.isDemo` flag. Full page implementations remain available for a real practice. See [DEMO-SCOPE.md](DEMO-SCOPE.md) for route coverage, restoration and acceptance checks.
