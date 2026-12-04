# Treatment content contract

All nine existing slugs remain stable. The route /treatments/[slug] is generated from src/data/treatments.ts; unknown slugs return 404.

## Current state
All nine entries now include treatment-specific educational content in src/data/treatment-editorial.ts, merged with the stable base registry in src/data/treatments.ts. Each includes the seven content fields, four FAQs, related slugs, secondary photography and independent source links. The copy is an educational draft, not clinician-approved; client sign-off is mandatory.

## Authoring fields
- overview: title, paragraphs, optional points
- suitability: who may be assessed for treatment, relevant limitations
- process: ordered steps with title and description; distinguish a possible treatment pathway from guaranteed outcomes
- benefitsAndLimitations: balanced potential benefits, limitations, alternatives and risks
- recovery: general expectations and follow-up; no individualized advice
- costs: explain relevant cost factors without inventing prices or insurance coverage
- faqs: treatment-specific questions and answers
- secondaryPhoto: optional approved supporting image
- sources: independent patient education references (label and URL), rendered in a Further reading section
- relatedSlugs: optional explicit list of other existing slugs (defaults to category peers)

Absent sections are omitted, and the on-page navigation reflects only rendered sections. Generic cost and FAQ guidance is shown when no specific content is supplied. No empty placeholder panels.

## Client release
Confirm offered treatments and clinician-reviewed copy, approved photo rights and image accuracy, pricing/coverage details, and provider scheduling. No fake reviews, before/after outcomes, specialist credentials or claims of guaranteed results. Add no sensitive patient information to public content. Maintain the noindex portfolio setting until the real practice launch review. New services require unique slugs and synchronized links in the route registry/navigation; no new page component is required.

## Checks
Verify all nine service routes, unknown slug 404, category anchors, optional content anchors, mobile/desktop layout, FAQ keyboard use, related links and /book navigation. Run lint, typecheck and production build in the installed project environment.
