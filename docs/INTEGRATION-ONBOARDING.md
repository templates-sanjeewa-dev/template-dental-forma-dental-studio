# Patient service integration and booking onboarding

## Architecture
This is a public marketing website, not an appointment system or patient record system. Use the clinic's existing hosted service. There are no appointment APIs, database writes, webhooks, embedded booking widgets, availability requests or payment processing in Forma. No new tracking scripts. The demo visit planner keeps patient type and broad visit preference in React state only; it never transmits them or generates a booking. No actual dates or times are displayed. Production does not render the preview.

## Client setup
In src/config/site.ts, leave isDemo true until the client approves a production configuration. All service URLs default to null; approvedOrigins defaults to [].
- booking: approved public fallback scheduling URL for both patient types (set only if appropriate for both).
- newPatientBooking and existingPatientBooking: optional separate public scheduling destinations; take priority over booking.
- bookingProvider: client-confirmed provider display name.
- bookingMode: scheduling or request; use request for request-only workflows. Provider alone confirms appointment.
- forms, patientPortal, payment: approved public entry points only. Never publish patient-specific payment links, login tokens, signed private links, records or credentials.
- approvedOrigins: exact HTTPS origins, e.g. https://booking.example.com (illustrative only). No paths or wildcard domains. Financing provider destinations also require the corresponding origin. Do not add arbitrary redirects.
- contact.phone: verified clinic number for direct scheduling fallback.

The validator rejects non-HTTPS, credentials, malformed destinations and origins not explicitly configured. It is not proof of provider legitimacy, security or HIPAA compliance. Manually verify every exact destination, ownership, redirect chain and public link scope. Provider URLs may include public practice identifiers issued by the vendor; never append patient input, tracking or clinical information. External service links use no-referrer and same-tab navigation. If unconfigured, invalid or blocked, show contact guidance rather than a dead button. No provider handoff from the demo.

## Supported integration patterns
- NexHealth: obtain the clinic's online booking link from its account, verify location, appointment types, provider calendars and patient eligibility. Docs: https://help.nexhealth.com/en/articles/10046608-how-do-i-create-and-customize-online-booking-links
- Open Dental: configure Web Sched New Patient and Existing Patient in the practice's account, obtain the approved hosted links, and verify restrictions and authentication. Docs: https://www.opendental.com/manual/webschednewpatsetup.html and https://www.opendental.com/manual/webschedexistingpatsetup.html
- Open Dental eServices setup (forms, portal and payments where available): https://www.opendental.com/manual/eservicessetup.html
- Other providers: use the same approved public URL mechanism; vendor-specific APIs and embedded widgets are outside scope.

## Privacy and release gate
The clinic and its advisors must evaluate applicable privacy law, vendor agreements (including BAAs when required), data flows, hosting logs, retention and tracking. HHS guidance on online tracking: https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html (note the court-vacatur qualification on that page). Do not claim HIPAA compliance from URL validation alone. Keep noindex until approved launch and update privacy notices for the actual deployment.

## Acceptance checks
- Portfolio: patient type -> visit type -> review; back/reset; selection required; keyboard/focus; no form submission, network request or persisted preference; no confirmed booking text.
- Real configuration: separate or shared scheduling link, request mode, invalid URL, missing origin, missing link and telephone fallback. Ensure forms, portal, payments and financing follow the same policy.
- Verify actual vendor workflow using authorized test accounts: new/existing patient, correct location, date selection, confirmation, cancellation, forms, payments; do not create actual appointments or payments without authorization.
- Verify mobile/desktop, external navigation/referrer policy, lint, typecheck, production build and privacy review before launch.
