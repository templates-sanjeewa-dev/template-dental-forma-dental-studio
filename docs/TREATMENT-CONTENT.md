# Treatment content contract

All nine existing slugs remain stable. The route /treatments/[slug] is generated from src/data/treatments.ts; unknown slugs return 404.

## Current state
Each entry includes title, slug, category, short description, image and discussion topics. Chat 4 implements the overview and complete presentation system. Optional clinical content sections are deliberately absent until Chat 5. Generic consultation steps and FAQs are explicitly presented as general planning guidance, not as procedure-specific instructions or guarantees.

## Authoring fields
- overview: title, paragraphs, optional points
- suitability: who may be assessed for treatment, relevant limitations
- process: ordered steps with title and description; distinguish a possible treatment pathway from guaranteed outcomes
- benefitsAndLimitations: balanced potential benefits, limitations, alternatives and risks
- recovery: general expectations and follow-up; no individualized advice
- costs: explain relevant cost factors without inventing prices or insurance coverage
- faqs: treatment-specific questions and answers
- secondaryPhoto: optional approved supporting image
- relatedSlugs: optional explicit list of other existing slugs (defaults to category peers)

Absent sections are omitted, and the on-page navigation reflects only rendered sections. Generic cost and FAQ guidance is shown when no specific content is supplied. No empty placeholder panels.

## Client release
Confirm offered treatments and clinician-reviewed copy, approved photo rights and image accuracy, pricing/coverage details, and provider scheduling. No fake reviews, before/after outcomes, specialist credentials or claims of guaranteed results. Add no sensitive patient information to public content. Maintain the noindex portfolio setting until the real practice launch review. New services require unique slugs and synchronized links in the route registry/navigation; no new page component is required.

## Checks
Verify all nine service routes, unknown slug 404, category anchors, optional content anchors, mobile/desktop layout, FAQ keyboard use, related links and /book navigation. Run lint, typecheck and production build in the installed project environment.
