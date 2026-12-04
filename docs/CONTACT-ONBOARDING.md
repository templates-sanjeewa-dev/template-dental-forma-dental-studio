# Contact and emergency onboarding

Set public fields in src/config/site.ts only after the practice confirms them. The portfolio defaults are null/empty, and offersUrgentCare is false.

- phone: public clinic phone with country code when appropriate. email: general inquiry address only, not for patient records. address: complete verified public practice address.
- hours: actual local opening hours by day, including closed days if appropriate. hoursNote: holiday or appointment-only exceptions. No automatic open-now status or assumed availability.
- directionsUrl: optional verified HTTPS map destination. If blank, directions are generated from the actual address using Google Maps search. No location request, embed, API key or automatic map connection. Confirm destination manually.
- parking, accessibility and arrivalNote: verified practical arrangements, never assume step-free access or parking.
- offersUrgentCare: enable only if the clinic actually provides urgent dental care. emergencyPhone: verified urgent-care number if distinct from main phone. afterHours: approved after-hours procedure, not a promise of 24/7 or same-day care. With no approved urgent-care phone, generic local dentist guidance is shown.
- Emergency page targets US practices, with 911 stated explicitly for US medical emergencies and local emergency services elsewhere. Adapt geography and clinical guidance on client release. No routine booking CTA in emergency page content; global navigation remains shared.

Clinical references: ADA MouthHealthy dental emergencies, MedlinePlus recognizing medical emergencies, NHS dental abscess (clinical guidance only; do not import UK service numbers). Clinical wording requires dentist approval.

Test null and populated contact configuration, phone/email URL validation, directions destination and encoding, after-hours fallback, medical warning prominence, mobile layout and FAQ keyboard use. No sensitive information collection, forms, maps embeds, new backend, or dependency changes. Preserve noindex and footer disclosure until client launch review.
