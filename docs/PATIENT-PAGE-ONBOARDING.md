# Patient pages: client onboarding

New Patients (/new-patients), Insurance & Financing (/insurance-financing), Patient Resources (/patient-resources) are public educational pages. Shared copy is in src/data/patient-guides.ts and existing patient-resources.ts; design primitives in src/components/patients.

## Configuration
- src/config/site.ts financial.insuranceNetworks: only practice-confirmed names, with accurate plan/location/provider qualifications. Empty by default.
- financial.paymentMethods: approved methods only; no card collection.
- financial.financingOptions: approved provider names, descriptions, and optional HTTPS provider link. Review all financial claims and disclose material terms; no guaranteed eligibility, rates or zero-interest promotions.
- Existing integrations.forms, patientPortal and payment: leave null until approved external service destinations are confirmed. ServiceAccess validates the basic HTTPS format; this is not vendor approval or a privacy/security certification. Links do not pass patient identifiers. Unconfigured services show contact guidance.
- Booking stays at /book; actual integration belongs to Chat 8. Contact and emergency upgrades belong to Chat 7.

## Data boundaries
Checklist uses ephemeral component state only and resets on reload; it records no names, health answers, insurance numbers, appointment details or payment data. No cookies, local storage, submissions, analytics or new backend. Public pages must not host or request medical records. Before enabling external services, verify destination ownership, privacy/security, applicable contracts and patient-facing information with the client.

## Content
General insurance information uses ADA MouthHealthy (https://www.mouthhealthy.org/dental-care/choosing-the-right-dental-plan-for-you); financing cautions use CFPB (https://www.consumerfinance.gov/ask-cfpb/what-should-i-know-about-medical-credit-cards-and-payment-plans-for-medical-bills-en-1827/). Practice-specific content, clinical and financial copy require review before publication. Keep the existing noindex portfolio setting and footer disclosure. No invented plans, rates, addresses or guarantees.

## Release checks
Test checkboxes, progress and reset using keyboard/touch; verify empty and populated configuration paths, valid/invalid service URLs, native FAQ disclosures, internal links, mobile layouts, image rendering, lint, TypeScript and production build. Check approved external services in real client deployment, not against invented URLs.

## Chat 8 integration update
Patient services now use src/lib/patient-services.ts, which blocks all external service destinations in portfolio mode and requires an exact configured HTTPS origin in integrations.approvedOrigins for a real practice. Financing links follow the same rule. See INTEGRATION-ONBOARDING.md for the complete setup and verification procedure.
