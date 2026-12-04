# Provider content onboarding

The team route is ready for real practices but must not publish invented provider identities or credentials. The current portfolio includes two educational area-of-care pages, not individual dentist profiles.

1. Confirm each clinician's name, role, qualifications, active licensure and any claimed specialty with the practice and relevant authoritative records.
2. Obtain approved biography, optional areas of interest, portrait and permission to publish. Use a real approved photo under public/ rather than stock headshots. Do not use personal or patient information in the repository.
3. Add entries to dentistProfiles in src/data/team.ts with unique URL-safe slugs (do not reuse general-care or cosmetic-restorative-care), name, role, biography, credentials, optional interests and optional image/alt.
4. Team index displays profile cards when entries exist. /team/[slug] renders a verified profile if present, otherwise a known care-role page; unknown slugs return 404. Static parameters include both roles and supplied profiles. No schema markup or claims of verification are automatically published.
5. Verify all links, image loading, content approval and build before release. For a real deployment replace illustrative photography, practice contact details, legal copy and provider integrations; indexing remains disabled until launch review.
