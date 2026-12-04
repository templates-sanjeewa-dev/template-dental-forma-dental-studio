# Portfolio demo scope

The existing `site.isDemo` setting controls the limited portfolio experience. It is true by default. No original page implementation or content is deleted. No navigation links or existing route paths change.

## Full pages in the demo

- Home, About, Team overview, Studio, Treatments overview
- General dentistry (one complete example at /treatments/general-dentistry)
- New patients, Contact, Appointments (existing local-only visit planner)
- Emergency guidance, Privacy, Accessibility
- Custom 404 for unknown routes and slugs

## Shared demo notice

- Insurance & financing, Patient resources, Dental journal
- Other eight treatment detail pages
- Individual team role or provider detail pages
- All journal article detail pages

The notice preserves the page title and breadcrumb, uses the shared brand/layout, and offers working links to the homepage and treatments overview. Known routes render the notice directly; invalid dynamic slugs still return notFound(). No clinical, booking or payment action is added to the notice. The original demo-wide noindex setting stays in place.

## Restore complete content for a real client

After approved client onboarding, set `site.isDemo` to false in src/config/site.ts. This removes the notice gates and restores the original pages; it also enables the existing production integration path subject to the configured approved origins and URLs. Do not switch the flag on the public portfolio deployment. Update production content, photography, provider details, privacy/legal information, and perform an explicit indexing review separately. The full-treatment preview allowlist is in src/config/demo.ts.

## Acceptance checks

Run npm ci, npm run lint, npx tsc --noEmit and npm run build. Verify all full pages and notice routes on mobile and desktop, the notice links, the noindex metadata, invalid slugs returning 404, and the demo appointment planner not transmitting information. In a separate local test, switch isDemo to false and verify original secondary content appears, then restore true before committing. Do not connect real patient services for the portfolio.
